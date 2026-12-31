// ==UserScript==
// @name         HEIJCO Kho - quét xong hỏi số lượng
// @namespace    heijco-kho
// @version      0.3.0
// @description  Quét mã: chưa ghi gì, hiện popup nhập số lượng và cảnh báo trùng mã; bấm Lưu mới ghi.
// @match        https://heijco-kho.sse.net.vn/*
// @grant        none
// @inject-into  page
// @run-at       document-idle
// @noframes
// @updateURL    https://dangtinh311.github.io/heijco-userscripts/heijco-kho-scan-popup.user.js
// @downloadURL  https://dangtinh311.github.io/heijco-userscripts/heijco-kho-scan-popup.user.js
// ==/UserScript==

(() => {
  'use strict';

  const proto = XMLHttpRequest.prototype;
  if (proto.hkScanPatched) return;
  proto.hkScanPatched = true;
  const { open, send, setRequestHeader } = proto;

  const SCAN_INPUT = 'input[placeholder^="Quét hoặc nhập barcode"]';
  let busy = false;
  let fromCamera = false;

  const fmt = (n) => Number(n).toLocaleString('vi-VN', { maximumFractionDigits: 3 });
  const clean = (s) => String(s ?? '').trim();
  const same = (a, b) => clean(a).toUpperCase() === clean(b).toUpperCase();

  /** Lệnh ghi do QUÉT MÃ: đúng 1 dòng, có mã QR, số lượng 1. Lệnh khác cho đi thẳng. */
  function scanInsert(body) {
    if (typeof body !== 'string' || !body.includes('api_insert_kkct')) return null;
    try {
      const data = JSON.parse(body);
      const lines = data.param?.DataDetails;
      return data.store === 'api_insert_kkct' && lines?.length === 1 && lines[0].ma_td1 && lines[0].so_luong === 1 ? data : null;
    } catch {
      return null;
    }
  }

  /** Hỏi danh sách (chỉ đọc) bằng đúng địa chỉ và phiên đăng nhập của lệnh web vừa gửi. */
  async function lookup(meta, store, scan) {
    const { stt_rec_yc, ngay_ct, ma_vt, UserId } = scan.param;
    const param = { stt_rec_yc, ngay_ct, ma_vt, ten_vt: '', ma_lo: '', ma_kho: '', ma_vi_tri: '', UserId, PageIndex: 1, PageSize: 500 };
    if (store === 'api_get_list_kkct') param.ng_tao = '';
    const res = await fetch(meta.url, { method: 'POST', headers: meta.headers, body: JSON.stringify({ store, param, data: {} }), signal: AbortSignal.timeout(8000) });
    const body = await res.json();
    if (!res.ok || body?.responseModel?.isSucceded === false) throw new Error('lookup');
    const list = body?.listObject?.dataLists?.list1 ?? body?.listObject?.[0]?.data ?? (Array.isArray(body?.listObject?.[0]) ? body.listObject[0] : null);
    if (!list) throw new Error('lookup');
    return list.filter((row) => same(row.ma_vt, ma_vt));
  }

  function el(tag, props = {}, ...children) {
    const node = Object.assign(document.createElement(tag), props);
    node.append(...children.filter(Boolean));
    return node;
  }

  const timeText = (value) => {
    const at = value ? new Date(value) : null;
    return at && !Number.isNaN(at.getTime()) ? at.toLocaleString('vi-VN', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' }) : '';
  };

  /** Một dòng đã kiểm: số lượng bên trái, người đếm và giờ bên phải. */
  const countedRow = (line, sameLabel) => el('div', { className: 'hk-row' },
    el('b', { textContent: fmt(line.so_luong) }),
    el('span', { textContent: [clean(line.user_name), timeText(line.datetime0)].filter(Boolean).join(' · ') }),
    sameLabel ? el('i', { textContent: 'cùng tem' }) : null);

  const chip = (label, value) => el('span', { className: clean(value) ? 'hk-chip' : 'hk-chip hk-empty' }, `${label} `, el('b', { textContent: clean(value) }));

  /** Popup; trả về {qty} khi Lưu, {skip:true} khi bỏ qua kiểm trùng, null khi Hủy. */
  function askQuantity(meta, scan) {
    const p = scan.param;
    const code = p.DataDetails[0].ma_td1;
    return new Promise((resolve) => {
      let duplicate = false;
      let ready = false;
      const title = el('span', { textContent: 'Nhập số lượng' });
      const close = el('button', { type: 'button', className: 'hk-x', textContent: '×', ariaLabel: 'Đóng' });
      const name = el('div', { className: 'hk-name', textContent: 'Đang tải tên vật tư…' });
      const unit = chip('ĐVT', p.dvt);
      const suffix = el('span', { className: 'hk-unit', textContent: clean(p.dvt) });
      const warn = el('div', { className: 'hk-warn', hidden: true });
      const input = el('input', { type: 'text', inputMode: 'decimal', autocomplete: 'off', enterKeyHint: 'done', placeholder: '0' });
      const echo = el('div', { className: 'hk-echo' });
      const save = el('button', { type: 'button', className: 'hk-save', textContent: 'Đang kiểm tra…', disabled: true });
      const cancel = el('button', { type: 'button', className: 'hk-cancel', textContent: 'Hủy' });
      const overlay = el('div', { id: 'hk-scan' },
        el('div', { className: 'hk-box' },
          el('div', { className: 'hk-head' }, title, close),
          el('div', { className: 'hk-body' },
            el('div', { className: 'hk-code', textContent: p.ma_vt }),
            name,
            el('div', { className: 'hk-chips' }, unit, chip('Kho', p.ma_kho), chip('Vị trí', p.ma_vi_tri)),
            same(code, p.ma_vt) ? null : el('div', { className: 'hk-scanned', textContent: `Mã quét: ${code}` }),
            warn,
            el('label', { className: 'hk-field' }, input, suffix),
            echo,
            el('div', { className: 'hk-buttons' }, cancel, save))));

      const parse = () => {
        const raw = input.value.trim();
        if (!raw) return { error: '' };
        if (/^[1-9]\d{0,2}[.,]\d{3}$/.test(raw)) return { error: 'Gõ liền, không dấu ngăn nghìn (vd 1000)' };
        const qty = /^\d+([.,]\d+)?$/.test(raw) ? Number(raw.replace(',', '.')) : NaN;
        return qty > 0 ? { qty } : { error: 'Số lượng phải lớn hơn 0' };
      };
      const refresh = () => {
        const { qty, error } = parse();
        echo.textContent = qty ? `Sẽ lưu: ${fmt(qty)} ${suffix.textContent}` : error;
        echo.classList.toggle('hk-error', !!error);
        save.disabled = !ready || !qty;
      };
      const done = (result) => { overlay.remove(); resolve(result); };
      const dismiss = () => done(duplicate ? { skip: true } : null);

      input.addEventListener('input', refresh);
      input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && !duplicate && !save.disabled && input.value.length <= 7) done({ qty: parse().qty });
      });
      save.addEventListener('click', () => done({ qty: parse().qty }));
      cancel.addEventListener('click', dismiss);
      close.addEventListener('click', () => done(null));
      document.body.append(overlay);
      input.focus();

      let itemName = '';
      const useInfo = (row) => {
        itemName = itemName || clean(row?.ten_vt);
        if (!suffix.textContent && clean(row?.dvt)) {
          suffix.textContent = clean(row.dvt);
          unit.lastChild.textContent = suffix.textContent;
          unit.classList.remove('hk-empty');
        }
      };
      const info = lookup(meta, 'api_get_list_kkss', scan).then((rows) => useInfo(rows[0])).catch(() => {});
      const counted = lookup(meta, 'api_get_list_kkct', scan).then((rows) => {
        useInfo(rows[0]);
        if (!rows.length) return;
        duplicate = true;
        const total = rows.reduce((sum, l) => sum + Number(l.so_luong || 0), 0);
        overlay.classList.add('hk-dup');
        title.textContent = rows.some((l) => same(l.ma_td1, code)) ? 'Tem này đã được kiểm kê' : 'Mã này đã được kiểm kê';
        warn.append(el('div', { className: 'hk-total', textContent: `Đã đếm ${rows.length} dòng · tổng ${fmt(total)}` }),
          ...rows.map((l) => countedRow(l, same(l.ma_td1, code))));
        warn.hidden = false;
      }).catch(() => {
        warn.textContent = 'Không kiểm tra được trùng mã. Xem tab "Vật tư đã kiểm kê" trước khi lưu.';
        warn.hidden = false;
      });
      Promise.allSettled([info, counted]).then(() => {
        ready = true;
        name.textContent = itemName;
        save.textContent = duplicate ? 'Thêm cuộn khác' : 'Lưu';
        cancel.textContent = duplicate ? 'Bỏ qua' : 'Hủy';
        refresh();
      });
    });
  }

  /** Trả lời giả cho web để nó kết thúc lượt quét mà không gửi gì lên máy chủ. */
  function drop(xhr) {
    const reply = { responseModel: { isSucceded: false, message: 'Đã bỏ qua, chưa ghi gì.' } };
    open.call(xhr, 'GET', `data:application/json,${encodeURIComponent(JSON.stringify(reply))}`);
    send.call(xhr, null);
    const input = document.querySelector(SCAN_INPUT);
    if (!input) return;
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(input, '');
    input.dispatchEvent(new Event('input', { bubbles: true }));
  }

  const qrButton = () => document.querySelector('.phieu-form-container .anticon-qrcode')?.closest('button');

  /** Mở lại camera ngay khi web hết bận (nút quét hết xoay), không chờ cứng. */
  const reopenCamera = (tries = 0) => {
    const button = qrButton();
    if (button && !button.disabled && !button.classList.contains('ant-btn-loading')) button.click();
    else if (tries < 40) setTimeout(() => reopenCamera(tries + 1), 100);
  };

  async function handle(xhr, meta, scan) {
    if (busy) return drop(xhr);
    busy = true;
    let answer = null;
    try {
      answer = await askQuantity(meta, scan);
    } finally {
      busy = false;
      if (answer && fromCamera) xhr.addEventListener('loadend', () => setTimeout(reopenCamera, 150), { once: true });
      if (answer?.qty) {
        scan.param.DataDetails[0].so_luong = answer.qty;
        send.call(xhr, JSON.stringify(scan));
      } else {
        drop(xhr);
      }
    }
  }

  proto.open = function (method, url, ...rest) {
    this.hkMeta = { url, headers: {} };
    return open.call(this, method, url, ...rest);
  };
  proto.setRequestHeader = function (key, value) {
    if (this.hkMeta) this.hkMeta.headers[key] = value;
    return setRequestHeader.call(this, key, value);
  };
  proto.send = function (body) {
    const scan = this.hkMeta && scanInsert(body);
    if (!scan) return send.call(this, body);
    handle(this, this.hkMeta, scan);
  };

  document.addEventListener('click', (e) => {
    const button = e.target.closest?.('button');
    if (button?.querySelector('.anticon-qrcode')) fromCamera = true;
    else if (button?.classList.contains('ant-input-search-button')) fromCamera = false;
  }, true);
  document.addEventListener('keydown', (e) => { if (e.target.matches?.(SCAN_INPUT)) fromCamera = false; }, true);

  document.head.append(el('style', { textContent: `
    #hk-scan { position: fixed; inset: 0; z-index: 3000; display: flex; justify-content: center; align-items: flex-start; overflow: auto; padding: 24px 14px; background: rgba(15,23,42,.6); backdrop-filter: blur(3px); }
    #hk-scan * { box-sizing: border-box; font-family: inherit; }
    #hk-scan .hk-box { width: 100%; max-width: 400px; overflow: hidden; background: #fff; border-radius: 22px; box-shadow: 0 24px 60px rgba(15,23,42,.35); color: #1f2937; font-size: 14px; line-height: 1.45; }
    #hk-scan .hk-head { display: flex; align-items: center; justify-content: space-between; padding: 14px 14px 14px 20px; background: linear-gradient(135deg, #1b4a9c, #4f74e8); color: #fff; font-size: 16px; font-weight: 600; }
    #hk-scan.hk-dup .hk-head { background: linear-gradient(135deg, #c2620a, #f59e0b); }
    #hk-scan .hk-x { width: 34px; height: 34px; border: 0; border-radius: 50%; background: rgba(255,255,255,.2); color: #fff; font-size: 22px; line-height: 1; }
    #hk-scan .hk-body { padding: 18px 20px 20px; }
    #hk-scan .hk-code { font-size: 22px; font-weight: 700; word-break: break-word; }
    #hk-scan .hk-name { margin-top: 2px; color: #4b5563; }
    #hk-scan .hk-chips { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 10px; }
    #hk-scan .hk-chip { padding: 3px 10px; border-radius: 999px; background: #eef2fb; color: #64748b; font-size: 12px; }
    #hk-scan .hk-chip b { color: #1b4a9c; }
    #hk-scan .hk-chip.hk-empty { display: none; }
    #hk-scan .hk-scanned { margin-top: 8px; color: #6b7280; font-size: 12px; word-break: break-all; }
    #hk-scan .hk-warn { max-height: 180px; margin-top: 14px; overflow: auto; padding: 10px 12px; border-radius: 14px; background: #fff7e6; }
    #hk-scan .hk-total { margin-bottom: 4px; color: #92400e; font-weight: 600; }
    #hk-scan .hk-row { display: flex; align-items: center; gap: 10px; padding: 6px 0; border-top: 1px solid #fde6bf; }
    #hk-scan .hk-row b { min-width: 48px; font-size: 18px; }
    #hk-scan .hk-row span { flex: 1; color: #6b7280; font-size: 12px; }
    #hk-scan .hk-row i { padding: 1px 8px; border-radius: 999px; background: #fde6bf; color: #92400e; font-size: 11px; font-style: normal; white-space: nowrap; }
    #hk-scan .hk-field { display: flex; align-items: center; margin-top: 16px; padding: 0 16px; background: #f5f7fc; border: 2px solid #d8e0f0; border-radius: 16px; }
    #hk-scan .hk-field:focus-within { background: #fff; border-color: #3b63d8; box-shadow: 0 0 0 4px rgba(59,99,216,.15); }
    #hk-scan input { flex: 1; width: 100%; min-width: 0; height: 72px; border: 0; outline: 0; background: transparent; color: #111827; text-align: center; font-size: 38px; font-weight: 700; }
    #hk-scan input::placeholder { color: #c3cbdc; }
    #hk-scan .hk-unit { color: #64748b; font-size: 15px; font-weight: 600; }
    #hk-scan .hk-echo { min-height: 20px; margin-top: 6px; text-align: center; color: #64748b; font-size: 13px; }
    #hk-scan .hk-echo.hk-error { color: #dc2626; }
    #hk-scan .hk-buttons { display: flex; gap: 10px; margin-top: 8px; }
    #hk-scan .hk-buttons button { min-height: 54px; border: 0; border-radius: 16px; font-size: 16px; font-weight: 600; }
    #hk-scan .hk-cancel { flex: 1; background: #eef1f6; color: #374151; }
    #hk-scan .hk-save { flex: 1.5; background: #1b4a9c; color: #fff; box-shadow: 0 8px 18px rgba(27,74,156,.3); }
    #hk-scan .hk-save:disabled { background: #cbd5e1; color: #fff; box-shadow: none; }
  ` }));
})();
