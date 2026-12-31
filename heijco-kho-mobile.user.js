// ==UserScript==
// @name         HEIJCO Kho - kiểm kê trên điện thoại
// @namespace    heijco-kho
// @version      0.6.0
// @description  Trang chủ, kiểm kê, nhập/xuất/điều chuyển: bảng thành thẻ, ô quét luôn ở trên cùng, bớt lề.
// @match        https://heijco-kho.sse.net.vn/*
// @grant        none
// @run-at       document-idle
// @noframes
// @updateURL    https://dangtinh311.github.io/heijco-userscripts/heijco-kho-mobile.user.js
// @downloadURL  https://dangtinh311.github.io/heijco-userscripts/heijco-kho-mobile.user.js
// ==/UserScript==

(() => {
  'use strict';

  const ROUTE = /\/boxly(\/?$|\/(yeu-cau-kiem-ke|phieu-))/;
  const K = 'html.hk-m .boxly-container';
  const KK = 'html.hk-kk .boxly-container';
  const CARD = `${K} .ant-table-tbody > tr.ant-table-row`;
  const SCAN = `${KK} .ant-row:has(.ant-input-search)`;
  const LINE = `${K} .vat-tu-table .ant-table-tbody > tr.ant-table-row`;
  const FIELD = `${K} .phieu-form`;
  const ROW = `${FIELD} > .ant-row`;


  const KEEP_MS = 45000;
  const media = navigator.mediaDevices;
  let camera = null;
  let release = 0;
  const closeCamera = () => {
    clearTimeout(release);
    camera?.getTracks().forEach((t) => t.stop());
    camera = null;
  };
  if (media?.getUserMedia) {
    const open = media.getUserMedia.bind(media);
    media.getUserMedia = async (c) => {
      if (!c?.video?.facingMode || c.audio) return open(c);
      clearTimeout(release);
      if (camera?.getVideoTracks()[0]?.readyState !== 'live') {
        camera = await open({ ...c, video: { width: { ideal: 1080 }, height: { ideal: 1080 }, aspectRatio: { ideal: 1 }, ...c.video } });
      }
      const copy = camera.clone();
      copy.getTracks().forEach((track) => {
        const stop = track.stop.bind(track);
        track.stop = () => { stop(); clearTimeout(release); release = setTimeout(closeCamera, KEEP_MS); };
      });
      return copy;
    };
  }
  document.addEventListener('visibilitychange', () => { if (document.hidden) closeCamera(); });
  document.addEventListener('click', (e) => {
    const button = e.target.closest?.('button');
    if (!button?.closest('.ant-modal')?.querySelector('#qr-reader')) return;
    if (button.textContent.includes('Thử lại')) closeCamera();
    else if (button.matches('.ant-modal-close') || button.textContent.includes('Quay lại')) setTimeout(closeCamera, 300);
  }, true);

  const constrain = MediaStreamTrack.prototype.applyConstraints;
  MediaStreamTrack.prototype.applyConstraints = function (c) {
    if (this.kind === 'video' && c?.aspectRatio) {
      const { width, height } = this.getSettings();
      if (width && width === height) return Promise.resolve();
      c = { width: { ideal: 1080 }, height: { ideal: 1080 }, ...c };
    }
    return constrain.call(this, c);
  };

  const PASSES = [{ max: 450 }, { max: 660, full: true }, { max: 750 }, { max: 750, zoom: 0.55 }, { max: 500, full: true }];
  let turn = 0;
  const draw = CanvasRenderingContext2D.prototype.drawImage;
  CanvasRenderingContext2D.prototype.drawImage = function (src, ...box) {
    if (this.canvas.id !== 'qr-canvas' || box.length !== 8 || !src.videoWidth) return draw.call(this, src, ...box);
    const pass = PASSES[turn++ % PASSES.length];
    let [x, y, w, h] = pass.full ? [0, 0, src.videoWidth, src.videoHeight] : box;
    if (pass.zoom) [x, y, w, h] = [x + w * (1 - pass.zoom) / 2, y + h * (1 - pass.zoom) / 2, w * pass.zoom, h * pass.zoom];
    const k = Math.min(pass.zoom ? 2 : 1, pass.max / Math.max(w, h));
    this.canvas.width = Math.round(w * k);
    this.canvas.height = Math.round(h * k);
    draw.call(this, src, x, y, w, h, 0, 0, this.canvas.width, this.canvas.height);
    src.closest('#qr-reader')?.setAttribute('data-hk-cam', `Camera ${src.videoWidth}×${src.videoHeight}`);
  };

  const scale = CanvasRenderingContext2D.prototype.scale;
  CanvasRenderingContext2D.prototype.scale = function (x, y) {
    if (x !== -1 || this.canvas.id !== 'qr-canvas') return scale.call(this, x, y);
    this.canvas.width = 1;
    this.canvas.height = 1;
  };


  const CSS = `#qr-reader[data-hk-cam]::after { content: attr(data-hk-cam); display: block; text-align: center; font-size: 12px; color: #555; padding: 4px 0; }
  @media screen and (max-width: 767px) {
  .token-timer { transform: scale(.7); transform-origin: bottom right; opacity: .75; }

  /* Bỏ chuyển động, nhấp nháy, hiệu ứng mờ. Giữ 1ms để web vẫn nhận được sự kiện kết thúc. */
  *, *::before, *::after { animation-duration: 1ms !important; animation-delay: 0s !important; animation-iteration-count: 1 !important; transition-duration: 1ms !important; transition-delay: 0s !important; backdrop-filter: none !important; scroll-behavior: auto !important; }
  .navbar { background: #fff !important; }
  .ant-spin-dot, .ant-spin-dot *, .anticon-spin, .anticon-loading svg { animation-duration: 1.2s !important; animation-iteration-count: infinite !important; }

  /* Bớt các lớp lề lồng nhau */
  ${K} { padding: 4px 6px 80px !important; }
  ${K} .phieu-container, ${K} .phieu-form-container { padding: 0 !important; background: none !important; border: 0 !important; box-shadow: none !important; }
  ${K} .phieu-header { margin: 0 0 12px !important; padding: 8px 4px !important; }
  ${K} .phieu-form-container > div:not(.ant-tabs) { padding: 10px !important; margin: 0 0 8px !important; }
  ${K} .phieu-form-container h3 { display: none; }

  /* Ô quét dính trên cùng, nút quét to */
  ${KK} .phieu-form-container > div:has(.ant-input-search) { position: sticky; top: 0; z-index: 20; background: #fff; box-shadow: 0 4px 10px rgba(0,0,0,.12) !important; }
  ${SCAN} { flex-direction: column; gap: 8px; margin: 0 !important; }
  ${SCAN} > .ant-col { width: 100%; max-width: 100%; flex: none; padding: 0 !important; }
  ${SCAN} input { font-size: 16px; }
  ${SCAN} button.ant-btn-icon-only { width: 100% !important; height: 48px !important; gap: 8px; }
  ${SCAN} button.ant-btn-icon-only::after { content: 'Quét mã QR'; font-size: 16px; font-weight: 600; }

  /* Hai tab chia đôi màn hình */
  ${K} .ant-tabs-nav-list { width: 100%; }
  ${K} .ant-tabs-tab { flex: 1; justify-content: center; margin: 0 !important; padding: 10px 4px !important; }
  ${K} .ant-tabs-tab-btn { white-space: normal; text-align: center; font-size: 13px; }

  /* Bảng thành danh sách thẻ */
  ${K} .ant-tabs-tabpane > div { padding: 0 !important; margin: 0 !important; background: transparent !important; box-shadow: none !important; }
  ${K} .ant-table, ${K} .ant-table-container { background: transparent !important; border: 0 !important; }
  ${K} .ant-table-container::before, ${K} .ant-table-container::after, ${K} .ant-table-cell::after { display: none !important; }
  ${K} .ant-table-content, ${K} .ant-table-header, ${K} .ant-table-body { overflow: visible !important; max-height: none !important; margin: 0 !important; border: 0 !important; }
  ${K} .ant-table table, ${K} .ant-table-thead, ${K} .ant-table-tbody { display: block !important; width: 100% !important; min-width: 0 !important; }
  ${K} .ant-table colgroup, ${K} .ant-table-measure-row { display: none !important; }

  /* Tiêu đề cột: chỉ giữ cột có bộ lọc, xếp thành nút nhỏ */
  ${K} .ant-table-thead > tr { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 8px; }
  ${K} .ant-table-thead > tr > th { display: none !important; }
  ${K} .ant-table-thead > tr > th:has(.ant-table-filter-trigger) { display: block !important; position: static !important; padding: 4px 10px !important; font-size: 12px; border: 1px solid #d9d9d9 !important; border-radius: 16px !important; }

  ${CARD} { display: flex; flex-wrap: wrap; align-items: center; gap: 4px 12px; margin-bottom: 14px; padding: 12px; background: #fff; border: 1px solid #d9deea; border-radius: 14px; box-shadow: 0 2px 8px rgba(30,40,90,.08); }
  ${CARD} > td { display: block; order: 2; position: static !important; padding: 0 !important; border: 0 !important; background: transparent !important; box-shadow: none !important; text-align: left !important; font-size: 13px; white-space: normal !important; overflow: visible !important; }
  ${CARD} > td[data-hk]::before { content: attr(data-hk) ': '; color: #888; }
  ${CARD} > td[data-hk="Thông tin vật tư"] { order: 0; flex: 1 0 100%; }
  ${CARD} > td[data-hk="Thông tin vật tư"]::before, ${CARD} > td[data-hk="Hành động"]::before { content: none; }
  ${CARD} > td[data-hk="Thông tin vật tư"] div { margin: 0 0 4px !important; padding: 0 !important; text-align: left !important; }
  ${CARD} > td[title="Bấm để kiểm kê"]::after { content: 'Bấm để kiểm kê ›'; display: block !important; position: static !important; width: auto !important; transform: none !important; box-shadow: none !important; margin-top: 4px; text-align: right; color: #1890ff; font-size: 12px; }
  ${CARD} .ant-tag:empty { display: none; }
  ${CARD} > td[data-hk="Người kiểm kê"] { flex: 1 0 100%; }
  ${CARD} > td[data-hk="Người kiểm kê"] div { display: inline-block; margin: 0 6px 0 0 !important; }
  ${CARD} > td[data-hk="SL"] { order: 8; flex: 1 1 0; }
  ${CARD} > td[data-hk="SL"] > div { display: inline-block; font-size: 28px !important; }
  ${CARD} > td input { font-size: 18px !important; height: 44px; }
  ${CARD} > td[data-hk="SL"] .ant-input-number { width: 120px; }
  ${CARD} > td[data-hk="Hành động"] { order: 9; flex: 0 0 auto; margin-left: auto; }
  ${CARD} > td[data-hk="Hành động"] .ant-space { display: flex; justify-content: flex-end; gap: 16px !important; }
  ${CARD} > td[data-hk="Hành động"] button { width: 52px !important; height: 44px !important; }
  ${CARD} > td[data-hk="STT"], ${CARD} > td[data-hk-empty] { display: none; }

  /* Phiếu nhập / xuất / điều chuyển */
  ${K} .phieu-container { overflow-x: clip; }
  /* Khối thông tin phiếu: một thẻ trắng, mỗi ô một hàng */
  ${ROW} { margin: 0 !important; padding: 0 4px; background: #fff; }
  ${ROW}:first-child { padding-top: 12px; border-radius: 14px 14px 0 0; }
  ${ROW}:has(+ .ant-row .anticon-qrcode), ${ROW}:has(+ .ant-table-wrapper) { margin-bottom: 12px !important; border-radius: 0 0 14px 14px; }
  ${FIELD} .ant-row > .ant-col { flex: 0 0 100% !important; max-width: 100% !important; }
  ${FIELD} .ant-form-item { margin-bottom: 12px !important; }

  /* Ô nhập bo góc, cao dễ bấm */
  ${FIELD} .ant-input, ${FIELD} .ant-input-affix-wrapper, ${FIELD} .ant-picker, ${FIELD} .ant-input-number, ${FIELD} .ant-select-selector { border-radius: 10px !important; }
  ${FIELD} .ant-input-affix-wrapper, ${FIELD} .ant-picker, ${FIELD} .ant-select, ${FIELD} input.ant-input { width: 100% !important; min-height: 44px; }

  /* Ô tìm vật tư + nút quét: thẻ riêng, dính trên cùng */
  ${ROW}:has(.anticon-qrcode) { position: sticky; top: 0; z-index: 20; margin-bottom: 14px !important; padding: 10px 4px; border-radius: 14px; box-shadow: 0 4px 10px rgba(30,40,90,.14); }
  ${ROW}:has(.anticon-qrcode) .ant-form-item { margin-bottom: 0 !important; }
  ${FIELD} .anticon-qrcode { font-size: 20px; }
  ${FIELD} .ant-input-group-compact:has(.anticon-qrcode) { display: flex !important; width: 100% !important; gap: 8px; }
  ${FIELD} .ant-input-group-compact:has(.anticon-qrcode)::before, ${FIELD} .ant-input-group-compact:has(.anticon-qrcode)::after { display: none; }
  ${FIELD} .ant-input-group-compact:has(.anticon-qrcode) > :not(button) { flex: 1 1 0 !important; width: auto !important; min-width: 0; }
  ${FIELD} .ant-btn:has(.anticon-qrcode) { flex: 0 0 60px; min-height: 44px; border-radius: 10px !important; }

  /* Thẻ vật tư: mỗi ô một hàng */
  ${LINE} { row-gap: 10px; }
  ${LINE} > td { flex: 1 0 100%; min-width: 0; }
  ${LINE} > td[data-hk="Mã hàng"] { order: -1; color: #1890ff; font-size: 16px; font-weight: 600; }
  ${LINE} > td[data-hk="Tên mặt hàng"] { order: 0; }
  ${LINE} > td[data-hk="Mã hàng"]::before, ${LINE} > td[data-hk="Tên mặt hàng"]::before, ${LINE} > td[data-hk="Thao tác"]::before { content: none; }
  ${LINE} > td:has(.ant-select)::before, ${LINE} > td:has(input[type="text"])::before { display: block; margin-bottom: 4px; }
  ${LINE} > td:not(:has(input, .ant-select, button)) > * { display: inline !important; text-align: left !important; }
  ${LINE} > td[data-hk="Theo dõi mã vạch"] { order: 8; flex: 1 1 0; }
  ${LINE} > td[data-hk="Thao tác"] { order: 9; flex: 0 0 auto; margin-left: auto; }
  ${LINE} > td[data-hk="Thao tác"] button { width: 52px !important; height: 44px !important; }

  /* Thẻ trong danh sách phiếu: tên phiếu thay cho mã nội bộ */
  ${CARD}[data-hk-title]::before { content: attr(data-hk-title); order: -1; flex: 1 0 0; font-size: 16px; font-weight: 600; color: #1f2a5c; }
  ${CARD}[data-hk-sub]::after { content: attr(data-hk-sub); order: 0; flex: 1 0 100%; white-space: pre-line; font-size: 13px; color: #555; }
  ${CARD}[data-hk-title] > td[data-hk="Mã phiếu"] { display: none; }

  ${K} .ant-table-thead > tr > th.ant-table-selection-column { display: flex !important; align-items: center; gap: 6px; position: static !important; width: auto !important; padding: 4px 10px !important; border: 1px solid #d9d9d9 !important; border-radius: 16px !important; font-size: 12px; }
  ${K} .ant-table-thead > tr > th.ant-table-selection-column::after { content: 'Chọn tất cả'; display: block !important; position: static !important; width: auto !important; transform: none !important; background: none !important; }
  ${CARD} > td.ant-table-selection-column { order: -2; flex: 0 0 auto; }

  /* Trang chủ: hai cột, thấy đủ 5 chức năng */
  html.hk-m .boxly-content { height: auto !important; max-height: none !important; overflow: visible !important; }
  html.hk-m .boxly-button-grid { display: grid !important; grid-template-columns: 1fr 1fr !important; gap: 10px !important; max-height: none !important; overflow: visible !important; padding: 4px !important; }
  html.hk-m .boxly-button-tile { width: 100% !important; height: auto !important; min-height: 0 !important; padding: 18px 8px !important; }

  ${K} .ant-pagination { flex-wrap: wrap; justify-content: center !important; row-gap: 8px; }
  ${K} .ant-pagination li { min-width: 36px !important; height: 36px !important; line-height: 34px !important; }
  }`;

  const style = document.createElement('style');
  style.id = 'hk-kho-mobile';
  style.textContent = CSS;
  document.getElementById(style.id)?.remove();
  document.head.appendChild(style);

  document.querySelector('meta[name=viewport]')?.setAttribute('content', 'width=device-width,initial-scale=1');

  const labelCells = () => {
    document.querySelectorAll('.boxly-container .ant-table-wrapper').forEach((table) => {
      const names = [...table.querySelectorAll('.ant-table-thead th')].map((th) => th.textContent.trim());
      table.querySelectorAll('tr.ant-table-row').forEach((row) => {
        [...row.cells].forEach((cell, i) => {
          const name = names[i] || '';
          if (name && cell.dataset.hk !== name) cell.dataset.hk = name;
          const text = cell.textContent.trim();
          const empty = !cell.querySelector('button, input, select, textarea') && (text === '' || text === '-');
          if (cell.hasAttribute('data-hk-empty') !== empty) cell.toggleAttribute('data-hk-empty', empty);
        });
      });
    });
  };

  const recordOf = (row) => {
    const node = row.wrappedJSObject || row;
    let fiber = node[Object.keys(node).find((k) => k.startsWith('__reactFiber'))];
    while (fiber && !fiber.memoizedProps?.record) fiber = fiber.return;
    return fiber?.memoizedProps.record;
  };
  const setAttr = (el, name, value) => {
    if (!value) el.removeAttribute(name);
    else if (el.getAttribute(name) !== value) el.setAttribute(name, value);
  };
  const nameSlips = () => {
    if (!location.pathname.includes('/phieu-')) return;
    document.querySelectorAll('.ant-table-wrapper:not(.vat-tu-table) tr.ant-table-row').forEach((row) => {
      const r = recordOf(row) || {};
      const t = (key) => String(r[key] ?? '').trim();
      const who = t('ma_khon') ? `Kho ${t('ma_kho')} → ${t('ma_khon')}` : t('ma_kh') === 'NOIBO' ? 'Nội bộ' : t('ten_kh');
      setAttr(row, 'data-hk-title', t('so_ct') && `Phiếu số ${t('so_ct')}`);
      setAttr(row, 'data-hk-sub', [t('dien_giai'), who].filter(Boolean).join('\n'));
    });
  };

  let pending = false;
  const apply = () => {
    pending = false;
    const root = document.documentElement.classList;
    root.toggle('hk-m', ROUTE.test(location.pathname));
    root.toggle('hk-kk', location.pathname.includes('/yeu-cau-kiem-ke'));
    labelCells();
    nameSlips();
  };
  new MutationObserver(() => {
    if (pending) return;
    pending = true;
    setTimeout(apply, 60);
  }).observe(document.body, { childList: true, subtree: true, characterData: true });
  apply();
})();
