// ==UserScript==
// @name         SAO Hoàn chỉnh (HEIJCO)
// @namespace    heijco.sao.complete
// @version      3.12.5
// @description  Một tệp duy nhất: lớp giao diện + tiện ích (bản "SAO Tổng v2") và các cải tiến theo đánh giá heuristic (menu, Home, lưới, form, lọc báo cáo, in, drill-down trong tab, trang lỗi).
// @match        https://heijco.sse.net.vn/*
// @run-at       document-idle
// @grant        none
// @updateURL    https://dangtinh311.github.io/heijco-userscripts/sao-complete.user.js
// @downloadURL  https://dangtinh311.github.io/heijco-userscripts/sao-complete.user.js
// ==/UserScript==
(function () {
  'use strict';
  if (window.__saoUxLoaded || window.__saoHpLoaded) return;
  window.__saoUxLoaded = true;   // cùng cờ với hai bản cũ → bản cũ nào bật chung sẽ tự bỏ qua
  window.__saoHpLoaded = true;
  const SKIN_CSS = "/* ==========================================================================\r\n   SAO Skin v2 — lớp giao diện thuần CSS cho SAO (SSE Cloud ERP)\r\n   Nạp SAU các tệp CSS hiện có. Không đổi HTML, JS, id, sự kiện, độ rộng cột lưới.\r\n   CÁCH DÙNG THỬ (không cần SSE): cài tiện ích Stylus (Chrome/Edge) → Tạo style mới → dán toàn bộ tệp này →\r\n   \"Áp dụng cho: URL trên tên miền heijco.sse.net.vn\" (Stylus áp dụng cả trong các khung con). Tắt = tắt style.\r\n   CÁCH ĐƯA VÀO SAO (SSE): nối vào cuối Css/Main.css (cả khung chính lẫn trang con đều nạp tệp này)\r\n   hoặc thêm 1 thẻ link cuối <head> master page. Tệp có !important vì CSS nhúng của lưới nạp sau Main.css.\r\n   QUY TẮC AN TOÀN (không được phá):\r\n   - KHÔNG đổi: width/height của khối bố cục, độ rộng cột lưới (px), margin, display, position, float,\r\n     table-layout. Lưới SAO tách 3 bảng (header/thân/footer) canh cột bằng px: đổi độ rộng cột là lệch cột.\r\n   - ĐƯỢC đổi: màu, viền (màu), bóng, bo góc, focus, hover, họ phông, cỡ chữ, độ đậm chữ.\r\n   v2: đổi phông sang Be Vietnam Pro và thống nhất thang cỡ chữ (4 mức, xem mục 1b). Hệ quả có chủ đích: dòng chữ\r\n   cao hơn khoảng 1px và chữ rộng hơn Arial ~4% nên ô lưới độ rộng cố định cắt chữ nhiều hơn một chút.\r\n   Chữ lớn (tùy chọn): bật class \"sao-large\" trên <html> → cả thang tăng 1px.\r\n   ========================================================================== */\r\n\r\n/* ---- 0. Phông Be Vietnam Pro (Google Fonts, giấy phép SIL OFL), thiết kế cho tiếng Việt --------\r\n   Chỉ tải phần cần dùng (unicode-range). Nếu mạng chặn fonts.gstatic.com thì tự rơi về Arial. */\r\n/* vietnamese */\r\n@font-face {\r\n  font-family: 'Be Vietnam Pro';\r\n  font-style: normal;\r\n  font-weight: 400;\r\n  font-display: swap;\r\n  src: url(https://fonts.gstatic.com/s/bevietnampro/v12/QdVPSTAyLFyeg_IDWvOJmVES_Hw4BXoKZA.woff2) format('woff2');\r\n  unicode-range: U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+0300-0301, U+0303-0304, U+0308-0309, U+0323, U+0329, U+1EA0-1EF9, U+20AB;\r\n}\r\n/* latin-ext */\r\n@font-face {\r\n  font-family: 'Be Vietnam Pro';\r\n  font-style: normal;\r\n  font-weight: 400;\r\n  font-display: swap;\r\n  src: url(https://fonts.gstatic.com/s/bevietnampro/v12/QdVPSTAyLFyeg_IDWvOJmVES_Hw5BXoKZA.woff2) format('woff2');\r\n  unicode-range: U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C4, U+2113, U+2C60-2C7F, U+A720-A7FF;\r\n}\r\n/* latin */\r\n@font-face {\r\n  font-family: 'Be Vietnam Pro';\r\n  font-style: normal;\r\n  font-weight: 400;\r\n  font-display: swap;\r\n  src: url(https://fonts.gstatic.com/s/bevietnampro/v12/QdVPSTAyLFyeg_IDWvOJmVES_Hw3BXo.woff2) format('woff2');\r\n  unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD;\r\n}\r\n/* vietnamese */\r\n@font-face {\r\n  font-family: 'Be Vietnam Pro';\r\n  font-style: normal;\r\n  font-weight: 600;\r\n  font-display: swap;\r\n  src: url(https://fonts.gstatic.com/s/bevietnampro/v12/QdVMSTAyLFyeg_IDWvOJmVES_HToIW86Rb0bcw.woff2) format('woff2');\r\n  unicode-range: U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+0300-0301, U+0303-0304, U+0308-0309, U+0323, U+0329, U+1EA0-1EF9, U+20AB;\r\n}\r\n/* latin-ext */\r\n@font-face {\r\n  font-family: 'Be Vietnam Pro';\r\n  font-style: normal;\r\n  font-weight: 600;\r\n  font-display: swap;\r\n  src: url(https://fonts.gstatic.com/s/bevietnampro/v12/QdVMSTAyLFyeg_IDWvOJmVES_HToIW87Rb0bcw.woff2) format('woff2');\r\n  unicode-range: U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C4, U+2113, U+2C60-2C7F, U+A720-A7FF;\r\n}\r\n/* latin */\r\n@font-face {\r\n  font-family: 'Be Vietnam Pro';\r\n  font-style: normal;\r\n  font-weight: 600;\r\n  font-display: swap;\r\n  src: url(https://fonts.gstatic.com/s/bevietnampro/v12/QdVMSTAyLFyeg_IDWvOJmVES_HToIW81Rb0.woff2) format('woff2');\r\n  unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD;\r\n}\r\n/* vietnamese */\r\n@font-face {\r\n  font-family: 'Be Vietnam Pro';\r\n  font-style: normal;\r\n  font-weight: 700;\r\n  font-display: swap;\r\n  src: url(https://fonts.gstatic.com/s/bevietnampro/v12/QdVMSTAyLFyeg_IDWvOJmVES_HSMIG86Rb0bcw.woff2) format('woff2');\r\n  unicode-range: U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+0300-0301, U+0303-0304, U+0308-0309, U+0323, U+0329, U+1EA0-1EF9, U+20AB;\r\n}\r\n/* latin-ext */\r\n@font-face {\r\n  font-family: 'Be Vietnam Pro';\r\n  font-style: normal;\r\n  font-weight: 700;\r\n  font-display: swap;\r\n  src: url(https://fonts.gstatic.com/s/bevietnampro/v12/QdVMSTAyLFyeg_IDWvOJmVES_HSMIG87Rb0bcw.woff2) format('woff2');\r\n  unicode-range: U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C4, U+2113, U+2C60-2C7F, U+A720-A7FF;\r\n}\r\n/* latin */\r\n@font-face {\r\n  font-family: 'Be Vietnam Pro';\r\n  font-style: normal;\r\n  font-weight: 700;\r\n  font-display: swap;\r\n  src: url(https://fonts.gstatic.com/s/bevietnampro/v12/QdVMSTAyLFyeg_IDWvOJmVES_HSMIG81Rb0.woff2) format('woff2');\r\n  unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD;\r\n}\r\n\r\n:root {\r\n  --sao-ink: #1d2433;      /* chữ chính, tương phản 15:1 trên trắng */\r\n  --sao-muted: #4b5b75;    /* chữ phụ, 6.9:1 */\r\n  --sao-navy: #0e2d5f;     /* tiêu đề, tab chọn */\r\n  --sao-blue: #1f5f9a;     /* chữ nút, tiêu đề cột (6.6:1) */\r\n  --sao-link: #0b5cad;     /* liên kết */\r\n  --sao-ring: #0b5cad;     /* khung focus */\r\n  --sao-line: #d3dbe8;     /* đường kẻ */\r\n  --sao-line-strong: #9db8dd;\r\n  --sao-head: #eef3fb;     /* nền tiêu đề cột */\r\n  --sao-soft: #f4f8ff;     /* nền nhẹ */\r\n  --sao-zebra: #f5f8fc;    /* dòng xen kẽ */\r\n  --sao-hover: #e4eefc;    /* rê chuột */\r\n  --sao-select: #cfe2fb;   /* dòng chọn */\r\n  --sao-disabled: #eef1f6; /* ô khóa */\r\n  --sao-danger: #b42318;\r\n  --sao-warn: #b03a0a;     /* tên công ty: cam đậm, 4.9:1 trên nền #dfe8f6 của thanh trên */\r\n  --sao-font: \"Be Vietnam Pro\", Arial, \"Helvetica Neue\", Helvetica, sans-serif;\r\n  /* Thang cỡ chữ (4 mức) dùng cho MỌI thành phần; chữ lớn chỉ đổi 4 giá trị này */\r\n  --fs-sm: 11px;    /* chú thích nhỏ */\r\n  --fs-base: 12px;  /* lưới, nút, ô nhập, tab, menu con, thẻ, phân trang */\r\n  --fs-md: 13px;    /* nhóm menu, tên công ty, tiêu đề hộp thoại */\r\n  --fs-lg: 15px;    /* dòng thông tin đầu trang chi tiết/báo cáo, tiêu đề lối tắt Home */\r\n}\r\n\r\n/* ---- 1. Phông: một họ duy nhất (hiện lẫn Verdana và sans-serif) ----------- */\r\nhtml body, html body input, html body select, html body textarea, html body button,\r\n.FormInput, .FormInputDisabled, .FormTextArea, .FormTextAreaDisabled, .FormComboBox, .FormComboBoxDisabled,\r\n.GridHeaderStyle, .GridHeaderText, .HeaderCellContainer, .HeaderCellContainer a,\r\n.GridPager, .GridPager a, .GridPager b, .item-toolbar, .btn-item, .UpdateDlgTitleText,\r\n#cssmenu, #cssmenu li, #cssmenu a, #cssmenu h3, .tabs li a.tabs-inner, .tabs-title, .ajax__tab_tab,\r\n.ContextMenuPanel a.ContextMenuItem, .MenuExtenderContextItem, ul.box-list li.box-item a, ul.box-list li.box-item span,\r\n#CopyrightText, #ctl00_MenuExtender_SearchInput {\r\n  font-family: var(--sao-font) !important;\r\n}\r\nhtml body { color: var(--sao-ink); }\r\n/* Không dùng \".x *\" cho phông: các icon Font Awesome (nút, bộ lọc, mũi tên sắp xếp) dùng phông riêng. */\r\n\r\n/* ---- 1b. Thang cỡ chữ thống nhất (hiện lẫn 8.5pt, 11, 12, 14px) ------------- */\r\nhtml body { font-size: var(--fs-base) !important; }\r\n.toolbar-list .item-toolbar, .btn-from-list .btn-item, .Dialog button, .btn-filter, .toolbar-detail-list .item-toolbar,\r\n.GridHeader, .GridHeaderStyle, .GridHeaderText, .HeaderCellContainer, .HeaderCellContainer a,\r\n[id$=\"_gridTable\"], [id$=\"_gridTable\"] *, .GridFooter, .FooterCellDefault,\r\n.GridPager, .GridPager a, .GridPager b,\r\n.FormInput, .FormInputDisabled, .FormTextArea, .FormTextAreaDisabled, .FormComboBox, .FormComboBoxDisabled,\r\n.tabs-title, .tabs li a.tabs-inner, .ajax__tab_tab, #cssmenu ul ul, #cssmenu ul ul a,\r\n.ContextMenuPanel a.ContextMenuItem, .MenuExtenderContextItem, ul.box-list li.box-item a, ul.box-list li.box-item span,\r\n#ctl00_MenuExtender_SearchInput { font-size: var(--fs-base) !important; }\r\n#CopyrightText, .UpdateDlgTitleText { font-size: var(--fs-md) !important; }\r\n.UpdateDlgTitleText { font-weight: 600; }\r\n/* Tên nhóm menu: chỗ chứa chỉ ~160px (menu rộng 220px, trừ icon và mũi tên). \"Kế toán tiền mặt, tiền gửi\" ở 13px đậm\r\n   rộng 162px → xuống 2 dòng làm lệch chiều cao các nhóm; ở 12px đậm rộng 150px → vừa. min() giữ ≤12px cả khi bật chữ lớn. */\r\n#cssmenu h3, #cssmenu h3 a { font-size: min(var(--fs-base), 12px) !important; font-weight: 600; }\r\n/* Dòng thông tin đầu trang chi tiết/báo cáo (\"Vật tư: …\", \"Từ ngày … đến ngày …\", \"Số báo giá …\"):\r\n   là tiêu đề cho biết đang xem cái gì nên phải nổi bật, không nhỏ hơn dữ liệu bên dưới. */\r\n.sub-title, .InfoFilter, .InfoFilterText, .Information { font-size: var(--fs-lg) !important; }\r\n.sub-title, .InfoFilter, .InfoFilterText { font-weight: 600; color: var(--sao-navy); }\r\n.Information { color: var(--sao-link); }\r\n/* khối do sao-features đánh dấu (A8) khi tên lớp thực tế khác: chứa biểu tượng (i) của dòng thông tin */\r\n.saoux-info, .saoux-info span, .saoux-info b { font-size: var(--fs-lg) !important; font-weight: 600; color: var(--sao-navy); }\r\n.saoux-info .Information { color: var(--sao-link); }\r\n\r\n/* ---- 2. Focus nhìn thấy được (hiện có 1000+ phần tử bị outline:none) ---- */\r\na:focus-visible, button:focus-visible, input:focus-visible, select:focus-visible,\r\ntextarea:focus-visible, [tabindex]:focus-visible {\r\n  outline: 2px solid var(--sao-ring) !important;\r\n  outline-offset: -2px;\r\n}\r\n\r\n/* ---- 3. Nút (thanh công cụ, nút hộp thoại) ------------------------------ */\r\n.toolbar-list .item-toolbar, .btn-from-list .btn-item, .Dialog button, .btn-filter,\r\n.toolbar-detail-list .item-toolbar {\r\n  color: var(--sao-blue) !important;\r\n  text-shadow: none !important;\r\n  background: #fff !important;\r\n  border-color: var(--sao-line) !important;\r\n  border-radius: 4px !important;\r\n  transition: background-color .15s, border-color .15s, box-shadow .15s !important;\r\n}\r\n.toolbar-list .item-toolbar:hover, .btn-from-list .btn-item:hover, .Dialog button:hover,\r\n.toolbar-detail-list .item-toolbar:hover {\r\n  background: var(--sao-hover) !important;\r\n  border-color: var(--sao-line-strong) !important;\r\n}\r\n.toolbar-list .item-toolbar:active, .btn-from-list .btn-item:active { background: var(--sao-select) !important; }\r\n.toolbar-list .item-toolbar[disabled], .btn-from-list .btn-item[disabled],\r\n.item-toolbar.Disabled, .btn-item.Disabled { opacity: .5; cursor: not-allowed !important; }\r\n/* Nút chính (Lưu, Nhận): nhận biết qua biểu tượng, không đổi markup */\r\n.btn-from-list .btn-item:has(.btn-ok), .Dialog button:has(.btn-ok) {\r\n  background: var(--sao-blue) !important; border-color: var(--sao-blue) !important; color: #fff !important;\r\n}\r\n.btn-from-list .btn-item:has(.btn-ok):hover { background: var(--sao-navy) !important; border-color: var(--sao-navy) !important; }\r\n.btn-from-list .btn-item:has(.btn-delete) { color: var(--sao-danger) !important; }\r\n\r\n/* ---- 4. Lưới dữ liệu (giữ nguyên kích thước ô, chỉ đổi màu) ------------- */\r\n.GridHeader { background-color: var(--sao-head) !important; }\r\n.HeaderCellDefault { border-color: var(--sao-line) !important; }\r\n.HeaderCellContainer, .HeaderCellContainer a { color: var(--sao-navy) !important; }\r\n.CellDefault { border-left-color: var(--sao-line) !important; border-right-color: var(--sao-line) !important; }\r\n.RowCellDefault { background-color: var(--sao-zebra) !important; }          /* dòng xen kẽ (nay xám #e3e7ea đậm) */\r\n.RowCellContainer { color: var(--sao-ink) !important; }\r\ntr.Highlight, tr.Highlight td, .Highlight { background-color: var(--sao-hover) !important; }\r\ntable.DataView tr.Highlight td.Cell { background-color: var(--sao-hover) !important; }\r\n[id$=\"_gridTable\"] tr:focus-within td { background-color: var(--sao-select) !important; }  /* dòng đang chọn */\r\n/* số thứ tự cột đầu: chữ #8f8faf (3:1) → đủ tương phản */\r\n[id$=\"_gridTable\"] td:first-child, [id$=\"_gridTable\"] td:first-child * { color: var(--sao-muted) !important; }\r\n/* số canh thẳng hàng */\r\n[id$=\"_gridTable\"] input, [id$=\"_gridTable\"] td { font-variant-numeric: tabular-nums; }\r\n.GridFooter, .FooterCellDefault { color: var(--sao-navy); }\r\n\r\n/* ---- 5. Hộp thoại và form ------------------------------------------------ */\r\n.ModalBackground { background-color: var(--sao-navy) !important; opacity: .45 !important; }   /* nay xám #808080 70% */\r\n.UpdateDlgPanel { border-radius: 6px !important; box-shadow: 0 12px 32px rgba(14,45,95,.30) !important; }\r\n.UpdateDlgTitle { background: var(--sao-soft) !important; color: var(--sao-navy) !important; border-bottom: 1px solid var(--sao-line); }\r\n.UpdateDlgFooter { background: var(--sao-soft); }\r\n/* ô nhập: gạch chân giữ màu #ddd hiện có (đậm hơn sẽ làm lộ các ô trống ẩn cuối form) */\r\n.FormContainerInput { transition: background-color .15s; }\r\n.FormContainerInput:hover { background-color: var(--sao-soft); }\r\n.FormContainerInput:focus-within { background-color: #eaf2ff; border-bottom-color: var(--sao-ring) !important; box-shadow: inset 0 -1px 0 var(--sao-ring); }\r\n.FormContainerInput:focus-within input { outline: none !important; }   /* khung đã vẽ ở ô chứa */\r\n/* ô bắt buộc: vạch cam bên trái (box-shadow trong, không đổi kích thước) */\r\n.FormContainer.Required { box-shadow: inset 3px 0 0 #e29a3b; }\r\n/* ô khóa/tự điền: nay chữ đen y như ô sửa được → chữ xám để phân biệt.\r\n   Không tô nền ô khóa: sẽ làm lộ các ô trống ẩn. Muốn có nền cần SSE gắn class khi ô có giá trị. */\r\n.FormInputDisabled, .FormComboBoxDisabled, .FormTextAreaDisabled { color: var(--sao-muted) !important; }\r\n.CellImgLookup::before, .CellImgCalendar::before { color: var(--sao-blue) !important; }\r\n/* tab trong form (AjaxControlToolkit) */\r\n.ajax__tab_df .ajax__tab_tab { color: var(--sao-blue) !important; }                       /* nay #337ab7 trên #f5f5f5 = 4.2:1 */\r\n.ajax__tab_df .ajax__tab_active .ajax__tab_tab { color: var(--sao-navy) !important; box-shadow: inset 0 2px 0 var(--sao-ring); }\r\n.ajax__tab_df .ajax__tab_hover .ajax__tab_tab { background-color: var(--sao-hover); }\r\n\r\n/* ---- 6. Menu ngữ cảnh, danh sách mẫu in, thẻ góc phải -------------------- */\r\n.ContextMenuPanel, .MenuExtenderContextPanel .modal-dialog, #loginForm .loginForm-wrap, ul.box-list {\r\n  border-radius: 6px; box-shadow: 0 8px 24px rgba(14,45,95,.25);\r\n}\r\n.ContextMenuPanel a.ContextMenuItem:hover, ul.box-list li.box-item:hover { background-color: var(--sao-hover) !important; }\r\n.MenuExtenderContextItem:hover { background-color: var(--sao-hover) !important; }\r\nul.box-list li.box-item span, ul.box-list li.box-item a { color: var(--sao-ink) !important; }\r\n\r\n/* ---- 7. Khung chính: thanh trên, menu, tab ------------------------------- */\r\n#footerWrapper td#mpFooter #CopyrightText, #CopyrightText { color: var(--sao-warn) !important; }   /* nay cam #ff8422 (2.6:1); selector dài để thắng luật cũ */\r\n.MenuSearchBox { border-color: var(--sao-line-strong) !important; transition: border-color .15s, box-shadow .15s; }\r\n.MenuSearchBox:focus-within, .MenuSearchBox:hover { border-color: var(--sao-ring) !important; box-shadow: 0 0 0 2px rgba(11,92,173,.18); }\r\n#ctl00_MenuExtender_SearchInput { color: var(--sao-ink) !important; }\r\n/* menu trái */\r\n#cssmenu > ul > li { background-color: var(--sao-head) !important; border-bottom-color: var(--sao-line) !important; transition: background-color .15s; }\r\n#cssmenu > ul > li:hover { background-color: var(--sao-hover) !important; }\r\n#cssmenu > ul > li.active { background-color: var(--sao-select) !important; box-shadow: inset 3px 0 0 var(--sao-ring); }\r\n#cssmenu h3 a, #cssmenu h3 { color: var(--sao-navy) !important; }\r\n#cssmenu ul ul a { color: var(--sao-ink) !important; }\r\n#cssmenu ul ul a:hover { background-color: var(--sao-hover) !important; color: var(--sao-navy) !important; }\r\n/* tab EasyUI: bỏ gradient, tab chọn có vạch xanh trên */\r\n.tabs-header, .tabs-tool { background-color: var(--sao-head) !important; }\r\n.tabs li a.tabs-inner { background: transparent !important; color: var(--sao-navy) !important; transition: background-color .15s; }\r\n.tabs li a.tabs-inner:hover { background: var(--sao-hover) !important; }\r\n.tabs li.tabs-selected a.tabs-inner { background: #fff !important; box-shadow: inset 0 2px 0 var(--sao-ring); color: var(--sao-navy) !important; }\r\n.tabs li a.tabs-close { opacity: .7; }\r\n\r\n/* ---- 7b. Sửa lỗi có sẵn bằng CSS thuần -------------------------------------\r\n   A6 Thu gọn menu: luật ẩn nhãn gốc ở Main.css dòng 16–17 bị hỏng (thiếu dấu phẩy:\r\n   \"…li:hover ul, footerWrapper\" xuống dòng \"body.folded #cssmenu a\") nên tên nhóm vẫn hiện và vỡ.\r\n   Đã thử trên SAO thật: menu thu gọn chỉ còn cột icon, nội dung chiếm đủ ngang. */\r\nbody.folded #cssmenu a, body.folded #cssmenu h3 a { display: none; }\r\n/* C5 (phần CSS): nút Thoát nổi bật, tách khỏi các mục thường */\r\n#ctl00_MenuExtender_Logout { color: var(--sao-danger) !important; font-weight: bold; }\r\n\r\n/* ---- 7c. Thành phần do sao-features.js thêm vào (chỉ là phần thêm, không đổi phần có sẵn) --- */\r\n/* Tên người dùng: đặt cố định cạnh nút chấm vuông (không nằm trong khối của nút nên không làm xô lệch thanh trên) */\r\n#saoux-user { position: fixed; top: 8px; right: 46px; z-index: 5; white-space: nowrap; font-size: var(--fs-base); font-weight: 600; color: var(--sao-navy); pointer-events: none; }\r\n/* Khung Ghim & gần đây: ẩn khi menu thu gọn (cột chỉ rộng 35px) */\r\n#saoux-quick { margin: 4px; padding: 6px 8px; border: 1px solid #95b8e7; border-radius: 3px; background: var(--sao-soft); font-size: var(--fs-base); }\r\n#saoux-quick button { border: 0; background: none; cursor: pointer; font-size: 16px; line-height: 1; min-width: 24px; min-height: 24px; padding: 2px 4px; color: var(--sao-muted); }\r\n#saoux-quick button.pinned { color: #8a5a00; }\r\n#saoux-quick button:hover { background: var(--sao-hover); border-radius: 3px; }\r\nbody.folded #saoux-quick { display: none; }\r\n#saoux-dash { padding: 12px 16px; font-family: var(--sao-font); font-size: var(--fs-base); color: var(--sao-ink); }\r\n#saoux-dash h2 { font-size: var(--fs-lg); font-weight: 600; color: var(--sao-navy); margin: 0 0 8px; }\r\n#saoux-dash .sd-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(230px, 1fr)); gap: 8px; margin-bottom: 18px; }\r\n#saoux-dash button.sd-card { text-align: left; border: 1px solid var(--sao-line); background: #fff; border-radius: 4px; padding: 8px 10px; color: var(--sao-link); cursor: pointer; font: inherit; }\r\n#saoux-dash button.sd-card:hover { background: var(--sao-hover); border-color: var(--sao-line-strong); }\r\n#saoux-dash .sd-empty { color: var(--sao-muted); }\r\n\r\n/* ---- 8. Giảm chuyển động nếu người dùng yêu cầu ------------------------- */\r\n@media (prefers-reduced-motion: reduce) { * { transition: none !important; animation: none !important; } }\r\n\r\n/* ---- 9. TÙY CHỌN (mặc định tắt): chữ lớn. Bật bằng class trên <html> ------\r\n   Cả thang cỡ chữ tăng 1px (các mức vẫn giữ tỉ lệ với nhau). Có thể làm cắt chữ ở ô rộng cố định. */\r\nhtml.sao-large { --fs-sm: 12px; --fs-base: 13px; --fs-md: 14px; --fs-lg: 16px; }\r\n";
  const HP_VERSION = '3.12.5';
  const HP_CSS = "/* Bản xem trước heuristic: CHỈ kiểu dáng cho phần tử do script thêm (tiền tố saohp-) và vài lớp đánh dấu.\n   Màu theo thang của v2: chữ #1d2433, phụ #4b5b75, navy #0e2d5f, xanh #1f5f9a, viền focus #0b5cad,\n   đường kẻ #d3dbe8, nền nhạt #f4f8ff, đỏ #b42318. Cỡ chữ 11/12/13/15px. */\n#saohp-restore, #saohp-filter-tip, .saohp-dialog, .saohp-chips, .saohp-note,\n.saohp-print-search, .saohp-card-hint, .saohp-dirty, #saohp-error {\n  font-family: \"Be Vietnam Pro\", \"Segoe UI\", Arial, sans-serif;\n  box-sizing: border-box;\n}\n.saohp-btn {\n  font: 600 12px/1 \"Be Vietnam Pro\", \"Segoe UI\", Arial, sans-serif;\n  height: 28px; padding: 0 12px; border-radius: 4px; cursor: pointer;\n  border: 1px solid #d3dbe8; background: #fff; color: #1f5f9a;\n}\n.saohp-btn:hover { background: #e4eefc; }\n.saohp-btn-primary { background: #1f5f9a; border-color: #1f5f9a; color: #fff; }\n.saohp-btn-primary:hover { background: #0e2d5f; }\n.saohp-btn-danger { color: #b42318; border-color: #b42318; }\n.saohp-btn-danger:hover { background: #fdecea; }\n.saohp-btn:focus-visible, .saohp-chip:focus-visible, .saohp-link:focus-visible, .saohp-x:focus-visible,\n.saohp-card-close:focus-visible, .saohp-print-search input:focus-visible { outline: 2px solid #0b5cad; outline-offset: 1px; }\n\n/* K: nhãn \"Ctrl+K\" nổi ở mép phải ô tìm nhanh (không nhận chuột, bấm xuyên qua vào ô) */\n#saohp-kbd {\n  position: fixed; z-index: 9999; display: none; height: 18px; padding: 0 5px; pointer-events: none;\n  border: 1px solid #d3dbe8; border-bottom-width: 2px; border-radius: 4px; background: #fff;\n  font: 600 11px/15px \"Be Vietnam Pro\", \"Segoe UI\", Arial, sans-serif; color: #4b5b75;\n}\n\n/* F04: thanh báo đã mở lại tab */\n#saohp-restore {\n  position: fixed; top: 40px; left: 50%; transform: translateX(-50%); z-index: 99999;\n  display: flex; align-items: center; gap: 10px; padding: 8px 10px 8px 12px;\n  background: #f4f8ff; border: 1px solid #d3dbe8; border-left: 3px solid #1f5f9a; border-radius: 4px;\n  box-shadow: 0 6px 18px rgba(14,45,95,.18); font-size: 12px; color: #1d2433;\n}\n.saohp-i { width: 16px; height: 16px; border-radius: 50%; border: 1.5px solid #1f5f9a; color: #1f5f9a;\n  font: 700 10px/13px Georgia, serif; text-align: center; }\n.saohp-x { border: 0; background: transparent; color: #4b5b75; font-size: 18px; line-height: 1; width: 24px; height: 24px; cursor: pointer; border-radius: 4px; }\n.saohp-x:hover { background: #e4eefc; color: #1d2433; }\n\n/* FIT-SHELL: khung chính vừa khít cửa sổ. Gốc: \".content-wrap\" cao 100% của \"#bodyWrapper\" NHƯNG nằm dưới thanh trên\n   (cao ~31px) nên tràn xuống dưới đúng chừng đó → xuất hiện thanh trượt dọc ngoài cùng. Vùng tab thì chỉ cao 96%. */\n#bodyWrapper .content-wrap { box-sizing: border-box !important; height: calc(100% - 31px) !important; }\n#mpMainBody { height: 100% !important; }\n/* HOME: bỏ khung \"Ghim & gần đây\" (của v2) ở đầu cột menu: tab Home đã có đúng 2 danh sách đó, ghim làm ngay trên thẻ. */\n#saoux-quick { display: none !important; }\n\n/* HOME: thẻ chức năng nổi bật hơn: chữ đậm, vạch màu bên trái, đổ bóng hai lớp; nhấc nhẹ khi rê chuột.\n   Thẻ đã ghim vạch vàng, thẻ mở gần đây vạch xanh. Ngôi sao ghim/bỏ ghim ở góc phải thẻ. */\n#saoux-dash button.sd-card {\n  position: relative; padding: 11px 38px 11px 12px !important; font-weight: 700 !important; color: #0e2d5f !important;\n  background: #fff !important; border: 1px solid #c9d6ea !important; border-left: 4px solid #1f5f9a !important; border-radius: 6px !important;\n  box-shadow: 0 2px 6px rgba(14,45,95,.20), 0 1px 2px rgba(14,45,95,.14) !important;\n  transition: transform .12s ease, box-shadow .12s ease, background-color .12s ease;\n}\n#saoux-dash button.sd-card.saohp-pinned { border-left-color: #e29a3b !important; background: #fffaf2 !important; }\n#saoux-dash button.sd-card:hover { background: #f4f8ff !important; transform: translateY(-2px); box-shadow: 0 8px 16px rgba(14,45,95,.26), 0 2px 4px rgba(14,45,95,.16) !important; }\n#saoux-dash button.sd-card.saohp-pinned:hover { background: #fff3e0 !important; }\n#saoux-dash button.sd-card:active { transform: translateY(0); box-shadow: 0 1px 3px rgba(14,45,95,.25) !important; }\n#saoux-dash button.sd-card:focus-visible { outline: 2px solid #0b5cad; outline-offset: 2px; }\n.saohp-star {\n  position: absolute; top: 50%; right: 8px; transform: translateY(-50%); width: 26px; height: 26px; border-radius: 4px;\n  display: flex; align-items: center; justify-content: center; font-size: 17px; line-height: 1; color: #4b5b75; cursor: pointer;\n}\n.saohp-pinned .saohp-star { color: #b7791f; }\n.saohp-star:hover { background: #e4eefc; color: #0e2d5f; }\n.saohp-star:focus-visible { outline: 2px solid #0b5cad; outline-offset: 1px; }\n#saohp-home-tools { position: absolute; top: 10px; right: 20px; z-index: 2; font: 600 12px \"Be Vietnam Pro\", \"Segoe UI\", Arial, sans-serif; color: #1d2433; }\n#saohp-home-tools label { display: inline-flex; align-items: center; gap: 4px; cursor: pointer; padding: 4px 8px; border-radius: 4px; }\n#saohp-home-tools label:hover { background: #e4eefc; }\n@media (prefers-reduced-motion: reduce) { #saoux-dash button.sd-card { transition: none; } #saoux-dash button.sd-card:hover { transform: none; } }\n\n/* PRINT: danh sách mẫu in (34 mẫu) cao hơn cửa sổ → thanh trượt rơi ra ngoài, nằm ở lớp phủ cả màn hình chứ không ở hộp.\n   Cho phần thân của hộp tự cuộn, ô tìm dính mép trên (top âm = đệm 15px của thân hộp, vì mốc dính tính từ mép nội dung). */\n.MenuExtenderContextPanel .modal-body { max-height: calc(100vh - 72px); overflow-y: auto; overscroll-behavior: contain; scrollbar-width: thin; scrollbar-color: #9fb3d1 #f4f8ff; }\n.MenuExtenderContextPanel .saohp-print-search { position: sticky; top: -15px; z-index: 2; margin: -15px -15px 6px; padding: 8px 15px; background: #fff; border-bottom: 1px solid #d3dbe8; }\n\n/* DRAWER: hộp chứng từ thành ngăn trượt từ phải, rộng 3/4 khung tab, cao hết khung (script: record-dialog-right-drawer.js) */\n/* Kiểu \"slider\" như mẫu Bitrix24: CÁCH MÉP TRÊN một khoảng vừa phải (không sát hàng tab trên cùng), bo góc trên-trái.\n   --saohp-gap (16px) và --saohp-r (14px) dùng chung cho ngăn chứng từ và ngăn chi tiết trong trang. */\nhtml { --saohp-gap: 16px; --saohp-r: 14px; --saohp-w: min(92vw, 1900px); }\n.UpdateDlgPanel.saohp-drawer {\n  position: fixed !important; top: var(--saohp-gap) !important; right: 0 !important; left: auto !important; bottom: auto !important;\n  width: var(--saohp-w) !important; height: calc(100vh - var(--saohp-gap)) !important; margin: 0 !important;\n  border-radius: var(--saohp-r) 0 0 0 !important; overflow: hidden !important;\n  box-shadow: -10px 0 28px rgba(14,45,95,.35) !important;\n  animation: saohp-slide-in .26s cubic-bezier(.22,.8,.3,1) both;\n}\n/* Ngăn ĐƠN GIẢN (hộp Xem/Sửa của danh mục nhỏ: hợp đồng, vụ việc, nhân viên bán hàng…; cỡ gốc cố định ~573px, không co giãn):\n   CÙNG KHUNG với mọi ngăn khác (75% / mở rộng 92%, có nút ×, ↔). Phần cỡ cố định của SAO được kéo giãn theo bề rộng ngăn:\n   khung nền phủ kín, các bảng trong khung & tab rộng 100%, chân hộp (Mới/Sửa/Xóa/Đóng) ghim đáy. */\n.UpdateDlgPanel.saohp-simple > div:nth-child(2) { width: 100% !important; height: 100% !important; }\n.UpdateDlgPanel.saohp-simple .UpdateDlgFrame table, .UpdateDlgPanel.saohp-simple .ajax__tab_body table { width: 100% !important; }\n.UpdateDlgPanel.saohp-simple .UpdateDlgFloor { display: flex !important; flex-direction: column; }\n.UpdateDlgPanel.saohp-simple .UpdateDlgFooter { margin-top: auto; }\n.UpdateDlgPanel.saohp-simple .Grip { display: none !important; }\n.UpdateDlgPanel.saohp-drawer #btn-resize, .UpdateDlgPanel.saohp-drawer .UpdateDlgTitle .btn-header-form { display: none !important; }\n.UpdateDlgPanel.saohp-drawer .UpdateDlgTitle { cursor: default !important; }\n/* Màn thấp (laptop 1366x768, hoặc 1920x1080 đặt 125-150%): thân hộp SAO cần tối thiểu ~630px nên nút ở chân (Lưu, Hủy, Đóng) bị cắt mất ngoài đáy ngăn.\n   Cho phần thân CUỘN trong ngăn và GHIM chân hộp xuống đáy: nút luôn nhìn thấy ở mọi cỡ. (Đo trên SAO thật: khung cao 500/550/630px đều cắt nút.)\n   Thanh cuộn chỉ hiện khi thật sự thiếu chỗ (script đặt overflow-y hidden/auto theo độ thiếu). */\n.UpdateDlgPanel.saohp-drawer .UpdateDlgBorder { height: 100% !important; }\n.UpdateDlgPanel.saohp-drawer .UpdateDlgFloor { height: 100% !important; overflow-x: hidden !important; overflow-y: auto; }\n.UpdateDlgPanel.saohp-drawer .UpdateDlgFooter { position: sticky !important; bottom: 0; z-index: 20; background: #f4f8ff; box-shadow: 0 -1px 0 #d3dbe8; }\n@keyframes saohp-slide-in { from { transform: translateX(100%); opacity: .55; } to { transform: none; opacity: 1; } }\n/* Nút đóng / mở rộng ở mép TRÁI ngăn, hình chữ D: bo tròn bên trái (border-radius: 120px 0 0 120px), mép phải phẳng dính vào ngăn */\n#saohp-handles { position: fixed; top: calc(var(--saohp-gap) + 14px); right: var(--saohp-w); z-index: 10006; display: none; flex-direction: column; gap: 6px; align-items: flex-end; animation: saohp-handles-in .26s cubic-bezier(.22,.8,.3,1) both; }\n#saohp-handles.on { display: flex; }\n.saohp-handle {\n  width: 30px; height: 38px; padding: 0 0 0 5px; border: 0; border-radius: 120px 0 0 120px; cursor: pointer;\n  display: flex; align-items: center; justify-content: center; background: #fff; color: #0e2d5f;\n  box-shadow: -3px 2px 10px rgba(14,45,95,.34); transition: background-color .12s, color .12s, width .12s;\n}\n.saohp-handle:hover { background: #e4eefc; width: 34px; }\n.saohp-handle-close:hover { background: #fdecea; color: #b42318; }\n.saohp-handle:focus-visible { outline: 2px solid #0b5cad; outline-offset: -3px; }\n@keyframes saohp-handles-in { from { transform: translateX(92vw); opacity: 0; } to { transform: none; opacity: 1; } }\n@media (prefers-reduced-motion: reduce) { .UpdateDlgPanel.saohp-drawer, #saohp-handles { animation: none; } }\n\n/* DETAIL: ngăn chi tiết (iframe) mở ngay trong trang báo cáo thay cho tab mới (script: detail-page-in-drawer.js) */\n.saohp-detail { position: fixed; inset: 0; z-index: 20000; }\n.saohp-detail-scrim { position: absolute; inset: 0; background: rgba(14,45,95,.38); animation: saohp-fade-in .2s ease both; }\n.saohp-detail-panel { position: absolute; top: var(--saohp-gap, 16px); right: 0; bottom: 0; width: var(--saohp-w, 92vw); background: #fff; border-radius: var(--saohp-r, 14px) 0 0 0; overflow: hidden; box-shadow: -10px 0 28px rgba(14,45,95,.35); animation: saohp-slide-in .26s cubic-bezier(.22,.8,.3,1) both; }\n/* Trang bên trong còn đang dựng (danh sách hiện ra rồi mới tự mở hộp chứng từ, hộp còn co giãn) → giữ khung ẩn, chỉ hiện \"Đang tải…\";\n   khi trang báo \"sẵn sàng\" mới hiện mờ dần. Đóng thì trượt ra thay vì biến mất đột ngột. */\n.saohp-detail-frame { position: absolute; inset: 0; width: 100%; height: 100%; border: 0; background: #fff; opacity: 0; transition: opacity .18s ease; }\n.saohp-detail.ready .saohp-detail-frame { opacity: 1; }\n.saohp-detail.closing .saohp-detail-panel { animation: saohp-slide-out .18s ease-in both; }\n.saohp-detail.closing .saohp-detail-scrim { animation: saohp-fade-out .18s ease-in both; }\n.saohp-detail.closing .saohp-detail-handles { opacity: 0; transition: opacity .1s; }\n.saohp-detail.closing { pointer-events: none; }\n@keyframes saohp-slide-out { from { transform: translateX(0); } to { transform: translateX(100%); } }\n@keyframes saohp-fade-out { from { opacity: 1; } to { opacity: 0; } }\nhtml.saohp-embedded.saohp-closing body { visibility: hidden; }\n.saohp-detail-loading { position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; font: 600 14px \"Be Vietnam Pro\", \"Segoe UI\", Arial, sans-serif; color: #4b5b75; }\n.saohp-detail-handles { position: absolute; top: calc(var(--saohp-gap, 16px) + 14px); right: var(--saohp-w, 92vw); display: flex; flex-direction: column; gap: 6px; align-items: flex-end; animation: saohp-handles-in .26s cubic-bezier(.22,.8,.3,1) both; }\n@keyframes saohp-fade-in { from { opacity: 0; } to { opacity: 1; } }\n@media (prefers-reduced-motion: reduce) { .saohp-detail-scrim, .saohp-detail-panel, .saohp-detail-handles { animation: none; } }\n/* ROWVIEW: ô cột đầu của dòng bấm được để mở \"Xem\" (script: grid-first-column-click-opens-view.js) */\ntd.saohp-rowview, td.saohp-rowview input { cursor: pointer; }\ntd.saohp-rowview:hover, td.saohp-rowview:hover input { background-color: #e4eefc; text-decoration: underline; text-decoration-color: #9fb3d1; }\n/* Chế độ nhúng (trang chạy trong ngăn chi tiết): hộp chứng từ của trang phủ kín khung, bỏ nút/lớp mờ của chính nó (ngăn ngoài đã có) */\nhtml.saohp-embedded .UpdateDlgPanel.saohp-drawer { width: 100% !important; left: 0 !important; right: auto !important; top: 0 !important; height: 100vh !important; border-radius: 0 !important; box-shadow: none !important; animation: none !important; }\nhtml.saohp-embedded #saohp-handles, html.saohp-embedded .ModalBackground { display: none !important; }\n\n/* LOOKUPUI: popup danh mục (Danh mục khách hàng / vụ việc – công trình / tài khoản…) chữ quá nhỏ (Tahoma 11px) và nhạt.\n   Chỉ đổi giao diện, không đổi hành vi (bấm mã vẫn chọn, ô lọc, phân trang, Làm tươi như cũ). */\n.modal-lookup-container {\n  font-family: \"Be Vietnam Pro\", \"Segoe UI\", Arial, sans-serif !important; background: #fff !important;\n  border: 1px solid #c9d6ea; border-radius: 10px !important; overflow: hidden;\n  box-shadow: 0 24px 60px rgba(14,45,95,.45), 0 4px 12px rgba(14,45,95,.2) !important;\n}\n.modal-lookup-container .lookup-form-dataview, .modal-lookup-container .lookup-form-dataview td, .modal-lookup-container .lookup-form-dataview th {\n  font-family: \"Be Vietnam Pro\", \"Segoe UI\", Arial, sans-serif !important; font-size: 13px !important;\n}\n.modal-lookup-container .lookup-headerbar .HeaderText { padding: 4px 8px !important; background: linear-gradient(#f4f8ff, #e6eefb); border-bottom: 2px solid #1f5f9a; }\n.modal-lookup-container .title-lookup { font-size: 16px !important; font-weight: 700 !important; color: #0e2d5f !important; padding: 6px 4px; }\n.modal-lookup-container .btn-form { width: 32px !important; height: 32px !important; border-radius: 6px; cursor: pointer; }\n.modal-lookup-container .btn-form:hover { background: #fdecea; }\n.modal-lookup-container .btn-close { font-size: 16px !important; color: #4b5b75 !important; }\n.modal-lookup-container .header-filter-from th, .modal-lookup-container .header-filter-from td { background: #f4f8ff !important; padding: 8px 10px !important; border-bottom: 1px solid #d3dbe8; }\n.modal-lookup-container .header-filter-from, .modal-lookup-container .header-filter-from a { font-size: 13px !important; font-weight: 600 !important; color: #1f5f9a !important; }\n.modal-lookup-container .header-filter-from input[type=\"text\"], .modal-lookup-container .header-filter-from input:not([type]) {\n  height: 32px !important; width: 150px !important; font-size: 13px !important; padding: 0 8px; color: #1d2433;\n  border: 1px solid #b9c7dd; border-radius: 6px; background: #fff; outline: none;\n}\n.modal-lookup-container .header-filter-from input:focus { border-color: #0b5cad; box-shadow: 0 0 0 3px rgba(11,92,173,.2); }\n.modal-lookup-container tr.Row td, .modal-lookup-container tr.AlternatingRow td { height: 36px; padding: 4px 10px !important; color: #1d2433 !important; border-bottom: 1px solid #e6edf7; }\n.modal-lookup-container tr.Row td { background: #fff !important; }\n.modal-lookup-container tr.AlternatingRow td { background: #f4f8ff !important; }\n.modal-lookup-container tr.Row:hover td, .modal-lookup-container tr.AlternatingRow:hover td { background: #dcebff !important; }\n.modal-lookup-container a.row-select { color: #0b5cad !important; font-weight: 600; text-decoration: none; }\n.modal-lookup-container tr:hover a.row-select { text-decoration: underline; }\n.modal-lookup-container tr.FooterRow td, .modal-lookup-container td.Pager { font-size: 13px !important; color: #1d2433 !important; padding: 8px 10px !important; background: #f4f8ff !important; border-top: 1px solid #d3dbe8; }\n.modal-lookup-container .PaddedLink, .modal-lookup-container td.Pager a { color: #0b5cad !important; font-weight: 600; padding: 2px 4px; border-radius: 4px; }\n.modal-lookup-container td.Pager a:hover { background: #dcebff; }\n/* Bố cục: chữ to hơn làm hộp cao quá cửa sổ và bảng rộng quá khung → khống chế cỡ hộp, tiêu đề/ô lọc/chân trang dính, thân cuộn.\n   Chân trang (phân trang) cho xuống dòng vì chữ dài ~1100px; cột tên xuống dòng khi dài. Chỉ chạy được khi mở danh mục. */\n.modal-lookup-container { width: min(1080px, 96vw) !important; left: 50% !important; margin-left: calc(min(1080px, 96vw) / -2) !important; top: 16px !important; max-height: calc(100vh - 32px) !important; display: flex; flex-direction: column; }\n.modal-lookup-container .DataViewContainer { flex: 1 1 auto; min-height: 0; overflow-y: auto; overflow-x: hidden !important; width: auto !important; height: auto !important; }\n.modal-lookup-container .lookup-form-dataview, .modal-lookup-container .lookup-form-dataview > tbody > tr.lookup-headerbar > td > table { width: 100% !important; table-layout: auto !important; }\n/* Tiêu đề + hàng lọc dính: nền đặc, z-index cao hơn mọi nội dung hàng (biểu tượng Xem/Mới/Sửa/Xóa có thể có z-index riêng), hàng lọc dính\n   ngay dưới tiêu đề theo chiều cao đo thật (--saohp-lk-title do script đặt) nên không hở dòng dữ liệu lọt vào giữa. */\n.modal-lookup-container .lookup-headerbar .HeaderText { position: sticky; top: 0; z-index: 60; background: #eaf1fb !important; }\n.modal-lookup-container .header-filter-from th, .modal-lookup-container .header-filter-from td { position: sticky; top: calc(var(--saohp-lk-title, 46px) - 1px); z-index: 50; background: #f4f8ff !important; }\n.modal-lookup-container tr.FooterRow td { position: sticky; bottom: 0; z-index: 50; background: #f4f8ff !important; }\n.modal-lookup-container tr.Row, .modal-lookup-container tr.AlternatingRow, .modal-lookup-container tr.Row td, .modal-lookup-container tr.AlternatingRow td,\n.modal-lookup-container tr.Row td *, .modal-lookup-container tr.AlternatingRow td * { z-index: auto !important; }\n/* Tấm nền đặc phủ vùng \"tiêu đề + hàng lọc\" (kích thước do script đo): nằm trên dòng dữ liệu, dưới các ô dính → không còn khe hở nào để dòng cuộn qua lọt ra. */\n.modal-lookup-container::before { content: \"\"; position: absolute; z-index: 40; pointer-events: none; top: var(--saohp-lk-top, 0); left: var(--saohp-lk-left, 0); width: var(--saohp-lk-w, 0); height: var(--saohp-lk-hdr, 0); background: #f4f8ff; }\n.modal-lookup-container .header-filter-from th::before { content: \"\"; position: absolute; left: 0; right: 0; top: -8px; height: 8px; background: #f4f8ff; }\n/* Biểu tượng \"sse\" ở đầu tiêu đề: chừa chỗ cho nó (trước đây padding bị ghi đè nên chữ đè lên logo). */\n.modal-lookup-container .title-lookup { padding-left: 34px !important; background-position: 4px 50% !important; background-repeat: no-repeat !important; min-height: 28px; display: flex; align-items: center; }\n.modal-lookup-container tr.Row td, .modal-lookup-container tr.AlternatingRow td { height: 32px; padding: 3px 10px !important; }\n.modal-lookup-container tr.Row td:nth-child(2), .modal-lookup-container tr.AlternatingRow td:nth-child(2) { white-space: normal !important; word-break: break-word; max-width: 560px; }\n.modal-lookup-container tr.Row td:first-child, .modal-lookup-container tr.AlternatingRow td:first-child { width: 300px; white-space: nowrap; }\n.modal-lookup-container td.Pager, .modal-lookup-container td.Pager * { white-space: normal !important; font-size: 12px !important; }\n.modal-lookup-container td.Pager { line-height: 26px; }\n\n/* FIT-MENU: cột menu tự cuộn khi nhóm menu mở ra dài hơn cửa sổ (không làm cả trang cuộn). Khi menu thu gọn (folded) giữ\n   nguyên như gốc vì menu bay ra ở chế độ đó cần tràn ra ngoài cột. Menu cấp 3 bay ra dùng position:fixed để không bị cột\n   cắt và không làm dài vùng cuộn; vị trí do script đặt khi rê chuột (src/menu-column-own-scroll.js). */\nbody:not(.folded) .content-wrap .menu-wrap { overflow-y: auto; overflow-x: hidden; box-sizing: border-box; }\nbody:not(.folded) #cssmenu li li > ul { position: fixed !important; pointer-events: none; }\nbody:not(.folded) #cssmenu li li:hover > ul { pointer-events: auto; }\n\n/* FIT-GRID (cùng lý do): trang danh sách/báo cáo cho lưới cao \"100% - 180px\" theo giả định tiêu đề + thanh nút cao 180px;\n   thực tế ~230px (tiêu đề cột đậm, nhiều dòng, chữ lớn) nên thân trang bị tràn và có thanh trượt thứ hai. Script tính lại. */\n\n/* U: nhãn tên người dùng của v2 cuộn cùng trang (vị trí do script tính theo nút chấm vuông) */\n#saoux-user.saohp-user-chip { position: fixed !important; right: auto !important; }\n\n/* F17: nút đóng + dòng nhắc trên thẻ tài khoản */\n.saohp-card-close {\n  position: absolute; top: 4px; right: 4px; z-index: 2; width: 24px; height: 24px; padding: 0;\n  border: 0; border-radius: 4px; background: transparent; color: #4b5b75; font-size: 18px; line-height: 1; cursor: pointer;\n}\n.saohp-card-close:hover { background: #e4eefc; color: #1d2433; }\n.saohp-card-hint { padding: 6px 10px; font-size: 11px; color: #4b5b75; border-top: 1px solid #d3dbe8; }\n\n/* F26: tiêu đề cột viết tắt có gạch chấm = rê chuột để xem tên đầy đủ */\n.HeaderCellContainer.saohp-abbr { text-decoration: underline dotted #4b5b75; text-underline-offset: 3px; cursor: help; }\n\n/* Tiêu đề cột in đậm (chiều cao các ô tiêu đề do script cân lại nếu chữ đậm làm xuống dòng thêm) */\n.GridHeaderText { font-weight: 600 !important; }\n\n/* Nút mở menu lọc của cột (AjaxControlToolkit DropDown, hiện khi rê chuột vào tiêu đề):\n   mũi tên Font Awesome \\f061 bám đầu chữ → hình PHỄU \\f0b0 neo ở MÉP PHẢI ô tiêu đề; tiêu đề căn giữa.\n   Thư viện tự đặt left/top kiểu inline nên phải dùng !important; khung viền rê chuột của thư viện được ẩn.\n   KHÔNG thêm padding/đổi bề rộng ô: tiêu đề và thân lưới là 2 bảng riêng, đổi bề rộng là lệch cột (đã thử, bị lệch).\n   Thư viện không ẩn lại mũi tên sau khi rê chuột → phễu chỉ hiện khi rê chuột vào ô tiêu đề (tránh trùng phễu hàng \"Lọc…\"). */\n/* Cột bị KHÓA: SAO đặt style=\"position:absolute; left:-Npx\" để ô tiêu đề thoát khỏi ô <td> (td có overflow:hidden) và nằm ở lớp khóa phía trên.\n   Ép relative làm ô bị td cắt mất → tiêu đề cột khóa trống. Vì vậy chỉ ép relative cho ô KHÔNG bị SAO đặt absolute. */\n.HeaderCellContainer:not([style*=\"absolute\"]) { position: relative !important; }\n.HeaderCellContainer { text-align: center !important; }\n/* Ô khóa nằm lớp trên cùng, nền ĐỤC để cột đang cuộn ngang không lộ ra bên dưới (gốc SAO nền trắng, skin làm nền trong suốt). */\n.GridHeader .HeaderCellContainer[style*=\"absolute\"] { z-index: 30; background: #eaf1fb !important; }\n/* Ô DỮ LIỆU cột khóa (div absolute trong td): SAO để cao 18px trong hàng 22px → còn dải 4px hở, ô cột đang cuộn phía sau lộ ra thành vệt.\n   Cho cao đủ hàng (22px), nền đục, lớp trên cùng. Hàng đang chọn/rê chuột giữ màu của nó (chỉ ép nền khi div đang trắng/không màu). */\ntd.CellDefault > div.RowCellContainer[style*=\"absolute\"], td.IndexCellBody > div[style*=\"absolute\"] {\n  height: 22px !important; box-sizing: border-box; z-index: 20; background-clip: padding-box;\n}\n/* Ô lọc cột khóa: SAO đặt top:29px theo tiêu đề gốc cao ~27px; tiêu đề đã được đồng nhất 44px nên ô lọc phải tụt xuống 44px để thẳng hàng với ô lọc cột thường. */\n.GridHeader .FilterPanel[style*=\"absolute\"] { z-index: 30; background: #f4f8ff !important; top: 44px !important; height: 32px !important; }\n/* Tiêu đề bảng ĐỒNG NHẤT: thư viện tự đặt padding-top/bottom inline theo số dòng chữ → cột 1 dòng/2 dòng lệch nhau và đẩy ô \"Lọc…\" lệch xuống.\n   Ép mọi ô tiêu đề cùng chiều cao 44px, chữ căn giữa dọc+ngang, ô lọc luôn nằm cùng một hàng. Không đổi bề rộng cột. */\n.GridHeader td.HeaderCellDefault { vertical-align: top !important; }\n.GridHeader .HeaderCellContainer {\n  height: 44px !important; padding-top: 0 !important; padding-bottom: 0 !important; vertical-align: top !important;\n  /* CHỈ bỏ đệm trên/dưới. KHÔNG đụng đệm trái/phải (4px, nằm ngoài bề rộng inline) và KHÔNG đổi box-sizing (mặc định content-box):\n     bản 3.10.4 ép padding 0 + border-box làm tiêu đề hẹp hơn thân bảng 8px/cột → lệch khung. Đã đo: tiêu đề 109,309 = thân bảng 109,309. */\n  display: inline-flex !important; align-items: center; justify-content: center; line-height: 1.25 !important;\n}\n.HeaderCellContainer span:has(> .i-headerArrowImage) { position: static !important; }\n.HeaderCellContainer .ajax__dropdown_frame_line { display: none !important; }\n.HeaderCellContainer .i-headerArrowImage {\n  left: auto !important; right: 1px !important; top: 50% !important; transform: translateY(-50%);\n  width: 16px !important; height: 18px !important; line-height: 18px !important; text-align: center;\n  border-radius: 3px; color: #1f5f9a !important; cursor: pointer; opacity: 0; transition: opacity .12s;\n}\n.HeaderCellDefault:hover .i-headerArrowImage { opacity: 1; }\n.HeaderCellContainer .i-headerArrowImage::before { content: \"\\f0b0\" !important; font-size: 11px; }\n.HeaderCellContainer .i-headerArrowImage:hover { background: #e4eefc; }\n\n/* F21: ô lọc + hộp \"Cách lọc\" */\n.GridHeader input::placeholder { color: #6b7a90; font-size: 11px; }\n#saohp-filter-tip {\n  position: fixed; z-index: 99999; display: none; width: 280px; padding: 8px 10px;\n  background: #fff; border: 1px solid #d3dbe8; border-radius: 4px; box-shadow: 0 6px 18px rgba(14,45,95,.18);\n  font-size: 12px; line-height: 1.45; color: #1d2433;\n}\n#saohp-filter-tip b { display: block; color: #0e2d5f; margin-bottom: 2px; }\n\n/* BOQTREE: nút ▾/▸ thu gọn nhóm trong ô STT và thanh nút \"Gom nhóm\" phía trên bảng BOQ1 (script: boq-roman-code-tree-collapse.js) */\n.saohp-tg { position: absolute; left: 2px; top: 50%; transform: translateY(-50%); width: 15px; height: 15px; padding: 0; z-index: 3;\n  border: 1px solid #a9c1e3; border-radius: 4px; background: #edf3fc; color: #0b5cad; font: 700 10px/13px Arial, sans-serif; text-align: center; cursor: pointer; }\n.saohp-tg:hover { background: #dcebff; border-color: #0b5cad; }\n#saohp-tree-bar { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; padding: 4px 8px; background: #f4f8ff; border-bottom: 1px solid #d3dbe8;\n  font: 12.5px \"Be Vietnam Pro\", \"Segoe UI\", Arial, sans-serif; color: #0e2d5f; }\n#saohp-tree-bar button { height: 24px; padding: 0 10px; border: 1px solid #a9c1e3; border-radius: 6px; background: linear-gradient(#fff, #edf3fc);\n  color: #0e2d5f; font: 600 12px \"Be Vietnam Pro\", \"Segoe UI\", Arial, sans-serif; cursor: pointer; box-shadow: 0 1px 2px rgba(14,45,95,.16); }\n#saohp-tree-bar button:hover { background: linear-gradient(#f6faff, #d6e6fb); border-color: #0b5cad; }\n#saohp-tree-bar .saohp-tree-lvls { display: inline-flex; gap: 6px; }\n/* MARGIN: nút lọc \"Chỉ cấp độ 1\" — nổi bật vì đây là chế độ làm việc chính; đang bật thì nền xanh đậm */\n#saohp-tree-bar button.saohp-tree-lvl1 { border-color: #0b5cad; color: #0b5cad; font-weight: 700; }\n#saohp-tree-bar button.saohp-tree-lvl1.on { background: linear-gradient(#2a6fb3, #174f80); border-color: #0e3a60; color: #fff; }\n#saohp-tree-bar .saohp-tree-info { margin-left: auto; color: #4b5b75; }\n#saohp-tree-bar .saohp-tree-note { flex-basis: 100%; color: #b42318; font-weight: 600; }\n#saohp-tree-bar .saohp-tree-note:empty { display: none; }\n\n/* BOQMOVE: cụm nút + ▲ ▼ nổi ở góc phải ô STT khi rê chuột vào dòng; nháy nhẹ dòng vừa thêm/đổi chỗ (script: boq-row-add-child-and-reorder.js) */\n#saohp-rowtools { position: fixed; z-index: 2500; display: none; gap: 2px; padding: 1px; background: rgba(255,255,255,.96); border: 1px solid #1f4e8c; border-radius: 6px; box-shadow: 0 2px 6px rgba(15,35,70,.25); }\n#saohp-rowtools button { width: 18px; height: 18px; padding: 0; border: 0; border-radius: 4px; background: #eef4fc; color: #1f4e8c; font: 700 11px/18px Arial, sans-serif; cursor: pointer; }\n#saohp-rowtools button:hover { background: #1f4e8c; color: #fff; }\n#saohp-rowtools .saohp-rt-add { color: #0a7a3c; font-size: 14px; }\n@keyframes saohp-flash { from { background-color: #ffe9a8; } to { background-color: transparent; } }\ntr.saohp-flash > td, tr.saohp-flash > td input { animation: saohp-flash 1.6s ease-out; }\n#saohp-rt-toast { position: fixed; z-index: 2600; left: 50%; bottom: 28px; transform: translateX(-50%); max-width: 70vw; padding: 8px 14px; border-radius: 8px; background: #1b2f4e; color: #fff; font: 600 12.5px/1.4 Arial, sans-serif; box-shadow: 0 4px 14px rgba(0,0,0,.3); }\n.saohp-tree-collapsed tr[data-saohp-stripe=\"0\"] > td { background-color: #fff; }\n.saohp-tree-collapsed tr[data-saohp-stripe=\"1\"] > td { background-color: #f4f8ff; }\n\n/* GRIDBAR: bảng dữ liệu của MỌI tab luôn có thanh trượt dọc riêng nhìn thấy được (đồng bộ giữa các tab, không phụ thuộc có/không đủ dòng). */\n[id$=\"MainReport_divGrid\"].GridStyle { overflow-y: scroll !important; }\n\n/* HDR-BOLD: chữ tiêu đề MỌI bảng (danh sách, báo cáo, bảng chi tiết trong form) in đậm. Trước đây chỉ chữ có lớp .GridHeaderText\n   được đậm, còn bảng báo cáo (Tổng hợp nhập xuất tồn…) dùng <span> trơn nên vẫn mỏng. Ô lọc \"Lọc…\" bên dưới giữ nguyên. */\n.GridHeader .HeaderCellContainer, .GridHeader .HeaderCellContainer span:not(.i-headerArrowImage), .GridHeaderText { font-weight: 600 !important; }\n.GridHeader .HeaderCellContainer input, .GridHeader .HeaderCellContainer input::placeholder { font-weight: 400 !important; }\n\n/* TOOLBAR: các nút phía trên tiêu đề bảng (Tìm, In, Kết xuất, Tổng cộng, Khóa cột, Làm tươi…) nổi bật + bo góc.\n   Bật/tắt: html.saohp-tb (script bỏ lớp này khi saoHp.disable('TOOLBAR')). Nút \"Xóa\" vẫn đỏ. */\nhtml.saohp-tb .toolbar-list .item-toolbar {\n  /* Cân đối với hàng tab ngay trên (~28px, chữ 13px): nút cao 28px, chữ 12.5px, bo 6px, bóng nhẹ (bản 36px/13px/8px bị to hơn cả tab). */\n  height: 28px !important; padding: 0 10px !important; margin-right: 6px !important; vertical-align: middle;\n  border: 1px solid #a9c1e3 !important; border-radius: 6px !important;\n  background: linear-gradient(#ffffff, #edf3fc) !important; color: #0e2d5f !important;\n  font: 600 12.5px \"Be Vietnam Pro\", \"Segoe UI\", Arial, sans-serif !important;\n  box-shadow: 0 1px 2px rgba(14,45,95,.16) !important;\n  cursor: pointer; transition: background .15s, box-shadow .15s, transform .15s, border-color .15s;\n}\nhtml.saohp-tb .toolbar-list .item-toolbar i, html.saohp-tb .toolbar-list .item-toolbar svg { color: #0b5cad !important; }\nhtml.saohp-tb .toolbar-list .item-toolbar:hover {\n  background: linear-gradient(#f6faff, #d6e6fb) !important; border-color: #0b5cad !important; transform: translateY(-1px);\n  box-shadow: 0 1px 0 rgba(255,255,255,.9) inset, 0 5px 12px rgba(14,45,95,.30) !important;\n}\nhtml.saohp-tb .toolbar-list .item-toolbar:active { transform: translateY(0); box-shadow: 0 1px 2px rgba(14,45,95,.3) inset !important; }\nhtml.saohp-tb .toolbar-list .item-toolbar:focus-visible { outline: 2px solid #0b5cad; outline-offset: 2px; }\nhtml.saohp-tb .toolbar-list .item-toolbar[disabled], html.saohp-tb .toolbar-list .item-toolbar.Disabled { opacity: .5; box-shadow: none !important; transform: none; cursor: not-allowed; }\nhtml.saohp-tb .toolbar-list .item-toolbar.saohp-danger { color: #b42318 !important; border-color: #e4a29b !important; background: linear-gradient(#fff, #fdecea) !important; }\nhtml.saohp-tb .toolbar-list .item-toolbar.saohp-danger i, html.saohp-tb .toolbar-list .item-toolbar.saohp-danger svg { color: #b42318 !important; }\n@media (prefers-reduced-motion: reduce) { html.saohp-tb .toolbar-list .item-toolbar { transition: none; } html.saohp-tb .toolbar-list .item-toolbar:hover { transform: none; } }\n\n/* TOOLBAR (tiếp): nút Ở CHÂN MỌI POPUP (Mới, Sửa, Xóa, Bản sao, Đóng, Lưu, Hủy, Nhận…: button.btn-item trong .btn-from-list)\n   cùng kiểu với nút thanh công cụ: cao 28px, bo 6px, viền xanh, chữ 12.5px đậm vừa. Nút chính (Lưu/Nhận, có biểu tượng .btn-ok) giữ nền xanh đậm\n   để vẫn là nút nổi nhất; nút Xóa (.btn-delete) đỏ. Nút nhỏ chỉ có biểu tượng của bảng chi tiết (↑ ↓ ✕…) giữ cỡ, chỉ đồng bộ viền/góc/màu. */\nhtml.saohp-tb .btn-from-list .btn-item {\n  height: 28px !important; padding: 0 12px !important; margin-right: 6px !important; vertical-align: middle;\n  border: 1px solid #a9c1e3 !important; border-radius: 6px !important;\n  background: linear-gradient(#ffffff, #edf3fc) !important; color: #0e2d5f !important;\n  font: 600 12.5px \"Be Vietnam Pro\", \"Segoe UI\", Arial, sans-serif !important;\n  box-shadow: 0 1px 2px rgba(14,45,95,.16) !important; cursor: pointer;\n  transition: background .15s, box-shadow .15s, transform .15s, border-color .15s;\n}\nhtml.saohp-tb .btn-from-list .btn-item i { color: #0b5cad !important; }\n/* KHÔNG \"nhấc lên\" khi rê chuột và viền focus nằm TRONG nút: chân popup có overflow ẩn nên nút nhấc lên 1px hoặc viền ngoài bị cắt\n   mất mép trên (đã gặp ở hộp \"Xem phiếu kế toán\"). Đổi màu nền + viền + bóng nhẹ thôi. */\nhtml.saohp-tb .btn-from-list .btn-item:hover {\n  background: linear-gradient(#f6faff, #d6e6fb) !important; border-color: #0b5cad !important;\n  box-shadow: 0 1px 3px rgba(14,45,95,.28) !important; transform: none !important;\n}\nhtml.saohp-tb .btn-from-list .btn-item:active { transform: none !important; box-shadow: 0 1px 2px rgba(14,45,95,.3) inset !important; }\nhtml.saohp-tb .btn-from-list .btn-item:focus-visible { outline: 2px solid #0b5cad; outline-offset: -3px; }\nhtml.saohp-tb .btn-from-list .btn-item:focus { outline-offset: -3px; }\nhtml.saohp-tb .btn-from-list .btn-item[disabled], html.saohp-tb .btn-from-list .btn-item.Disabled { opacity: .5; box-shadow: none !important; transform: none; cursor: not-allowed; }\n/* nút chính */\nhtml.saohp-tb .btn-from-list .btn-item:has(.btn-ok) {\n  background: linear-gradient(#2f7bc2, #1f5f9a) !important; border-color: #17507f !important; color: #fff !important;\n  box-shadow: 0 1px 3px rgba(14,45,95,.35) !important;\n}\nhtml.saohp-tb .btn-from-list .btn-item:has(.btn-ok) i { color: #fff !important; }\nhtml.saohp-tb .btn-from-list .btn-item:has(.btn-ok):hover { background: linear-gradient(#2a6fb3, #174f80) !important; border-color: #0e3a60 !important; }\n/* nút Xóa */\nhtml.saohp-tb .btn-from-list .btn-item:has(.btn-delete) { color: #b42318 !important; border-color: #e4a29b !important; background: linear-gradient(#fff, #fdecea) !important; }\nhtml.saohp-tb .btn-from-list .btn-item:has(.btn-delete) i { color: #b42318 !important; }\n/* nút biểu tượng nhỏ của bảng chi tiết trong form */\nhtml.saohp-tb .toolbar-detail-list .item-toolbar {\n  border: 1px solid #a9c1e3 !important; border-radius: 6px !important; background: linear-gradient(#ffffff, #edf3fc) !important;\n  box-shadow: 0 1px 2px rgba(14,45,95,.16) !important;\n}\nhtml.saohp-tb .toolbar-detail-list .item-toolbar:hover { background: linear-gradient(#f6faff, #d6e6fb) !important; border-color: #0b5cad !important; }\n@media (prefers-reduced-motion: reduce) { html.saohp-tb .btn-from-list .btn-item { transition: none; } html.saohp-tb .btn-from-list .btn-item:hover { transform: none; } }\n\n/* TABS: hàng tab chức năng (EasyUI #main-tab-container) là chỗ để biết \"đang làm việc ở đâu\" nên phải nổi nhất trang.\n   Dải tab nền xanh đậm; tab ĐANG CHỌN trắng, chữ đậm xanh đậm 13.5px, vạch CAM dày phía trên, nối liền vào vùng làm việc bên dưới;\n   tab khác mờ (nền trắng trong, chữ sáng), rê chuột sáng lên. Chiều cao hàng tab giữ nguyên (27px) để không lệch bố cục.\n   Tắt: saoHp.disable('TABS') + F5. */\nhtml.saohp-tabs #main-tab-container > .tabs-header { background: linear-gradient(#17407a, #0e2d5f) !important; border: 0 !important; }\nhtml.saohp-tabs #main-tab-container > .tabs-header .tabs-wrap, html.saohp-tabs #main-tab-container > .tabs-header ul.tabs { background: transparent !important; border: 0 !important; }\nhtml.saohp-tabs #main-tab-container ul.tabs > li > a.tabs-inner {\n  background: rgba(255,255,255,.12) !important; color: #d6e4f7 !important; border: 1px solid rgba(255,255,255,.20) !important; border-bottom: 0 !important;\n  border-radius: 6px 6px 0 0 !important; font-size: 13px !important; text-shadow: none !important; transition: background .15s, color .15s;\n}\nhtml.saohp-tabs #main-tab-container ul.tabs > li:hover > a.tabs-inner { background: rgba(255,255,255,.26) !important; color: #fff !important; }\nhtml.saohp-tabs #main-tab-container ul.tabs > li.tabs-selected > a.tabs-inner {\n  background: #fff !important; color: #0e2d5f !important; font-weight: 700 !important; font-size: 13.5px !important;\n  border: 0 !important; border-top: 3px solid #f2a33a !important; border-radius: 6px 6px 0 0 !important;\n  box-shadow: 0 -2px 8px rgba(0,0,0,.28) !important;\n}\nhtml.saohp-tabs #main-tab-container ul.tabs > li > a.tabs-inner .tabs-title { color: inherit !important; font-weight: inherit !important; }\nhtml.saohp-tabs #main-tab-container ul.tabs > li > a.tabs-inner .tabs-close { opacity: .8; }\nhtml.saohp-tabs #main-tab-container ul.tabs > li:not(.tabs-selected) > a.tabs-inner .tabs-close { filter: brightness(0) invert(1); opacity: .65; }\nhtml.saohp-tabs #main-tab-container ul.tabs > li > a.tabs-inner .tabs-close:hover { opacity: 1; filter: none; background-color: #fdecea !important; border-radius: 3px; }\n@media (prefers-reduced-motion: reduce) { html.saohp-tabs #main-tab-container ul.tabs > li > a.tabs-inner { transition: none; } }\n\n/* ROUND (mặc định BẬT từ khi anh duyệt kiểu nút): bo góc 6px cho MỌI nút còn lại của trang (đồng bộ với nút thanh công cụ/popup).\n   Tắt: saoHp.round(false) rồi F5. */\nhtml.saohp-round .item-toolbar, html.saohp-round .btn-item, html.saohp-round .Dialog button, html.saohp-round .btn-filter,\nhtml.saohp-round .toolbar-detail-list .item-toolbar, html.saohp-round .btn-from-list .btn-item { border-radius: 6px !important; }\n\n/* COMPLETE: danh sách gợi ý hiện khi GÕ TRỰC TIẾP vào ô tra cứu (ul.CompletionListElement > bảng các dòng .CompletionLisItem,\n   dòng đang chọn .CompletionHighlighted, chữ khớp là <span>, cuối là dòng \"PgDown: Trang sau\"). Chữ to hơn, dòng cao hơn,\n   dòng đang chọn xanh rõ có vạch trái, chữ khớp đậm + nền vàng nhạt, dòng hướng dẫn dính đáy. Tắt: saoHp.disable('COMPLETE'). */\nhtml.saohp-ac ul.CompletionListElement {\n  min-width: 460px; max-height: 380px; overflow-x: hidden !important; overflow-y: auto !important;\n  background: #fff; border: 1px solid #8fb0dc; border-radius: 8px; box-shadow: 0 12px 30px rgba(14,45,95,.30), 0 2px 6px rgba(14,45,95,.16);\n  font: 13px/1.35 \"Be Vietnam Pro\", \"Segoe UI\", Arial, sans-serif;\n}\n/* Danh sách gợi ý RỖNG (chưa gõ gì) vẫn chiếm 2px viền, nằm ngay đáy form (absolute) → trang cao hơn khung 2px → hiện THANH TRƯỢT NGOÀI thừa\n   (và làm ngăn chứng từ/chi tiết rộng 100vw bị tràn mép khi có thanh trượt). Rỗng thì ẩn hẳn; có dòng gợi ý thì hiện như cũ. */\nhtml.saohp-ac ul.CompletionListElement:not(:has(table)) { display: none !important; }\nhtml.saohp-ac ul.CompletionListElement table { width: 100% !important; border-collapse: collapse; font: inherit !important; }\nhtml.saohp-ac ul.CompletionListElement tr.CompletionLisItem td, html.saohp-ac ul.CompletionListElement tr.CompletionHighlighted td {\n  padding: 7px 12px !important; font-size: 13px !important; color: #1d2433; vertical-align: middle; border-bottom: 1px solid #eaf0f8;\n}\nhtml.saohp-ac ul.CompletionListElement tr td:first-child { width: 36%; white-space: nowrap; font-weight: 600; color: #0e2d5f; }\nhtml.saohp-ac ul.CompletionListElement tr.CompletionLisItem:nth-child(even) td { background: #f7faff; }\nhtml.saohp-ac ul.CompletionListElement tr.CompletionLisItem:hover td { background: #e4eefc; cursor: pointer; }\nhtml.saohp-ac ul.CompletionListElement tr.CompletionHighlighted td { background: #cfe3ff !important; }\nhtml.saohp-ac ul.CompletionListElement tr.CompletionHighlighted td:first-child { box-shadow: inset 4px 0 0 #0b5cad; }\nhtml.saohp-ac ul.CompletionListElement td span { color: #0b5cad !important; font-weight: 700 !important; background: #fff4cf; border-radius: 2px; }\nhtml.saohp-ac ul.CompletionListElement > table:last-child {\n  position: sticky; bottom: 0; background: #f4f8ff; border-top: 1px solid #d3dbe8; font-size: 12px !important; color: #4b5b75; z-index: 2;\n}\nhtml.saohp-ac ul.CompletionListElement > table:last-child td { padding: 6px 12px !important; font-size: 12px !important; color: #4b5b75 !important; }\n\n/* F20: nút Xóa trên thanh công cụ danh sách: đỏ, tách khỏi nhóm nút thường */\n.toolbar-list .item-toolbar.saohp-danger { color: #b42318 !important; margin-left: 14px !important; position: relative; }\n.toolbar-list .item-toolbar.saohp-danger::before {\n  content: \"\"; position: absolute; left: -8px; top: 4px; bottom: 4px; border-left: 1px solid #d3dbe8;\n}\n.toolbar-list .item-toolbar.saohp-danger i, .toolbar-list .item-toolbar.saohp-danger span { color: #b42318 !important; }\n\n/* LOOKUP: ô tra cứu (Mã khách, Tài khoản, Mã giao dịch…) và ô ngày: ô nhập chỉ rộng ~77px còn biểu tượng kính lúp/lịch nằm\n   ngay sau chữ, giữa gạch chân ~156px → trông như nằm giữa ô. Cho ô nhập giãn hết ô, biểu tượng về mép phải. Chỉ đổi cách xếp\n   (flex), không đổi hành vi: bấm biểu tượng vẫn mở danh sách như cũ. */\n.FormContainerInput:has(> input + a.CellDivContainer) { display: flex !important; align-items: center; }\n.FormContainerInput:has(> input + a.CellDivContainer) > input { flex: 1 1 auto !important; width: auto !important; min-width: 0; }\n.FormContainerInput:has(> input + a.CellDivContainer) > a.CellDivContainer { flex: 0 0 auto; margin: 0 4px 0 2px; }\n\n/* F07 (ô bắt buộc): bỏ vạch cam 3px ở mép trái (bản v2) và dấu \"´\" góc trái (ảnh nền của SAO) vì đè lên ký tự đầu\n   của dữ liệu; thay bằng gạch chân cam 2px (đứng vào ô thì gạch chân xanh). */\n.Required { background-image: none !important; }\n.FormContainer.Required, .CellInput.Required { box-shadow: inset 0 -2px 0 #e29a3b !important; }\n.FormContainer.Required:focus-within, .CellInput.Required:focus { box-shadow: inset 0 -2px 0 #0b5cad !important; }\n\n/* FIT: nhãn ô bị cắt chữ (ô nhãn rộng cố định, chữ 1 dòng): cho chữ 11px và được xuống dòng, căn giữa theo chiều dọc.\n   Không đổi bề rộng ô nên bố cục form giữ nguyên. Script chỉ gắn lớp này cho nhãn thật sự bị cắt. */\n.FormContainer.saohp-fit {\n  white-space: normal !important; font-size: 11px !important; line-height: 1.1 !important;\n  height: auto !important; min-height: 18px; overflow: visible !important; display: flex !important; align-items: center;\n}\n\n/* F07: ô khóa/tự điền có giá trị: biểu tượng ổ khóa bên phải, con trỏ cấm */\n.saohp-locked {\n  background-image: url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%234b5b75' stroke-width='2.4' stroke-linecap='round'%3E%3Crect x='4' y='11' width='16' height='10' rx='2'/%3E%3Cpath d='M8 11V7a4 4 0 0 1 8 0v4'/%3E%3C/svg%3E\") !important;\n  background-repeat: no-repeat !important; background-position: right 4px center !important;\n  cursor: not-allowed;\n}\n\n/* F08: nhãn \"Đã sửa N chỗ, chưa lưu\" trên tiêu đề hộp thoại */\n.saohp-dirty {\n  display: inline-block; margin-left: 10px; padding: 1px 8px; border-radius: 10px; vertical-align: middle;\n  background: #fff5ec; border: 1px solid #f0c9a6; color: #8a3b00; font-size: 11px; font-weight: 600;\n}\n.saohp-scrim { position: fixed; inset: 0; z-index: 199998; background: rgba(14,45,95,.35); }\n.saohp-dialog {\n  position: fixed; z-index: 199999; left: 50%; top: 22%; transform: translateX(-50%); width: 400px; max-width: calc(100vw - 32px);\n  padding: 16px 18px 14px; background: #fff; border-radius: 6px; box-shadow: 0 16px 40px rgba(14,45,95,.35); color: #1d2433;\n}\n.saohp-dialog h2 { margin: 0 0 6px; font-size: 15px; font-weight: 700; color: #0e2d5f; }\n.saohp-dialog p { margin: 0 0 6px; font-size: 13px; }\n.saohp-dialog ul { margin: 0 0 12px; padding-left: 18px; font-size: 12px; line-height: 1.6; }\n.saohp-dialog-btns { display: flex; justify-content: flex-end; gap: 8px; }\n\n/* F09: nút kỳ nhanh + ghi chú đã điền lại */\n.saohp-chips { display: flex; flex-wrap: wrap; gap: 4px; margin: 4px 0 6px; }\n.saohp-chip {\n  font: 500 12px/1 \"Be Vietnam Pro\", \"Segoe UI\", Arial, sans-serif; height: 24px; padding: 0 8px;\n  border: 1px solid #d3dbe8; border-radius: 13px; background: #fff; color: #1f5f9a; cursor: pointer;\n}\n.saohp-chip:hover { background: #e4eefc; }\n.saohp-chip[aria-pressed=\"true\"] { background: #1f5f9a; border-color: #1f5f9a; color: #fff; }\n.saohp-note { margin: 6px 0 0; padding: 6px 10px; border-radius: 4px; background: #f4f8ff; border: 1px solid #d3dbe8; font-size: 12px; color: #1d2433; }\n.saohp-link { border: 0; background: none; padding: 0; color: #0b5cad; text-decoration: underline; font: inherit; cursor: pointer; }\n\n/* F10: ô tìm mẫu in */\n.saohp-print-search { list-style: none; padding: 6px 8px; border-bottom: 1px solid #d3dbe8; background: #f4f8ff; }\n.saohp-print-search input {\n  width: 100%; height: 28px; padding: 0 8px; border: 1px solid #d3dbe8; border-radius: 4px;\n  font: 12px \"Be Vietnam Pro\", \"Segoe UI\", Arial, sans-serif; color: #1d2433; background: #fff;\n}\n.saohp-print-empty { padding: 6px 2px 0; font-size: 12px; color: #4b5b75; }\n\n/* F02: trang lỗi dễ đọc */\n#saohp-error { max-width: 560px; margin: 64px auto; padding: 24px 28px; background: #fff; border: 1px solid #d3dbe8; border-radius: 6px;\n  box-shadow: 0 8px 24px rgba(14,45,95,.12); color: #1d2433; font-size: 13px; line-height: 1.55; }\n#saohp-error h1 { margin: 0 0 8px; font-size: 18px; color: #0e2d5f; border: 0; }\n#saohp-error code { padding: 1px 6px; border-radius: 3px; background: #eef3fb; font: 600 12px Consolas, monospace; color: #0e2d5f; }\n.saohp-error-tip { padding: 8px 10px; border-radius: 4px; background: #fff5ec; border: 1px solid #f0c9a6; font-size: 12px; }\n.saohp-error-btns { display: flex; gap: 8px; margin: 14px 0; }\n.saohp-error-raw { margin-top: 10px; font-size: 12px; color: #4b5b75; }\n.saohp-error-raw summary { cursor: pointer; color: #0b5cad; }\n.saohp-error-raw > div { max-height: 320px; overflow: auto; margin-top: 8px; padding: 8px; border: 1px solid #d3dbe8; border-radius: 4px; }\n\n/* COLSORT: menu sắp xếp A→Z / Z→A khi bấm chữ tiêu đề cột (script: grid-column-sort-menu.js) */\n.GridHeaderText[data-saohp-sortable] { cursor: pointer; }\n.GridHeaderText[data-saohp-sortable]:hover { color: #0b5cad; text-decoration: underline; }\n.GridHeaderText[data-saohp-sort=\"asc\"]::after { content: \" ▲\"; font-size: 9px; color: #0b5cad; }\n.GridHeaderText[data-saohp-sort=\"desc\"]::after { content: \" ▼\"; font-size: 9px; color: #0b5cad; }\n#saohp-sort-menu { position: fixed; z-index: 99999; display: none; min-width: 170px; padding: 4px; background: #fff; border: 1px solid #d3dbe8;\n  border-radius: 6px; box-shadow: 0 6px 18px rgba(14,45,95,.18); font-family: \"Be Vietnam Pro\", \"Segoe UI\", Arial, sans-serif; box-sizing: border-box; }\n#saohp-sort-menu button { display: flex; align-items: center; gap: 8px; width: 100%; height: 30px; padding: 0 10px; border: 0; border-radius: 4px;\n  background: transparent; font: 13px \"Be Vietnam Pro\", \"Segoe UI\", Arial, sans-serif; color: #1d2433; text-align: left; cursor: pointer; }\n#saohp-sort-menu button:hover, #saohp-sort-menu button:focus-visible { background: #edf3fc; color: #0b5cad; outline: none; }\n#saohp-sort-menu button i { font-style: normal; width: 14px; font-size: 10px; color: #0b5cad; text-align: center; }\n#saohp-sort-menu .saohp-sort-note { margin: 4px 6px 2px; padding-top: 5px; border-top: 1px solid #e3e8f2; font-size: 11.5px; line-height: 1.4; color: #5b6475; }\n/* ===== LOGIN: trang đăng nhập (/Main/Login.aspx) — chỉ áp khi có .LoginContainer ===================================\n   Gốc: ảnh nền tối họa tiết nhị phân, chữ trắng nhỏ, ô nhập 20px, nút xám. Đổi thành thẻ trắng giữa nền xanh navy cùng bảng màu SAO.\n   KHÔNG đổi cấu trúc/ID/sự kiện của form (SAO tự dựng bằng LoginExtender); chỉ kiểu dáng. Không đụng giá trị người dùng nhập. */\nhtml:has(.LoginContainer), body:has(.LoginContainer) {\n  min-height: 100vh; background: linear-gradient(135deg, #0e2d5f 0%, #1f5f9a 100%) fixed !important; font-family: \"Be Vietnam Pro\", \"Segoe UI\", Arial, sans-serif;\n}\nbody:has(.LoginContainer) form, body:has(.LoginContainer) #LoginPanel { background: none !important; }\n.LoginContainer { background: none !important; position: relative; padding-top: 9vh; display: flex; flex-direction: column; align-items: center; }\n.LoginContainer::before {\n  content: \"SSE Cloud ERP\"; display: block; text-align: center; color: #fff; font-size: 26px; font-weight: 700; letter-spacing: .5px; margin-bottom: 4px;\n}\n.LoginContainer::after {\n  content: \"Đăng nhập để tiếp tục\"; display: block; text-align: center; color: #cfe0f5; font-size: 13px; margin: 0 0 18px; order: 1;\n}\ntable.Login {\n  order: 2; width: 440px !important; max-width: calc(100vw - 32px); margin: 0 auto; background: #fff !important; border-radius: 12px; box-shadow: 0 18px 48px rgba(6, 22, 52, .45);\n  padding: 22px 28px 20px; display: block; height: auto !important;\n}\ntable.Login > tbody, table.Login > tbody > tr, table.Login > tbody > tr > td { display: block; width: auto !important; height: auto !important; background: none !important; }\ntable.Login .HeaderRow, table.Login > tbody > tr[style*=\"75px\"], table.Login > tbody > tr[style*=\"lightseagreen\"], #LoginExtender_Load { display: none !important; }\ntable.Login > tbody > tr[style] { height: auto !important; }\ntable.Login .Form, table.Login .Form table, table.Login .Form tbody, table.Login .Form tr, table.Login .Form td { display: block; width: auto !important; height: auto !important; }\ntable.Login .Form table.LoginSelector tbody { display: block; }\ntable.LoginSelector tr { display: flex !important; align-items: center; justify-content: space-between; gap: 10px; }\ntable.LoginSelector td { display: block !important; }\n/* dòng khẩu hiệu + chọn ngôn ngữ */\ntable.LoginSelector { width: 100% !important; margin: 0 0 14px; }\ntable.LoginSelector td.Label { color: #4b5b75 !important; font-size: 11px !important; font-weight: 600; letter-spacing: .4px; padding: 0 !important; background: none !important; }\ntable.LoginSelector td.Selector { width: 52px; }\n#LoginExtender_Language { background: #eaf1fb !important; border: 1px solid #c3d3ea !important; border-radius: 6px; color: #0e2d5f !important; font-weight: 600; height: 26px !important; }\n/* hàng nhãn + ô nhập: nhãn trên, ô nhập dưới, rộng đủ thẻ */\ntable.Login table[cellspacing=\"3px\"], table.Login table[cellspacing=\"3px\"] tbody { display: block; width: 100% !important; }\ntable.Login table[cellspacing=\"3px\"] tr { display: block; margin: 0 0 12px; }\ntable.Login table[cellspacing=\"3px\"] td { display: block; width: auto !important; padding: 0 !important; }\ntable.Login table[cellspacing=\"3px\"] td:empty { display: none; }\ntd.Input { width: auto !important; }\ntd.Input div { color: #1d2433 !important; font-size: 12px !important; font-weight: 600 !important; margin: 0 0 4px; }\ntable.Login input.UserName, table.Login input.Password, table.Login select.Entity {\n  box-sizing: border-box; width: 100% !important; height: 38px !important; padding: 0 12px; border: 1px solid #b9c6dc !important; border-radius: 8px !important;\n  background: #fff !important; color: #1d2433 !important; font: 14px \"Be Vietnam Pro\", \"Segoe UI\", Arial, sans-serif !important; outline: 0; box-shadow: none !important;\n}\ntable.Login select.Entity { padding-right: 8px; }\ntable.Login input:focus, table.Login select:focus { border-color: #1f5f9a !important; box-shadow: 0 0 0 3px rgba(31, 95, 154, .22) !important; }\ntable.Login input::placeholder { color: #8a97ad; }\n/* thông báo lỗi \"Tên hoặc mật khẩu không đúng\" */\n#LoginExtender_Attention, .LoginContainer .Attention:not([style*=\"hidden\"]) { color: #b3261e !important; font-size: 12px !important; font-weight: 600; }\ntable.Login td:has(> #LoginExtender_Attention) { padding: 6px 0 !important; }\n#LoginExtender_Attention:empty { display: none; }\n/* hai nút Nhận / Hủy */\ntable.Login table:has(> tbody > tr > td > .Button) { width: 100% !important; }\ntable.Login table:has(> tbody > tr > td > .Button) tr { display: flex; gap: 10px; align-items: center; flex-wrap: wrap; margin: 0; }\ntable.Login table:has(> tbody > tr > td > .Button) td { display: block; }\ntable.Login table:has(> tbody > tr > td > .Button) td:has(#LoginExtender_Attention) { flex: 1 1 100%; }\ntable.Login table:has(> tbody > tr > td > .Button) td:has(> .Button) { display: flex; gap: 10px; flex: 1 1 100%; width: 100% !important; }\ntable.Login button.Button {\n  flex: 1; height: 38px; border-radius: 8px !important; font: 600 14px \"Be Vietnam Pro\", \"Segoe UI\", Arial, sans-serif !important; cursor: pointer;\n  border: 1px solid #c3d3ea !important; background: #fff !important; color: #0e2d5f !important; box-shadow: none !important; background-image: none !important;\n}\ntable.Login button.Button:hover { background: #edf3fc !important; }\ntable.Login button#LoginExtender_Ok { background: #0e2d5f !important; border-color: #0e2d5f !important; color: #fff !important; }\ntable.Login button#LoginExtender_Ok:hover { background: #1f5f9a !important; border-color: #1f5f9a !important; }\n#LoginExtender_ForgotPassword { color: #1f5f9a !important; font-size: 12px !important; text-align: center; margin-top: 12px; cursor: pointer; }\n#LoginExtender_ForgotPassword:hover { text-decoration: underline; }\n/* LOGIN: \"Đã đăng nhập. Hủy phiên làm việc trước\" — SAO chèn <span style=\"color:#fff\" onclick=\"_login(true)\">: chữ TRẮNG vốn dành cho nền tối → vô hình trên thẻ trắng.\n   Là thao tác QUAN TRỌNG (hủy phiên cũ để vào phiên này) nên làm thành nút phụ rõ ràng, ngay dưới dòng cảnh báo. Không đổi sự kiện bấm. */\n#LoginExtender_Attention span[onclick] {\n  display: inline-block; margin: 6px 0 2px; padding: 5px 12px; color: #0e2d5f !important; background: #edf3fc; border: 1px solid #1f5f9a; border-radius: 6px;\n  font-size: 12px; font-weight: 600; cursor: pointer; text-decoration: none;\n}\n#LoginExtender_Attention span[onclick]:hover { background: #1f5f9a; color: #fff !important; }\n#LoginExtender_Attention { line-height: 1.5; }\n/* LOGIN: ô chọn ngôn ngữ (E/V) + danh sách Tiếng Việt / Tiếng Anh — bản gốc là ô nhỏ viền vàng và hộp xám 8pt. */\ntable.LoginSelector td.Selector { width: auto; padding: 0 !important; }\n#LoginExtender_Language_dropWrapper { display: inline-block; }\n#LoginExtender_Language.Name {\n  position: relative; display: block; min-width: 54px; height: 32px !important; box-sizing: border-box; padding: 0 !important; background: #fff !important;\n  border: 1px solid #b9c6dc !important; border-radius: 8px; color: #0e2d5f !important; font: 700 13px \"Be Vietnam Pro\", \"Segoe UI\", Arial, sans-serif !important;\n  cursor: pointer; outline: 0; box-shadow: none !important;\n}\n#LoginExtender_Language.Name:hover, #LoginExtender_Language.Name:focus-within { background: #edf3fc !important; border-color: #1f5f9a !important; }\n#LoginExtender_Language.Name table, #LoginExtender_Language.Name tbody, #LoginExtender_Language.Name tr { display: flex; height: 100%; width: 100%; align-items: center; }\n#LoginExtender_Language.Name td { background: none !important; color: #0e2d5f !important; padding: 0 !important; }\n#LoginExtender_Language.Name td:first-child { flex: 1; padding: 0 4px 0 12px !important; text-align: left; }\n#LoginExtender_Language.Name td.ajax__dropdown_arrow_image { flex: 0 0 22px; width: 22px; height: 100%; background: none !important; position: relative; font-size: 0; }\n#LoginExtender_Language.Name td.ajax__dropdown_arrow_image::after {\n  content: \"\"; position: absolute; left: 4px; top: 50%; width: 6px; height: 6px; margin-top: -5px; border-right: 2px solid #4b5b75; border-bottom: 2px solid #4b5b75; transform: rotate(45deg);\n}\n.LoginExtenderContextPanel {\n  min-width: 150px; margin-top: 6px; padding: 4px; background: #fff !important; border: 1px solid #d3dbe8 !important; border-radius: 10px; box-shadow: 0 10px 28px rgba(14, 45, 95, .22) !important;\n}\n.LoginExtenderContextPanel a.LoginExtenderContextItem {\n  display: flex !important; align-items: center; gap: 8px; height: 34px; padding: 0 12px 0 28px !important; border-radius: 6px; position: relative;\n  color: #1d2433 !important; font: 500 13px \"Be Vietnam Pro\", \"Segoe UI\", Arial, sans-serif !important; text-decoration: none !important; background-image: none !important;\n}\n.LoginExtenderContextPanel a.LoginExtenderContextItem:hover { background: #edf3fc !important; color: #0e2d5f !important; }\n.LoginExtenderContextPanel a.LoginExtenderChecked { font-weight: 700 !important; color: #0e2d5f !important; }\n.LoginExtenderContextPanel a.LoginExtenderChecked::before { content: \"\\2713\"; position: absolute; left: 10px; color: #1f5f9a; font-weight: 700; }#LoginExtender_Language_dropWrapper + span { display: none !important; }\n#LoginExtender_Title { display: block; line-height: 30px; }\n#LoginExtender_Language.Name td, #LoginExtender_Language.Name td.Highlight { border: 0 !important; outline: 0 !important; box-shadow: none !important; background-image: none !important; }\n#LoginExtender_Language.Name { overflow: hidden; }\n/* LOGIN: hàng thông báo + nút (SAO đặt style height:45px cố định) — thông báo dài/có nút \"Hủy phiên\" tràn đè lên Nhận/Hủy. Cho cao theo nội dung. */\ntable.Login table:has(> tbody > tr > td > .Button), table.Login table:has(> tbody > tr > td > .Button) > tbody, table.Login table:has(> tbody > tr > td > .Button) tr,\ntable.Login table:has(> tbody > tr > td > .Button) td { height: auto !important; min-height: 0 !important; }\ntable.Login tr:has(> td > table > tbody > tr > td > .Button) { height: auto !important; }\n#LoginExtender_Attention:not(:empty) { display: flex; flex-wrap: wrap; align-items: center; gap: 4px 8px; margin: 2px 0 8px; }\n#LoginExtender_Attention img { flex: 0 0 auto; }\n/* LOGIN: khối thông báo thật của SAO là <div class=\"Attention\"> lồng trong #LoginExtender_Attention (biểu tượng ⚠ là ảnh nền của lớp đó, chữ đặt lệch).\n   Ép tĩnh (không absolute), biểu tượng cùng hàng với chữ, chừa khoảng trống dưới để không dính/đè hai nút Nhận/Hủy. */\n#LoginExtender_Attention { display: block !important; margin: 0 0 14px !important; min-height: 0; }\n#LoginExtender_Attention .Attention {\n  position: static !important; visibility: visible !important; display: flex !important; flex-wrap: wrap; align-items: center; gap: 6px 8px;\n  min-height: 26px; height: auto !important; margin: 0 !important; padding: 2px 0 2px 26px !important; background-position: 0 50% !important; background-repeat: no-repeat !important;\n  color: #b3261e; font-size: 12px; font-weight: 600; line-height: 1.5;\n}\n/* LOGIN: ô <td class=\"Selector\"> bọc nút ngôn ngữ có viền 1px xám nhạt + nền trắng của giao diện gốc → lộ khung mờ vuông quanh nút bo góc. */\ntable.LoginSelector td, table.LoginSelector td.Selector { border: 0 !important; background: transparent !important; box-shadow: none !important; }\n/* FOOTW: che đoạn chân trang (tổng cộng) nằm dưới vùng cột khóa. Phần tử giả dính mép trái của khung cuộn chân trang, rộng đúng lớp khóa (--saohp-lockw do script đo),\n   cao đúng khung nhưng trừ lại bằng margin âm để không đẩy bảng tổng cộng xuống. */\n.FooterStyle[id$=\"divFooter\"]::before {\n  content: \"\"; display: block; position: sticky; left: 0; z-index: 6; width: var(--saohp-lockw, 0px); height: 22px; margin-bottom: -22px; background: #f4f8ff;\n}";
const NS = 'saoux.';
const store = {
  get(k, d) { try { const v = localStorage.getItem(NS + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem(NS + k, JSON.stringify(v)); } catch (e) { /* bộ nhớ đầy/bị chặn: bỏ qua */ } },
};
const off = (f) => f === 'A2' || f === 'C1' || store.get('off', []).indexOf(f) >= 0;   // bản gộp: A2, C1 luôn tắt (đã có F05, HOME)
window.saoUx = {
  version: '2.0.0',
  disable(f) { const a = store.get('off', []); if (a.indexOf(f) < 0) a.push(f); store.set('off', a); return a; },
  enable(f) { store.set('off', store.get('off', []).filter((x) => x !== f)); return store.get('off', []); },
  status() { return { disabled: store.get('off', []), big: store.get('big', false) }; },
};
function waitFor(cond, cb, tries, ms) {
  let n = tries || 60;
  const t = setInterval(() => {
    let r = null;
    try { r = cond(); } catch (e) { r = null; }
    if (r) { clearInterval(t); try { cb(r); } catch (e) { console.warn('[saoUx]', e); } }
    else if (--n <= 0) clearInterval(t);
  }, ms || 300);
}
const addStyle = (id, css) => {
  let s = document.getElementById(id);
  if (!s) { s = document.createElement('style'); s.id = id; (document.head || document.documentElement).appendChild(s); }
  s.textContent = css;
};
function applyBig() { document.documentElement.classList.toggle('sao-large', !off('A5') && !!store.get('big', false)); }
window.addEventListener('storage', (e) => { if (e.key === NS + 'big') applyBig(); });
applyBig();

  addStyle('saoskin', SKIN_CSS);
function initShell() {
  const SEL = '#main-tab-container';
  waitFor(() => window.jQuery && typeof window.addTab === 'function' && jQuery(SEL).data('tabs'), () => {
    const $ = window.jQuery;
    const T = () => $(SEL);
    const urls = store.get('urls', {});
    const origAdd = window.addTab;

    function remember(title, url) {
      urls[title] = url; store.set('urls', urls);
      const r = store.get('recent', []).filter((x) => x.t !== title);
      r.unshift({ t: title, u: url });
      store.set('recent', r.slice(0, 8));
      renderQuick();
    }
    window.addTab = function (title, url) {
      if (url && !/^about:/.test(url)) remember(title, url);
      return origAdd.apply(this, arguments);
    };

    function saveTabs() {
      const list = T().tabs('tabs').map((p) => p.panel('options').title)
        .filter((t) => t !== 'Home' && urls[t]).map((t) => ({ t, u: urls[t] }));
      const sel = T().tabs('getSelected');
      store.set('open', { list, sel: sel ? sel.panel('options').title : null });
    }
    if (!off('A3')) {
      const saved = store.get('open', null);
      if (saved && saved.list && saved.list.length && T().tabs('tabs').length <= 1) {
        saved.list.slice(0, 8).forEach((x) => origAdd(x.t, x.u));
        if (saved.sel && T().tabs('exists', saved.sel)) T().tabs('select', saved.sel);
      }
      setInterval(saveTabs, 2000); // chỉ bắt đầu lưu SAU khi đã khôi phục, tránh ghi đè danh sách cũ
    }

    let box = null;
    function renderQuick() {
      if (off('C1')) return;
      if (!box) {
        const menu = document.querySelector('#cssmenu');
        if (!menu) return;
        box = document.createElement('div');
        box.id = 'saoux-quick';
        menu.parentNode.insertBefore(box, menu);
      }
      const pins = store.get('pins', []);
      const rec = store.get('recent', []).filter((r) => !pins.some((p) => p.t === r.t)).slice(0, 6);
      box.textContent = '';
      const head = document.createElement('div');
      head.style.cssText = 'font-weight:bold;color:#0e2d5f;margin-bottom:2px';
      head.textContent = 'Ghim & gần đây';
      box.appendChild(head);
      const addRow = (x, pinned) => {
        const row = document.createElement('div');
        row.style.cssText = 'display:flex;gap:6px;line-height:20px;align-items:center';
        const a = document.createElement('a');
        a.href = '#'; a.textContent = x.t; a.title = x.t;
        a.style.cssText = 'flex:1;overflow:hidden;white-space:nowrap;text-overflow:ellipsis;color:#0b5cad;text-decoration:none';
        a.onclick = (e) => { e.preventDefault(); window.addTab(x.t, x.u); };
        const p = document.createElement('button');
        p.type = 'button'; p.textContent = pinned ? '★' : '☆';
        p.title = pinned ? 'Bỏ ghim' : 'Ghim'; p.setAttribute('aria-label', p.title + ': ' + x.t);
        if (pinned) p.className = 'pinned';   // màu và cỡ 16px (vùng bấm ≥24px) do sao-skin.css quy định
        p.onclick = () => {
          const cur = store.get('pins', []);
          store.set('pins', pinned ? cur.filter((y) => y.t !== x.t) : cur.concat([{ t: x.t, u: x.u }]));
          renderQuick();
        };
        row.appendChild(a); row.appendChild(p); box.appendChild(row);
      };
      pins.forEach((x) => addRow(x, true));
      rec.forEach((x) => addRow(x, false));
      if (!pins.length && !rec.length) {
        const e = document.createElement('div');
        e.style.color = '#4b5b75'; e.textContent = 'Mở chức năng để hiện ở đây.';
        box.appendChild(e);
      }
      if (!off('A5')) {
        const lb = document.createElement('label');
        lb.style.cssText = 'display:block;margin-top:3px;color:#1d2433;cursor:pointer';
        const cb = document.createElement('input');
        cb.type = 'checkbox'; cb.checked = !!store.get('big', false);
        cb.onchange = () => { store.set('big', cb.checked); applyBig(); T().find('iframe').each(notifyFrame); };
        lb.appendChild(cb); lb.appendChild(document.createTextNode(' Chữ lớn trong bảng'));
        box.appendChild(lb);
      }
    }
    function notifyFrame() { try { this.contentWindow.dispatchEvent(new StorageEvent('storage', { key: NS + 'big' })); } catch (e) { /* khung khác nguồn */ } }
    renderQuick();

    if (!off('A6')) {
      const origFold = window.collapseMenu;
      if (typeof origFold === 'function') {
        window.collapseMenu = function () {
          const r = origFold.apply(this, arguments);
          setTimeout(() => { try { T().tabs('resize'); } catch (e) { /* chưa có tab */ } }, 60);
          return r;
        };
      }
      document.querySelectorAll('#cssmenu > ul > li').forEach((li) => {
        const h = li.querySelector('h3');
        if (h && !li.title) li.title = h.textContent.trim();
      });
    }

    if (!off('A7')) {
      window.closeUserInfo = function () { $('#loginButton').removeClass('active'); $('#loginBox').hide(); };
      window.showUserInfo = function () { $('#loginBox').toggle(); $('#loginButton').toggleClass('active'); };
      $(document).on('mousedown.saoux', (e) => { if (!$(e.target).closest('#loginButton,#loginBox').length) window.closeUserInfo(); });
      $(window).on('blur.saoux', () => window.closeUserInfo());   // bấm vào iframe làm khung chính mất focus
      $(document).on('keydown.saoux', (e) => { if (e.key === 'Escape') window.closeUserInfo(); });
    }

    if (!off('C5')) {
      const btn = document.getElementById('loginButton');
      if (btn) {
        btn.setAttribute('role', 'button'); btn.setAttribute('tabindex', '0');
        btn.setAttribute('aria-label', 'Phân hệ và tài khoản'); btn.setAttribute('title', 'Phân hệ và tài khoản');
        btn.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); window.showUserInfo(); } });
        const txt = (re) => { const s = [...document.querySelectorAll('#loginBox span')].find((x) => re.test(x.textContent)); return s ? s.textContent.replace(re, '').replace(/^[\s:]+/, '').trim() : ''; };
        const user = txt(/^\s*Người sử dụng/), unit = txt(/^\s*Đơn vị/);
        if (user && !document.getElementById('saoux-user')) {
          const chip = document.createElement('span');
          chip.id = 'saoux-user'; chip.textContent = user + (unit ? ' · ' + unit : '');
          btn.parentNode.insertBefore(chip, btn);
        }
      }
    }
  });
}

function initPage() {
  const gridId = 'ctl00_SSELIB_MainReport';

  waitFor(() => window.$find && window.Sys && $find(gridId) && $find(gridId)._fields && $find(gridId)._fields.length && $find(gridId), (g) => {
    if (off('A1')) return;
    const cols = g._fields.map((f, i) => (f && f.HyperlinkFormatString ? i + 1 : 0)).filter(Boolean);
    if (!cols.length) return;
    addStyle('saoux-link', cols.map((c) => {
      const cell = '[id^="' + gridId + '_gridCell_"][id$=".' + c + '"]';
      return cell + ', ' + cell + ' input { cursor: pointer !important; }' +
        cell + ' input { color: #0b5cad !important; text-decoration: underline; }';
    }).join('\n'));
  }, 600, 1000);

  if (!off('A2') && window.top !== window && !HTMLFormElement.prototype.__saoPatched) {
    const origSubmit = HTMLFormElement.prototype.submit;
    HTMLFormElement.prototype.__saoPatched = true;
    HTMLFormElement.prototype.submit = function () {
      try {
        const top = window.top;
        if (!off('A2') && this.target === '_blank' && /AppHandler\/View\.ashx/i.test(this.action) && typeof top.addTab === 'function') {
          const title = 'Chi tiết: ' + (document.title || 'báo cáo');
          top.addTab(title, 'about:blank'); // đã có tab cùng tên thì chỉ chọn tab đó (không chồng tab)
          const panel = top.jQuery('#main-tab-container').tabs('getTab', title);
          const frame = panel && panel.find('iframe')[0];
          if (frame) {
            const doc = frame.contentDocument;
            const f2 = doc.createElement('form');
            f2.method = this.method || 'post'; f2.action = this.action; f2.target = '_self';
            if (this.enctype) f2.enctype = this.enctype;
            Array.prototype.slice.call(this.elements).forEach((el) => {
              if (!el.name || el.disabled || el.type === 'file' || ((el.type === 'checkbox' || el.type === 'radio') && !el.checked)) return;
              const h = doc.createElement('input');
              h.type = 'hidden'; h.name = el.name; h.value = el.value; f2.appendChild(h);
            });
            doc.body.appendChild(f2);
            return top.HTMLFormElement.prototype.submit.call(f2); // submit gốc, không qua bản vá
          }
        }
      } catch (e) { console.warn('[saoUx] A2 fallback tab ngoài', e); }
      return origSubmit.apply(this, arguments);
    };
  }

  if (!off('A4')) {
    waitFor(() => document.querySelector('.MenuExtenderContextPanel .MenuExtenderContextItem.Print'), () => {
      const key = 'print:' + location.pathname;
      const label = (el) => el.textContent.trim().replace(/\s+/g, ' ');
      const panels = Array.prototype.slice.call(document.querySelectorAll('.MenuExtenderContextPanel'));
      let quick = null;
      panels.forEach((p) => {
        const items = Array.prototype.slice.call(p.querySelectorAll('.MenuExtenderContextItem.Print'));
        items.forEach((el) => el.addEventListener('click', () => store.set(key, label(el)), true));
        const last = store.get(key, null);
        const hit = last && items.filter((el) => label(el) === last)[0];
        if (hit) {
          hit.parentNode.insertBefore(hit, items[0]);
          hit.style.fontWeight = 'bold';
          hit.insertAdjacentText('afterbegin', '★ ');
          if (!quick) quick = hit;
        }
      });
      const printBtn = Array.prototype.slice.call(document.querySelectorAll('.item-toolbar'))
        .filter((b) => /^\s*In\s*$/.test(b.textContent))[0];
      if (quick && printBtn) {
        const b = document.createElement('button');
        b.type = 'button'; b.className = 'item-toolbar';
        b.title = 'In nhanh bằng mẫu dùng gần nhất: ' + label(quick);
        b.textContent = '★ In: ' + label(quick).slice(0, 22);
        b.onclick = () => { quick.click(); return false; };
        printBtn.parentNode.insertBefore(b, printBtn.nextSibling);
      }
    }, 60);
  }

  if (!off('C2') && /\/Dashboard\.aspx$/i.test(location.pathname) && window.top !== window) {
    const render = () => {
      let d = document.getElementById('saoux-dash');
      if (!d) { d = document.createElement('div'); d.id = 'saoux-dash'; document.body.insertBefore(d, document.body.firstChild); }
      d.textContent = '';
      const section = (title, items, emptyText) => {
        const h = document.createElement('h2'); h.textContent = title; d.appendChild(h);
        if (!items.length) { const e = document.createElement('div'); e.className = 'sd-empty'; e.textContent = emptyText; d.appendChild(e); return; }
        const g = document.createElement('div'); g.className = 'sd-grid';
        items.forEach((x) => {
          const b = document.createElement('button'); b.type = 'button'; b.className = 'sd-card'; b.textContent = x.t;
          b.onclick = () => { try { window.top.addTab(x.t, x.u); } catch (e) { /* khung khác nguồn */ } };
          g.appendChild(b);
        });
        d.appendChild(g);
      };
      const pins = store.get('pins', []);
      section('Chức năng đã ghim', pins, 'Chưa ghim chức năng nào: bấm ☆ cạnh tên chức năng trong khung "Ghim & gần đây" ở menu trái.');
      section('Mở gần đây', store.get('recent', []).filter((r) => !pins.some((p) => p.t === r.t)).slice(0, 8), 'Chưa mở chức năng nào.');
    };
    render();
    window.addEventListener('storage', (e) => { if (e.key === NS + 'pins' || e.key === NS + 'recent') render(); });
  }

  if (!off('A8')) {
    const mark = () => {
      document.querySelectorAll('.Information').forEach((i) => {
        const p = i.parentElement;
        if (p && p.tagName !== 'BODY' && !p.classList.contains('saoux-info') && p.textContent.length < 400 && !p.querySelector('table, input, button, select')) p.classList.add('saoux-info');
      });
    };
    mark();
    setInterval(mark, 1500); // báo cáo chạy lại thì dòng thông tin được dựng lại
  }
}

const HP = 'saohp.';
const hpStore = {
  get(k, d) { try { const v = localStorage.getItem(HP + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem(HP + k, JSON.stringify(v)); } catch (e) { /* bộ nhớ đầy/bị chặn: bỏ qua */ } },
};
const hpOff = (f) => hpStore.get('off', []).indexOf(f) >= 0;

const hpFound = {};
const hpMark = (f, n) => { hpFound[f] = (hpFound[f] || 0) + (n == null ? 1 : n); };

window.saoHp = {
  version: HP_VERSION,
  disable(f) { const a = hpStore.get('off', []); if (a.indexOf(f) < 0) a.push(f); hpStore.set('off', a); return a; },
  enable(f) { hpStore.set('off', hpStore.get('off', []).filter((x) => x !== f)); return hpStore.get('off', []); },
  report() { return { frame: location.pathname, off: hpStore.get('off', []), found: Object.assign({}, hpFound) }; },
};

function hpWait(cond, cb, tries, ms) {
  let n = tries || 60;
  const t = setInterval(() => {
    let r = null;
    try { r = cond(); } catch (e) { r = null; }
    if (r) { clearInterval(t); try { cb(r); } catch (e) { console.warn('[saoHp]', e); } }
    else if (--n <= 0) clearInterval(t);
  }, ms || 300);
}
function hpEvery(ms, fn) {
  const run = () => { try { fn(); } catch (e) { console.warn('[saoHp]', e); } };
  run();
  return setInterval(run, ms);
}
function hpAddStyle(id, css) {
  let s = document.getElementById(id);
  if (!s) { s = document.createElement('style'); s.id = id; (document.head || document.documentElement).appendChild(s); }
  s.textContent = css;
}
function hpEl(tag, attrs, text) {
  const e = document.createElement(tag);
  Object.keys(attrs || {}).forEach((k) => e.setAttribute(k, attrs[k]));
  if (text != null) e.textContent = text;
  return e;
}
const hpNorm = (s) => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '')
  .replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase().replace(/\s+/g, ' ').trim();
const hpVisible = (el) => !!(el && el.getClientRects().length && getComputedStyle(el).visibility !== 'hidden');

function hpConfirm(o) {
  return new Promise((resolve) => {
    const scrim = hpEl('div', { class: 'saohp-scrim' });
    const box = hpEl('div', { class: 'saohp-dialog', role: 'alertdialog', 'aria-modal': 'true', 'aria-labelledby': 'saohp-dlg-t' });
    box.appendChild(hpEl('h2', { id: 'saohp-dlg-t' }, o.title));
    if (o.text) box.appendChild(hpEl('p', {}, o.text));
    if (o.items && o.items.length) {
      const ul = hpEl('ul');
      o.items.slice(0, 8).forEach((x) => ul.appendChild(hpEl('li', {}, x)));
      if (o.items.length > 8) ul.appendChild(hpEl('li', {}, '… và ' + (o.items.length - 8) + ' chỗ khác'));
      box.appendChild(ul);
    }
    const row = hpEl('div', { class: 'saohp-dialog-btns' });
    const bad = hpEl('button', { type: 'button', class: 'saohp-btn saohp-btn-danger' }, o.dangerText);
    const safe = hpEl('button', { type: 'button', class: 'saohp-btn saohp-btn-primary' }, o.safeText);
    row.appendChild(bad); row.appendChild(safe); box.appendChild(row);
    const done = (v) => { document.removeEventListener('keydown', onKey, true); scrim.remove(); box.remove(); resolve(v); };
    const onKey = (e) => { if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); done(false); } };
    bad.onclick = () => done(true);
    safe.onclick = () => done(false);
    scrim.onclick = () => done(false);
    document.addEventListener('keydown', onKey, true);
    document.body.appendChild(scrim); document.body.appendChild(box);
    safe.focus();
  });
}

function hpIsServerErrorPage() {
  const h1 = document.querySelector('h1');
  return /Server Error in '.*' Application|Runtime Error/i.test(document.title + ' ' + (h1 ? h1.textContent : ''));
}

function hpInitErrorPage() {
  if (hpOff('F02') || document.getElementById('saohp-error')) return;
  const pad = (n) => (n < 10 ? '0' : '') + n;
  const now = new Date();
  const code = 'E-' + pad(now.getDate()) + pad(now.getMonth() + 1) + '-' + pad(now.getHours()) + pad(now.getMinutes());
  const h2 = document.querySelector('h2');
  const msg = h2 ? h2.textContent.replace(/\s+/g, ' ').trim() : '';

  const details = hpEl('details', { class: 'saohp-error-raw' });
  details.appendChild(hpEl('summary', {}, 'Chi tiết kỹ thuật (dành cho quản trị)'));
  const raw = hpEl('div');
  while (document.body.firstChild) raw.appendChild(document.body.firstChild);
  details.appendChild(raw);

  const card = hpEl('main', { id: 'saohp-error', role: 'alert' });
  card.appendChild(hpEl('h1', {}, 'Không mở được trang này'));
  card.appendChild(hpEl('p', {}, 'Máy chủ SAO báo lỗi khi mở trang. Thường do phiên đăng nhập đã hết hạn (để lâu không thao tác, hoặc mở lại tab cũ của hôm trước): bấm "Về trang đăng nhập" rồi đăng nhập lại. Nếu vẫn lỗi, gửi mã lỗi bên dưới cho quản trị hoặc SSE.'));
  const codeRow = hpEl('p', { class: 'saohp-error-code' }, 'Mã lỗi: ');
  codeRow.appendChild(hpEl('code', {}, code));
  card.appendChild(codeRow);
  const tip = hpEl('p', { class: 'saohp-error-tip' },
    'Nếu bấm "Về trang đăng nhập" mà vẫn lỗi: bấm biểu tượng bên trái thanh địa chỉ → "Cookie và dữ liệu trang web" → xóa dữ liệu của ' +
    location.hostname + ', rồi đăng nhập lại.');
  card.appendChild(tip);

  const btns = hpEl('div', { class: 'saohp-error-btns' });
  const retry = hpEl('button', { type: 'button', class: 'saohp-btn' }, 'Thử lại');
  const copy = hpEl('button', { type: 'button', class: 'saohp-btn' }, 'Sao chép mã lỗi');
  const home = hpEl('button', { type: 'button', class: 'saohp-btn saohp-btn-primary' }, 'Về trang đăng nhập');
  retry.onclick = () => location.reload();
  home.onclick = () => { location.href = location.origin + '/'; };
  copy.onclick = () => {
    const text = 'Mã lỗi ' + code + ' lúc ' + now.toLocaleString('vi-VN') + '\nTrang: ' + location.pathname + (msg ? '\nLỗi: ' + msg : '');
    const ok = () => { copy.textContent = 'Đã sao chép'; };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(ok, () => hpFallbackCopy(text, ok));
    else hpFallbackCopy(text, ok);
  };
  btns.appendChild(retry); btns.appendChild(copy); btns.appendChild(home);
  card.appendChild(btns);
  card.appendChild(details);
  document.body.appendChild(card);
  document.title = 'Không mở được trang · SAO';
  retry.focus();
  hpMark('F02');
}

function hpFallbackCopy(text, ok) {
  const ta = hpEl('textarea');
  ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
  document.body.appendChild(ta); ta.select();
  try { if (document.execCommand('copy')) ok(); } catch (e) { /* trình duyệt chặn: bỏ qua */ }
  ta.remove();
}

function hpInitShell() {
  const SEARCH_ID = 'ctl00_MenuExtender_SearchInput';

  if (!hpOff('K')) {
    document.addEventListener('keydown', (e) => {
      if (!(e.ctrlKey || e.metaKey) || e.altKey || e.shiftKey || (e.key !== 'k' && e.key !== 'K')) return;
      let box = null;
      try { box = window.top.document.getElementById(SEARCH_ID); } catch (err) { box = null; }
      if (!box) return;
      e.preventDefault();
      try { window.top.focus(); } catch (err) { /* khung khác nguồn */ }
      box.focus();
      box.select();
    }, true);
    const search = document.getElementById(SEARCH_ID);
    if (search && !document.getElementById('saohp-kbd')) {
      search.title = 'Gõ tên chức năng để mở nhanh. Phím tắt: Ctrl+K';
      const kbd = hpEl('kbd', { id: 'saohp-kbd', 'aria-hidden': 'true' }, 'Ctrl+K');
      document.body.appendChild(kbd);
      const place = () => {
        const r = search.getBoundingClientRect();
        const show = r.width > 120 && document.activeElement !== search;
        kbd.style.display = show ? 'block' : 'none';
        if (show) { kbd.style.top = (r.top + (r.height - 18) / 2) + 'px'; kbd.style.left = (r.right - 52) + 'px'; }
      };
      place();
      setInterval(place, 1000);
      window.addEventListener('resize', place);
      search.addEventListener('focus', place);
      search.addEventListener('blur', place);
      hpMark('K');
    }
  }

  if (!hpOff('F04') && document.getElementById('main-tab-container')) {
    let saved = null;
    try { saved = JSON.parse(localStorage.getItem('saoux.open') || 'null'); } catch (e) { saved = null; }
    const titles = saved && saved.list ? saved.list.slice(0, 8).map((x) => x.t) : [];
    if (titles.length) {
      hpWait(() => {
        const $ = window.jQuery;
        const T = $ && $('#main-tab-container');
        if (!T || !T.data('tabs')) return null;
        const open = titles.filter((t) => T.tabs('exists', t));
        return open.length ? open : null;
      }, showRestoreBar, 40, 500);
    }
  }
  function showRestoreBar(open) {
    if (document.getElementById('saohp-restore')) return;
    const bar = hpEl('div', { id: 'saohp-restore', role: 'status' });
    bar.appendChild(hpEl('span', { class: 'saohp-i', 'aria-hidden': 'true' }, 'i'));
    bar.appendChild(hpEl('span', {}, 'Đã mở lại ' + open.length + ' tab từ lần làm việc trước.'));
    const closeAll = hpEl('button', { type: 'button', class: 'saohp-btn' }, 'Đóng các tab này');
    const x = hpEl('button', { type: 'button', class: 'saohp-x', 'aria-label': 'Ẩn thông báo' }, '×');
    closeAll.onclick = () => {
      const T = window.jQuery('#main-tab-container');
      open.forEach((t) => { try { if (T.tabs('exists', t)) T.tabs('close', t); } catch (e) { /* tab đã đóng */ } });
      bar.remove();
    };
    x.onclick = () => bar.remove();
    bar.appendChild(closeAll); bar.appendChild(x);
    document.body.appendChild(bar);
    setTimeout(() => bar.remove(), 5000);   // 5 giây (người dùng yêu cầu; trước đây 15 giây, che nút Tải tệp mẫu/Khóa cột phía dưới)
    hpMark('F04');
  }

  if (!hpOff('FIT')) {
    let t = 0;
    const relayout = () => { try { window.jQuery('#main-tab-container').tabs('resize'); } catch (e) { /* chưa dựng xong */ } };
    window.addEventListener('resize', () => { clearTimeout(t); t = setTimeout(relayout, 150); });
    hpWait(() => window.jQuery && window.jQuery('#main-tab-container').data('tabs'), () => { relayout(); hpMark('FIT'); }, 40, 500);
  }

  if (!hpOff('U')) {
    let raf = 0;
    const place = () => {
      raf = 0;
      const chip = document.getElementById('saoux-user');
      const btn = document.getElementById('loginButton');
      if (!chip || !btn) return;
      if (!chip.classList.contains('saohp-user-chip')) { chip.classList.add('saohp-user-chip'); hpMark('U'); }
      const b = btn.getBoundingClientRect();
      const off = b.bottom < 0 || b.top > window.innerHeight || !b.width;
      chip.style.visibility = off ? 'hidden' : 'visible';
      if (off) return;
      const s = document.getElementById(SEARCH_ID);
      const box = document.getElementById('ctl00_MenuExtender_SearchBox');
      const w = chip.offsetWidth;
      let sr = s ? s.getBoundingClientRect() : null;
      if (sr && box && getComputedStyle(box).position === 'absolute') {
        const need = w + 16 - (b.left - sr.right);
        if (need > 0) { box.style.right = ((parseFloat(getComputedStyle(box).right) || 0) + need) + 'px'; sr = s.getBoundingClientRect(); }
      }
      const right = sr && b.left - sr.right < w + 16 ? sr.left - 10 : b.left - 8;
      chip.style.left = (right - w) + 'px';
      chip.style.top = (b.top + (b.height - chip.offsetHeight) / 2) + 'px';
    };
    const schedule = () => { if (!raf) raf = requestAnimationFrame(place); };
    document.addEventListener('scroll', schedule, true);
    window.addEventListener('resize', schedule);
    hpEvery(1000, place);
  }

  if (!hpOff('F17')) {
    const card = document.getElementById('loginBox');
    if (card && !card.querySelector('.saohp-card-close')) {
      const close = () => {
        if (typeof window.closeUserInfo === 'function') window.closeUserInfo();
        else card.style.display = 'none';
      };
      const b = hpEl('button', { type: 'button', class: 'saohp-card-close', 'aria-label': 'Đóng thẻ tài khoản', title: 'Đóng (Esc)' }, '×');
      b.addEventListener('click', (e) => { e.preventDefault(); e.stopPropagation(); close(); });
      card.insertBefore(b, card.firstChild);
      card.appendChild(hpEl('div', { class: 'saohp-card-hint' }, 'Bấm × hoặc phím Esc để đóng'));
      document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && hpVisible(card)) close(); });
      hpMark('F17');
    }
  }
}

const HP_ABBR = {
  'so ct': 'Số chứng từ', 'ngay ct': 'Ngày chứng từ', 'ngay lct': 'Ngày lập chứng từ',
  'so hd': 'Số hóa đơn', 'ngay hd': 'Ngày hóa đơn', 'ma kh': 'Mã khách hàng', 'ten kh': 'Tên khách hàng',
  'ma ncc': 'Mã nhà cung cấp', 'ma vt': 'Mã vật tư', 'ten vt': 'Tên vật tư', 'dvt': 'Đơn vị tính',
  'sl': 'Số lượng', 'stt': 'Số thứ tự', 'tk': 'Tài khoản', 'tk no': 'Tài khoản nợ', 'tk co': 'Tài khoản có',
  'ma gd': 'Mã giao dịch', 'ma nt': 'Mã ngoại tệ', 'tien nt': 'Tiền ngoại tệ', 'tong tt': 'Tổng thanh toán',
  'tong tt nt': 'Tổng thanh toán ngoại tệ', 'ck': 'Chiết khấu', 'tien ck': 'Tiền chiết khấu',
  'thue gtgt': 'Thuế giá trị gia tăng', 'ma nvbh': 'Mã nhân viên bán hàng', 'ma dvcs': 'Mã đơn vị cơ sở',
  'sl nhap': 'Số lượng nhập', 'sl xuat': 'Số lượng xuất', 'sl ton': 'Số lượng tồn',
};
const HP_FILTER_TIP = 'Gõ một phần giá trị rồi Enter. Dấu * thay cho nhiều ký tự bất kỳ: HD08* = bắt đầu bằng "HD08"; *Mẫu* = có chữ "Mẫu".';

function hpInitGrid() {
  let tip = null;
  const hideTip = () => { if (tip) tip.style.display = 'none'; };
  function showTip(inp) {
    if (!tip) {
      tip = hpEl('div', { id: 'saohp-filter-tip', role: 'tooltip' });
      tip.appendChild(hpEl('b', {}, 'Cách lọc'));
      tip.appendChild(hpEl('div', {}, HP_FILTER_TIP));
      document.body.appendChild(tip);
    }
    const r = inp.getBoundingClientRect();
    tip.style.left = Math.max(4, Math.min(r.left, window.innerWidth - 290)) + 'px';
    tip.style.top = (r.bottom + 4) + 'px';
    tip.style.display = 'block';
  }

  let hdrSig = '';
  function equalizeHeaders() {
    const rows = new Map();
    document.querySelectorAll('.HeaderCellContainer').forEach((c) => {
      const tr = c.closest('tr');
      if (!tr || !c.offsetHeight) return;
      if (!rows.has(tr)) rows.set(tr, []);
      rows.get(tr).push(c);
    });
    const sig = Array.from(rows.values()).map((l) => l.map((c) => c.textContent.trim() + ':' + c.offsetWidth).join('|')).join('#');
    if (sig === hdrSig) return; // lưới không đổi (chữ, bề rộng cột) thì thôi, tránh đo lại liên tục
    hdrSig = sig;
    rows.forEach((list) => {
      list.forEach((c) => { c.style.paddingTop = ''; c.style.paddingBottom = ''; });
      const nat = list.map((c) => c.getBoundingClientRect().height);
      const max = Math.max.apply(null, nat);
      list.forEach((c, i) => {
        const d = max - nat[i];
        if (d <= 0.5) return;
        const s = getComputedStyle(c);
        c.style.paddingTop = (parseFloat(s.paddingTop) + d / 2) + 'px';
        c.style.paddingBottom = (parseFloat(s.paddingBottom) + d / 2) + 'px';
      });
      const tr = list[0].closest('tr');
      const idx = tr && tr.querySelector('td.IndexCellHeader');
      const fp = tr && Array.prototype.find.call(tr.querySelectorAll('.FilterPanel'), (f) => f.offsetHeight);
      if (idx && fp) {
        const h = fp.getBoundingClientRect().height, fs = getComputedStyle(fp);
        idx.style.backgroundImage = 'linear-gradient(to bottom, transparent calc(100% - ' + h + 'px), ' +
          fs.borderTopColor + ' calc(100% - ' + h + 'px), ' + fs.borderTopColor + ' calc(100% - ' + (h - 1) + 'px), ' +
          fs.backgroundColor + ' calc(100% - ' + (h - 1) + 'px))';
      }
    });
    if (rows.size) hpMark('HDR');
  }

  function fitGrid() {
    const g = document.querySelector('[id$="MainReport_divGrid"]');
    if (!g || !g.offsetParent) return;
    if (document.body) {
      const over = document.body.scrollHeight - document.body.clientHeight;
      if (over > 0 && over <= 4) document.body.style.setProperty('overflow-y', 'hidden', 'important');
    }
    const avail = Math.min(document.documentElement.clientWidth, document.body ? document.body.clientWidth : 99999);
    const maxW = Math.floor(avail - g.getBoundingClientRect().left - 1);
    if (maxW > 200 && g.style.maxWidth !== maxW + 'px') { g.style.setProperty('max-width', maxW + 'px', 'important'); hpMark('FIT'); }
    let below = 0;
    for (let s = g.nextElementSibling; s; s = s.nextElementSibling) below += s.offsetHeight || 0;
    const want = Math.floor(window.innerHeight - g.getBoundingClientRect().top - below);
    if (want < 120 || Math.abs(g.offsetHeight - want) < 1) return;
    g.style.setProperty('height', want + 'px', 'important');
    hpMark('FIT');
  }
  if (!hpOff('FIT')) {
    window.addEventListener('resize', () => { requestAnimationFrame(() => requestAnimationFrame(fitGrid)); });
    hpEvery(500, fitGrid);
  }

  hpEvery(1500, () => {
    if (!hpOff('HDR')) equalizeHeaders();
    if (!hpOff('F26')) {
      document.querySelectorAll('.HeaderCellContainer').forEach((el) => {
        const text = el.textContent.trim();
        if (!text || el.dataset.saohp === text) return;
        el.dataset.saohp = text;
        const full = HP_ABBR[hpNorm(text).replace(/[.:]/g, '')];
        if (full) { el.title = text + ' = ' + full; el.classList.add('saohp-abbr'); hpMark('F26'); }
        else if (el.scrollWidth > el.clientWidth + 1) el.title = text;
      });
    }
    if (!hpOff('F21')) {
      document.querySelectorAll('.GridHeader input[type="text"], .GridHeader input:not([type])').forEach((inp) => {
        if (inp.dataset.saohp) return;
        inp.dataset.saohp = '1';
        if (!inp.placeholder) inp.placeholder = 'Lọc… (* = bất kỳ)';
        inp.addEventListener('focus', () => { if (!inp.value) showTip(inp); });
        inp.addEventListener('input', () => { if (inp.value) hideTip(); else showTip(inp); });
        inp.addEventListener('blur', hideTip);
        hpMark('F21');
      });
    }
    if (!hpOff('F20')) {
      document.querySelectorAll('.toolbar-list .item-toolbar:not(.saohp-danger)').forEach((b) => {
        if (hpNorm(b.textContent) === 'xoa') { b.classList.add('saohp-danger'); hpMark('F20'); }
      });
    }
  });
  window.addEventListener('scroll', hideTip, true);
}

function hpInitForm() {
  const state = new WeakMap(); // panel -> Map(khóa ô -> { label, orig, cur })
  const short = (s) => { s = String(s == null ? '' : s).trim(); return s.length > 24 ? s.slice(0, 23) + '…' : (s || '(trống)'); };
  const keyOf = (el) => el.name || el.id || '';
  function labelOf(el) {
    if (el.closest('[id$="_gridTable"]')) return 'Lưới chi tiết';
    const box = el.closest('.FormContainer');
    let t = box ? box.textContent.replace(/\s+/g, ' ').trim() : '';
    if (!t && box && box.previousElementSibling) t = box.previousElementSibling.textContent.replace(/\s+/g, ' ').trim();
    if (!t) {
      const row = el.closest('tr');
      const lab = row && Array.prototype.find.call(row.cells, (c) => c.textContent.trim() && !c.querySelector('input, select, textarea'));
      if (lab) t = lab.textContent.replace(/\s+/g, ' ').trim();
    }
    t = t || el.getAttribute('aria-label') || el.title || keyOf(el);
    return t.replace(/\s*[*:]\s*$/, '').slice(0, 40);
  }
  const fieldOf = (t) => (t && t.matches && t.matches('input:not([type="button"]):not([type="submit"]):not([type="hidden"]), select, textarea') ? t : null);
  const valueOf = (el) => (el.type === 'checkbox' || el.type === 'radio' ? String(el.checked) : el.value);

  function updateBadge(panel) {
    const title = panel.querySelector('.UpdateDlgTitle');
    if (!title) return;
    let b = title.querySelector('.saohp-dirty');
    const n = (state.get(panel) || new Map()).size;
    if (!n) { if (b) b.remove(); return; }
    if (!b) { b = hpEl('span', { class: 'saohp-dirty', role: 'status' }); title.appendChild(b); }
    b.textContent = 'Đã sửa ' + n + ' chỗ, chưa lưu';
  }

  const lockCtx = document.createElement('canvas').getContext('2d');
  function placeLockIcon(el) {
    const cs = getComputedStyle(el);
    let px = '';
    if (cs.textAlign !== 'right' && cs.textAlign !== 'end' && el.clientWidth) {
      lockCtx.font = cs.fontStyle + ' ' + cs.fontWeight + ' ' + cs.fontSize + ' ' + cs.fontFamily;
      const x = Math.round(parseFloat(cs.paddingLeft) + lockCtx.measureText(el.value).width + 8);
      if (x + 16 < el.clientWidth) px = x + 'px center';
    }
    if ((el.dataset.saohpLockX || '') === px) return;
    if (px) { el.style.setProperty('background-position', px, 'important'); el.dataset.saohpLockX = px; }
    else { el.style.removeProperty('background-position'); delete el.dataset.saohpLockX; }
  }

  function bind(panel) {
    panel.dataset.saohp = '1';
    panel.addEventListener('focusin', (e) => {
      const f = fieldOf(e.target);
      if (f && f.dataset.saohpOrig == null) f.dataset.saohpOrig = valueOf(f);
    }, true);
    const hasSave = () => Array.prototype.some.call(panel.querySelectorAll('button, a, input[type="button"], .btn-item'),
      (b) => hpNorm(b.textContent || b.value) === 'luu');
    const onEdit = (e) => {
      if (!hasSave()) return;
      const f = fieldOf(e.target);
      if (!f || f.dataset.saohpOrig == null || !keyOf(f)) return;
      const m = state.get(panel) || new Map();
      if (valueOf(f) === f.dataset.saohpOrig) m.delete(keyOf(f));
      else m.set(keyOf(f), { label: labelOf(f), orig: f.dataset.saohpOrig, cur: valueOf(f) });
      state.set(panel, m);
      updateBadge(panel);
    };
    panel.addEventListener('input', onEdit, true);
    panel.addEventListener('change', onEdit, true);
    panel.addEventListener('click', (e) => {
      const btn = e.target.closest('button, a, input[type="button"], .btn-item, .item-toolbar');
      if (!btn || btn.dataset.saohpPass || hpOff('F08')) return;
      const label = hpNorm(btn.textContent || btn.value);
      if (label !== 'huy' && label !== 'huy bo') return;
      const m = state.get(panel);
      if (!m || !m.size) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      hpConfirm({
        title: 'Bỏ các thay đổi chưa lưu?',
        text: 'Có ' + m.size + ' chỗ đã sửa sẽ mất nếu đóng:',
        items: Array.from(m.values()).map((x) => x.label + ': ' + short(x.orig) + ' → ' + short(x.cur)),
        dangerText: 'Bỏ thay đổi',
        safeText: 'Tiếp tục sửa',
      }).then((discard) => {
        if (!discard) return;
        state.delete(panel); updateBadge(panel);
        btn.dataset.saohpPass = '1';
        try { btn.click(); } finally { delete btn.dataset.saohpPass; }
      });
    }, true);
    hpMark('F08');
  }

  hpEvery(1000, () => {
    if (!hpOff('F08')) {
      document.querySelectorAll('.UpdateDlgPanel').forEach((panel) => {
        if (!panel.dataset.saohp) bind(panel);
        if (!hpVisible(panel) && state.has(panel)) {
          state.delete(panel); updateBadge(panel);
          panel.querySelectorAll('[data-saohp-orig]').forEach((f) => delete f.dataset.saohpOrig);
        }
      });
    }
    if (!hpOff('FIT')) {
      document.querySelectorAll('.UpdateDlgPanel').forEach((panel) => {
        if (!hpVisible(panel)) return;
        panel.querySelectorAll('.FormContainer:not(.FormContainerInput):not(.saohp-fit)').forEach((l) => {
          if (l.clientWidth && l.scrollWidth > l.clientWidth + 1) { l.classList.add('saohp-fit'); hpMark('FIT'); }
        });
        panel.querySelectorAll('input[type="text"], input:not([type])').forEach((i) => {
          if (i.closest('[id$="gridTable"], .GridStyle, .GridTable')) return;
          if (!i.clientWidth || !i.value || i.dataset.saohpFitVal === i.value) return;
          i.dataset.saohpFitVal = i.value;
          if (i.dataset.saohpFs) i.style.removeProperty('font-size');      // giá trị đổi: đo lại từ cỡ chữ gốc
          if (i.scrollWidth <= i.clientWidth + 1) return;
          let fs = parseFloat(getComputedStyle(i).fontSize);
          i.dataset.saohpFs = fs;
          while (fs > 10 && i.scrollWidth > i.clientWidth + 1) { fs -= 0.5; i.style.setProperty('font-size', fs + 'px', 'important'); }
          if (!i.title) i.title = i.value;
          hpMark('FIT');
        });
      });
    }
    if (!hpOff('F07')) {
      document.querySelectorAll('.FormInputDisabled, .FormComboBoxDisabled, .FormTextAreaDisabled').forEach((el) => {
        const has = !!(el.value || '').trim();
        if (has !== el.classList.contains('saohp-locked')) {
          el.classList.toggle('saohp-locked', has);
          if (has) { el.title = el.title || 'Ô tự điền hoặc đã khóa: không sửa ở đây'; hpMark('F07'); }
        }
        if (has) placeLockIcon(el);
      });
    }
  });
}

function hpInitReportFilter() {
  const RE = /^(\d{1,2})([\/.-])(\d{1,2})\2(\d{4})$/;
  const parse = (s) => { const m = RE.exec(String(s).trim()); return m ? new Date(+m[4], +m[3] - 1, +m[1]) : null; };
  const fmtLike = (sample) => {
    const m = RE.exec(String(sample).trim());
    const sep = m ? m[2] : '/';
    const pad = (n) => (n < 10 ? '0' : '') + n;
    return (d) => pad(d.getDate()) + sep + pad(d.getMonth() + 1) + sep + d.getFullYear();
  };
  function range(kind) {
    const t = new Date(); t.setHours(0, 0, 0, 0);
    const y = t.getFullYear(), mo = t.getMonth();
    switch (kind) {
      case 'today': return [t, t];
      case 'week': { const s = new Date(t); s.setDate(t.getDate() - ((t.getDay() + 6) % 7)); const e = new Date(s); e.setDate(s.getDate() + 6); return [s, e]; }
      case 'month': return [new Date(y, mo, 1), new Date(y, mo + 1, 0)];
      case 'lastMonth': return [new Date(y, mo - 1, 1), new Date(y, mo, 0)];
      case 'quarter': { const q = Math.floor(mo / 3) * 3; return [new Date(y, q, 1), new Date(y, q + 3, 0)]; }
      default: return [new Date(y, 0, 1), new Date(y, 11, 31)];
    }
  }
  const CHIPS = [['today', 'Hôm nay'], ['week', 'Tuần này'], ['month', 'Tháng này'], ['lastMonth', 'Tháng trước'], ['quarter', 'Quý này'], ['year', 'Năm nay']];

  function dateInputs(panel) {
    const list = [];
    panel.querySelectorAll('.CellImgCalendar').forEach((img) => {
      const box = img.closest('.FormContainerInput') || img.parentElement;
      const inp = box && box.querySelector('input[type="text"], input:not([type])');
      if (inp && list.indexOf(inp) < 0 && hpVisible(inp)) list.push(inp);
    });
    return list;
  }
  function setVal(inp, v) {
    inp.value = v;
    ['input', 'change', 'blur'].forEach((n) => inp.dispatchEvent(new Event(n, { bubbles: true })));
  }

  function placeBelow(panel, ins, chips) {
    let r = ins[0].parentElement;
    while (r && !r.contains(ins[1])) r = r.parentElement;               // tổ tiên chung nhỏ nhất của 2 ô
    while (r && r !== panel && r.tagName !== 'TR' && r.getBoundingClientRect().width < 300) r = r.parentElement;
    let box = chips;
    if (!r || r === panel) {                                             // không tìm được dòng: đặt sau ô ngày thứ hai
      const a = ins[1].closest('.FormContainer') || ins[1].closest('.FormContainerInput') || ins[1];
      a.parentNode.insertBefore(chips, a.nextSibling);
      return;
    }
    if (r.tagName === 'TR') {
      const tr = document.createElement('tr');
      const td = document.createElement('td');
      td.colSpan = 99;
      td.appendChild(chips); tr.appendChild(td); box = td;
      r.parentNode.insertBefore(tr, r.nextSibling);
    } else {
      r.parentNode.insertBefore(chips, r.nextSibling);
    }
    const pad = ins[0].getBoundingClientRect().left - box.getBoundingClientRect().left;
    if (pad > 0) chips.style.paddingLeft = Math.round(pad) + 'px';
  }

  function enhance(panel) {
    const ins = dateInputs(panel);
    const txt = hpNorm(panel.textContent);
    const hasLabel = txt.indexOf('tu/den ngay') >= 0 || (txt.indexOf('tu ngay') >= 0 && txt.indexOf('den ngay') >= 0);
    if (ins.length !== 2 || !hasLabel) return;
    if (!parse(ins[0].value) || !parse(ins[1].value)) return;
    panel.dataset.saohpPeriod = '1';
    const fmt = fmtLike(ins[0].value);
    const key = 'period:' + location.pathname + location.search;
    const row = hpEl('div', { class: 'saohp-chips', role: 'group', 'aria-label': 'Chọn nhanh kỳ báo cáo' });
    const mark = (k) => row.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.k === k)));
    const apply = (a, b) => { setVal(ins[0], a); setVal(ins[1], b); };
    CHIPS.forEach(([k, label]) => {
      const b = hpEl('button', { type: 'button', class: 'saohp-chip', 'data-k': k, 'aria-pressed': 'false' }, label);
      b.onclick = () => { const r = range(k); apply(fmt(r[0]), fmt(r[1])); mark(k); };
      row.appendChild(b);
    });
    placeBelow(panel, ins, row);

    panel.addEventListener('click', (e) => {
      const b = e.target.closest('button, a, input[type="button"], .btn-item');
      if (b && (b.querySelector('.btn-ok') || /^(nhan|dong y|ok)$/.test(hpNorm(b.textContent || b.value)))) {
        hpStore.set(key, { from: ins[0].value, to: ins[1].value });
      }
    }, true);
    const last = hpStore.get(key, null);
    const today = fmt(range('today')[0]);
    if (!hpOff('F09') && last && parse(last.from) && parse(last.to) && ins[0].value === today && ins[1].value === today &&
        (last.from !== today || last.to !== today)) {
      apply(last.from, last.to);
      const note = hpEl('div', { class: 'saohp-note', role: 'status' }, 'Đã điền lại kỳ bạn chạy lần trước: ' + last.from + ' – ' + last.to + '. ');
      const back = hpEl('button', { type: 'button', class: 'saohp-link' }, 'Dùng hôm nay');
      back.onclick = () => { apply(today, today); mark('today'); note.remove(); };
      note.appendChild(back);
      row.parentNode.insertBefore(note, row);
    }
    hpMark('F09');
  }

  const MONTH_PAGES = /\/boq1\.aspx$/i;
  function monthDefault(panel) {
    if (hpOff('MONTH') || !MONTH_PAGES.test(location.pathname)) return;
    if (!hpVisible(panel)) { delete panel.dataset.saohpMonth; return; }
    if (panel.dataset.saohpMonth) return;
    const ins = dateInputs(panel);
    if (ins.length !== 2) return;
    const a = parse(ins[0].value), b = parse(ins[1].value);
    if (!a || !b) return;
    panel.dataset.saohpMonth = '1';
    const yearEnd = (d) => d.getFullYear() === new Date().getFullYear() && d.getMonth() === 11 && d.getDate() === 31;
    if (!(yearEnd(a) && yearEnd(b))) return;
    const fmt = fmtLike(ins[0].value), r = range('month');
    setVal(ins[0], fmt(r[0])); setVal(ins[1], fmt(r[1]));
    hpMark('MONTH');
  }
  hpEvery(300, () => {
    if (hpOff('MONTH') || !MONTH_PAGES.test(location.pathname)) return;
    document.querySelectorAll('.UpdateDlgPanel').forEach(monthDefault);
  });

  hpEvery(1200, () => {
    if (hpOff('F09')) return;
    document.querySelectorAll('.UpdateDlgPanel, .Dialog, .modal-dialog').forEach((p) => {
      if (p.dataset.saohpPeriod || p.querySelector('.saohp-chips') || p.closest('[data-saohp-period]') || !hpVisible(p)) return;
      enhance(p);
    });
  });
}

function hpInitPrintSearch() {
  hpEvery(1500, () => {
    if (hpOff('F10')) return;
    document.querySelectorAll('.MenuExtenderContextPanel').forEach((panel) => {
      const items = Array.prototype.slice.call(panel.querySelectorAll('.MenuExtenderContextItem.Print'));
      if (items.length < 8 || panel.querySelector('.saohp-print-search')) return;
      const list = items[0].parentNode;
      const wrap = hpEl(list.tagName === 'UL' ? 'li' : 'div', { class: 'saohp-print-search' });
      const input = hpEl('input', { type: 'search', placeholder: 'Tìm trong ' + items.length + ' mẫu in…', 'aria-label': 'Tìm mẫu in' });
      const empty = hpEl('div', { class: 'saohp-print-empty', hidden: '' }, 'Không có mẫu nào khớp.');
      wrap.appendChild(input); wrap.appendChild(empty);
      list.insertBefore(wrap, list.firstChild);
      const visible = () => items.filter((el) => el.style.display !== 'none');
      input.addEventListener('input', () => {
        const words = hpNorm(input.value).split(' ').filter(Boolean);
        items.forEach((el) => {
          const t = hpNorm(el.textContent);
          el.style.display = words.every((w) => t.indexOf(w) >= 0) ? '' : 'none';
        });
        empty.hidden = visible().length > 0;
      });
      input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') { e.preventDefault(); const v = visible(); if (v.length) v[0].click(); }
        e.stopPropagation(); // không để phím gõ lọt xuống phím tắt của trang
      });
      ['mousedown', 'click'].forEach((n) => wrap.addEventListener(n, (e) => e.stopPropagation()));
      hpMark('F10');
    });
  });
}

function hpInitDrilldown() {
  if (hpOff('F05') || window.top === window) return;
  let top;
  try { top = window.top; if (typeof top.addTab !== 'function' || !top.jQuery) return; } catch (e) { return; }
  const TABS = '#main-tab-container';
  const isTarget = (u) => u.origin === location.origin &&
    (/\/AppHandler\/(View|Voucher)\.ashx$/i.test(u.pathname) || (/\/Main\/[^/]+\.aspx$/i.test(u.pathname) && !/\/Main\.aspx$/i.test(u.pathname)));
  const toUrl = (s) => { try { return new URL(s, location.href); } catch (e) { return null; } };

  let last = null;
  document.addEventListener('mousedown', (e) => { last = { el: e.target, t: Date.now() }; }, true);
  const cellText = (td) => { const i = td.querySelector('input'); return ((i ? i.value : td.textContent) || '').trim(); };
  function titleFor() {
    if (!last || Date.now() - last.t > 4000 || !last.el.closest) return 'Chi tiết: ' + (document.title || 'chứng từ');
    const td = last.el.closest('td');
    const tr = last.el.closest('tr');
    const texts = tr ? Array.prototype.map.call(tr.cells, cellText) : [];
    const num = texts.find((t) => /^[A-Z]{1,6}\d*[-\/][A-Z0-9][A-Z0-9\-\/.]*$/i.test(t));
    if (num) return 'Chứng từ ' + num;
    return 'Chi tiết: ' + ((td && cellText(td)) || document.title || 'chứng từ');
  }
  const frameOf = (title) => {
    const p = top.jQuery(TABS).tabs('getTab', title);
    return p && p.find('iframe')[0];
  };

  function formSpec(form) {
    const fields = [];
    Array.prototype.forEach.call(form.elements, (el) => {
      if (!el.name || el.disabled || el.type === 'file' || ((el.type === 'checkbox' || el.type === 'radio') && !el.checked)) return;
      fields.push([el.name, el.value]);
    });
    return { method: (form.method || 'post').toLowerCase(), action: form.action, enctype: form.enctype, fields };
  }

  function postInTab(s, title, fallback) {
    top.addTab(title, 'about:blank');
    let n = 0;
    const t = setInterval(() => {
      const f = frameOf(title);
      const doc = f && f.contentDocument;
      if (doc && doc.body) {
        clearInterval(t);
        const f2 = doc.createElement('form');
        f2.method = s.method; f2.action = s.action; f2.target = '_self';
        if (s.enctype) f2.enctype = s.enctype;
        s.fields.forEach((p) => { const h = doc.createElement('input'); h.type = 'hidden'; h.name = p[0]; h.value = p[1]; f2.appendChild(h); });
        doc.body.appendChild(f2);
        f2.submit();
        console.info('[saoHp] F05 mở trong tab SAO:', title);
      } else if (++n > 40) { clearInterval(t); console.warn('[saoHp] F05 không tạo được tab, mở như cũ'); fallback(); }
    }, 50);
  }

  const protoSubmit = HTMLFormElement.prototype.submit;
  HTMLFormElement.prototype.submit = function () {
    const u = toUrl(this.action);
    if ((this.target || '').toLowerCase() === '_blank' && u && isTarget(u)) {
      const form = this, args = arguments;
      const s = formSpec(form), title = titleFor();
      const fallback = () => protoSubmit.apply(form, args);
      try {
        if (s.method === 'post' && hpOpenDetailDrawer(Object.assign({}, s, { title, openAsTab: () => postInTab(s, title, fallback) }))) { hpMark('F05'); return undefined; }
        postInTab(s, title, fallback); hpMark('F05'); return undefined;
      } catch (e) { console.warn('[saoHp] F05', e); }
    }
    return protoSubmit.apply(this, arguments);
  };

  function getInTab(url) {
    const u = toUrl(url);
    if (!u || !isTarget(u)) return null;
    const title = titleFor();
    hpMark('F05');
    if (hpOpenDetailDrawer({ method: 'get', action: u.href, title, openAsTab: () => top.addTab(title, u.href) })) return window;
    top.addTab(title, u.href);
    console.info('[saoHp] F05 mở trong tab SAO:', title);
    const f = frameOf(title);
    return (f && f.contentWindow) || window;
  }
  const origOpen = window.open;
  window.open = function (url) {
    try { const w = url && getInTab(String(url)); if (w) return w; } catch (e) { console.warn('[saoHp] F05', e); }
    return origOpen.apply(this, arguments);
  };
  document.addEventListener('click', (e) => {
    if (e.ctrlKey || e.metaKey || e.shiftKey || e.button !== 0) return; // Ctrl+bấm = người dùng muốn tab Chrome mới
    const a = e.target.closest && e.target.closest('a[href]');
    if (!a || (a.target || '').toLowerCase() !== '_blank') return;
    try { if (getInTab(a.href)) e.preventDefault(); } catch (err) { console.warn('[saoHp] F05', err); }
  }, true);
}

function hpInitMenuScroll() {
  if (hpOff('FIT') || !document.getElementById('cssmenu')) return;
  const active = [];
  const reset = (sub) => { sub.style.removeProperty('left'); sub.style.removeProperty('top'); sub.style.removeProperty('z-index'); };
  const clearAll = () => { while (active.length) reset(active.pop()); };

  document.addEventListener('mouseover', (e) => {
    const t = e.target;
    if (!t || !t.closest || document.body.classList.contains('folded')) return;
    const chain = [];
    for (let li = t.closest('#cssmenu li'); li; li = li.parentElement ? li.parentElement.closest('#cssmenu li') : null) chain.push(li);
    for (let i = active.length - 1; i >= 0; i--) {
      if (!chain.some((li) => li === active[i].parentElement)) reset(active.splice(i, 1)[0]);
    }
    chain.forEach((li) => {
      if (!li.parentElement || !li.parentElement.parentElement || !li.parentElement.parentElement.closest('#cssmenu li')) return;
      const sub = li.querySelector(':scope > ul');
      if (!sub || active.indexOf(sub) >= 0) return;
      const r = li.getBoundingClientRect();
      sub.style.setProperty('left', Math.round(r.right) + 'px');
      sub.style.setProperty('top', Math.max(0, Math.min(Math.round(r.top), window.innerHeight - sub.offsetHeight)) + 'px');
      sub.style.setProperty('z-index', '99999');
      active.push(sub);
      hpMark('FIT-MENU');
    });
  }, true);

  const wrap = document.querySelector('.menu-wrap');
  if (wrap) wrap.addEventListener('scroll', clearAll, { passive: true });
  window.addEventListener('resize', clearAll);
}

function hpInitHome() {
  if (hpOff('HOME') || window.top === window || !/\/Dashboard\.aspx$/i.test(location.pathname)) return;
  const PINS = 'saoux.pins', REC = 'saoux.recent', BIG = 'saoux.big';
  const read = (k, d) => { try { const v = JSON.parse(localStorage.getItem(k) || 'null'); return v == null ? d : v; } catch (e) { return d; } };
  const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* bộ nhớ đầy/bị chặn */ } };

  function togglePin(title, pinnedNow) {
    const pins = read(PINS, []);
    if (pinnedNow) write(PINS, pins.filter((x) => x.t !== title));
    else {
      const item = read(REC, []).find((x) => x.t === title);
      if (item && !pins.some((x) => x.t === title)) write(PINS, pins.concat([{ t: item.t, u: item.u }]));
    }
    window.dispatchEvent(new StorageEvent('storage', { key: PINS }));
    scan();
  }

  function scan() {
    const dash = document.getElementById('saoux-dash');
    if (!dash) return;
    dash.querySelectorAll('.sd-grid').forEach((grid) => {
      const head = grid.previousElementSibling;
      const pinned = !!head && /ghim/i.test(head.textContent);
      grid.querySelectorAll('button.sd-card').forEach((card) => {
        if (card.dataset.saohp) return;
        card.dataset.saohp = '1';
        const title = card.textContent.trim();
        card.classList.add(pinned ? 'saohp-pinned' : 'saohp-recent');
        const star = hpEl('span', {
          class: 'saohp-star', role: 'button', tabindex: '0',
          title: pinned ? 'Bỏ ghim' : 'Ghim lên mục "Chức năng đã ghim"',
          'aria-label': (pinned ? 'Bỏ ghim: ' : 'Ghim: ') + title,
        }, pinned ? '★' : '☆');
        const act = (e) => { e.preventDefault(); e.stopPropagation(); togglePin(title, pinned); };
        star.addEventListener('click', act);
        star.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') act(e); });
        card.appendChild(star);
        hpMark('HOME');
      });
    });
    dash.querySelectorAll('.sd-empty').forEach((el) => {
      if (/Ghim & gần đây/.test(el.textContent)) el.textContent = 'Chưa ghim chức năng nào: bấm ☆ ở góc thẻ trong mục "Mở gần đây".';
    });
  }

  function addBigToggle() {
    if (document.getElementById('saohp-home-tools') || !document.body) return;
    const bar = hpEl('div', { id: 'saohp-home-tools' });
    const label = hpEl('label');
    const cb = hpEl('input', { type: 'checkbox' });
    cb.checked = !!read(BIG, false);
    label.appendChild(cb);
    label.appendChild(document.createTextNode(' Chữ lớn trong bảng'));
    cb.addEventListener('change', () => {
      write(BIG, cb.checked);
      document.documentElement.classList.toggle('sao-large', cb.checked);
      try {
        const t = window.top;
        const targets = [t].concat(Array.prototype.map.call(t.document.querySelectorAll('#main-tab-container iframe'), (f) => f.contentWindow));
        targets.forEach((w) => { try { w.dispatchEvent(new w.StorageEvent('storage', { key: BIG })); } catch (e) { /* khung khác nguồn */ } });
      } catch (e) { /* không chạm được khung chính */ }
    });
    bar.appendChild(label);
    document.body.appendChild(bar);
  }

  addBigToggle();
  hpEvery(800, scan);
}

function hpInitDrawer() {
  if (hpOff('DRAWER')) return;
  const num = (s) => { const n = parseFloat(s); return isNaN(n) ? 0 : n; };
  const extOf = (panel) => {
    const btn = panel.querySelector('#btn-resize');
    const m = btn && /\$find\('([^']+)'\)/.exec(btn.getAttribute('onclick') || '');
    let ext = null;
    try { ext = m && typeof window.$find === 'function' ? window.$find(m[1]) : null; } catch (e) { ext = null; }
    return ext && Array.isArray(ext._resizeWidthControls) ? ext : null;
  };

  function baseSize(panel, ext) {
    if (!panel.dataset.saohpBw) {
      const frame = panel.children[1];
      const w = frame ? num(frame.style.width) : 0, h = frame ? num(frame.style.height) : 0;
      panel.dataset.saohpBw = String(w > 300 ? w : (num(ext._width) + 21));
      panel.dataset.saohpBh = String(h > 300 ? h : 690);
    }
    return { w: num(panel.dataset.saohpBw), h: num(panel.dataset.saohpBh) };
  }

  function reflow(panel, ext) {
    const r = panel.getBoundingClientRect();
    if (!r.width) return;
    const b = baseSize(panel, ext);
    const dW = Math.round(r.width) - b.w, dH = Math.round(r.height) - b.h;
    const put = (list, prop, delta, clamp) => (list || []).forEach((a) => {
      const el = document.getElementById(a[0]);
      if (!el) return;
      let w = a[1] + delta;
      if (clamp && el.tagName === 'TABLE') {
        const cell = el.parentElement && el.parentElement.closest('td');
        const cw = cell ? cell.getBoundingClientRect().width : 0;
        if (cw > 100 && w > cw - 6) w = cw - 6;
      }
      const v = Math.round(w) + 'px';
      if (el.style[prop] !== v) el.style[prop] = v;
    });
    put(ext._resizeWidthControls, 'width', dW, true);
    put(ext._resizeWidthControls, 'width', dW, true);   // lần 2: ô của bảng cha đã đổi bề rộng ở lần 1
    put(ext._resizeHeightControls, 'height', dH, false);
    widenRightLabels(panel);
  }

  function widenRightLabels(panel) {
    const t = panel.querySelector('table[id$="formTablesplit"]');
    const row0 = t && t.rows[0];
    const c1 = row0 && row0.cells[1];
    const cell = t && t.closest('td');
    if (!c1 || !cell) return;
    if (!t.dataset.saohpW) { t.dataset.saohpW = String(num(t.style.width) || t.getBoundingClientRect().width); t.dataset.saohpC1 = String(num(c1.style.width) || c1.getBoundingClientRect().width); }
    const extra = Math.max(0, Math.min(80, Math.round(cell.getBoundingClientRect().width - 14 - num(t.dataset.saohpW))));
    const tw = Math.round(num(t.dataset.saohpW) + extra) + 'px', cw = Math.round(num(t.dataset.saohpC1) + extra) + 'px';
    if (t.style.width !== tw) t.style.width = tw;
    if (c1.style.width !== cw) c1.style.width = cw;
  }

  const totalsTable = (panel) => {
    const label = Array.prototype.find.call(panel.querySelectorAll('.FormContainer'), (e) => e.children.length === 0 && /^\s*Tổng cộng\s*$/.test(e.textContent) && hpVisible(e));
    return label ? label.closest('table') : null;
  };

  function fillHeight(panel, ext) {
    const hc = (ext._resizeHeightControls || [])[0];
    const body = hc && document.getElementById(hc[0]);
    if (!body || !hpVisible(body)) return;
    const grid = Array.prototype.find.call(body.querySelectorAll('.GridStyle'), hpVisible);
    const pane = grid && grid.closest('.ajax__tab_panel');
    if (!pane) return;
    const free = Math.round(body.getBoundingClientRect().bottom - pane.getBoundingClientRect().bottom - 14);
    if (Math.abs(free) < 3) return;
    const h = parseFloat(grid.style.height) || grid.getBoundingClientRect().height;
    grid.style.height = Math.max(60, Math.round(h + free)) + 'px';
  }

  function alignTotals(panel) {
    const tbl = totalsTable(panel);
    if (!tbl) return;
    const label = Array.prototype.find.call(tbl.querySelectorAll('.FormContainer'), (e) => e.children.length === 0 && /^\s*Tổng cộng\s*$/.test(e.textContent));
    const x0 = label.closest('td').getBoundingClientRect().left - 1;
    const cells = Array.prototype.filter.call(tbl.querySelectorAll('td'), (td) => td.getBoundingClientRect().width > 0 && td.getBoundingClientRect().left >= x0);
    const used = cells.filter((td) => {
      const inp = td.querySelector('input, select');
      return (inp && inp.getClientRects().length > 0) || td.textContent.trim();
    });
    if (!used.length) return;
    const edge = Math.max.apply(null, used.map((td) => td.getBoundingClientRect().right));
    const need = Math.round(tbl.getBoundingClientRect().right - 14 - edge);
    if (Math.abs(need) < 2) return;
    const shift = (num(tbl.dataset.saohpShift) + need);
    cells.forEach((td) => { td.style.position = 'relative'; td.style.left = shift + 'px'; });
    tbl.dataset.saohpShift = String(shift);
  }

  const ICON_CLOSE = '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>';
  const ICON_WIDEN = '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h16M8 8l-4 4 4 4M16 8l4 4-4 4"/></svg>';
  const ICON_NARROW = '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12h7M21 12h-7M7 8l3 4-3 4M17 8l-3 4 3 4"/></svg>';
  let handles = null;
  const topOf = (sel) => {
    let best = null, bz = -Infinity;
    Array.prototype.forEach.call(document.querySelectorAll(sel), (el) => {
      if (!hpVisible(el)) return;
      const z = parseInt(getComputedStyle(el).zIndex, 10) || 0;
      if (z >= bz) { best = el; bz = z; }
    });
    return best;
  };
  const activeDrawer = () => topOf('.UpdateDlgPanel.saohp-drawer');
  function closeDrawer(panel) {
    const btn = Array.prototype.find.call(panel.querySelectorAll('button, .btn-item'), (b) => hpVisible(b) && /^(dong|huy)$/.test(hpNorm(b.textContent)));
    if (btn) { btn.click(); return; }
    const x = panel.querySelector('.UpdateDlgTitle .btn-close');
    const t = x && (x.closest('.btn-form') || x);
    if (t) t.click();
  }
  window.__saohpCloseRecord = () => { const p = activeDrawer(); if (!p) return false; closeDrawer(p); return true; };
  function ensureHandles() {
    if (handles || !document.body) return;
    handles = hpEl('div', { id: 'saohp-handles' });
    const close = hpEl('button', { type: 'button', class: 'saohp-handle saohp-handle-close', title: 'Đóng (bấm ra ngoài cũng đóng)', 'aria-label': 'Đóng' });
    close.innerHTML = ICON_CLOSE;
    close.addEventListener('click', () => { const p = activeDrawer(); if (p) closeDrawer(p); });
    handles.appendChild(close);
    document.body.appendChild(handles);
  }
  function syncHandles(panel) {
    ensureHandles();
    if (panel) {
      const z = String((parseInt(getComputedStyle(panel).zIndex, 10) || 10005) + 1);
      if (handles.style.zIndex !== z) handles.style.zIndex = z;
    }
    handles.classList.toggle('on', !!panel);
  }

  const DIALOG_RULES = [
    { kind: 'filter', title: /^(dieu kien loc|loc\b|tim kiem|tim\b|tra cuu|chon\b|lua chon)/ },
    { kind: 'record', title: /^(xem|them|sua|chinh sua|ban sao|sao chep|tao moi)\b/ },
    { kind: 'filter', buttons: (b) => (b.nhan || b.chon || b.tim) && !(b.luu || b.sua || b.xoa || b.moi) },
    { kind: 'record', buttons: (b) => b.luu || (b.moi && b.sua) },
  ];
  function dialogInfo(panel) {
    const bar = panel.querySelector('.UpdateDlgTitle');
    let title = '';
    if (bar) { const c = bar.cloneNode(true); Array.prototype.forEach.call(c.querySelectorAll('.btn-header-form, .btn-form'), (n) => n.remove()); title = hpNorm(c.textContent); }
    const btn = {};
    Array.prototype.forEach.call(panel.querySelectorAll('button, .btn-item'), (b) => { if (hpVisible(b)) { const t = hpNorm(b.textContent); if (t) btn[t.replace(/\s+/g, '')] = true; } });
    let kind = 'other';
    for (let i = 0; i < DIALOG_RULES.length; i++) {
      const r = DIALOG_RULES[i];
      if ((r.title && r.title.test(title)) || (r.buttons && r.buttons(btn))) { kind = r.kind; break; }
    }
    return { title, kind, buttons: Object.keys(btn) };
  }
  if (window.saoHp) {
    window.saoHp.dialogs = () => Array.prototype.map.call(document.querySelectorAll('.UpdateDlgPanel'), (p) => {
      const i = dialogInfo(p);
      return { title: i.title, kind: i.kind, buttons: i.buttons.join(','), visible: hpVisible(p), drawer: p.classList.contains('saohp-drawer') };
    });
  }

  function process() {
    document.querySelectorAll('.UpdateDlgPanel').forEach((panel) => {
      const hasResize = !!panel.querySelector('#btn-resize');
      if (!hpVisible(panel)) { panel.classList.remove('saohp-drawer', 'saohp-drawer-wide', 'saohp-simple'); return; }
      if (dialogInfo(panel).kind !== 'record') { panel.classList.remove('saohp-drawer', 'saohp-drawer-wide', 'saohp-simple'); return; }
      if (!hasResize) {
        if (!panel.classList.contains('saohp-drawer')) { panel.classList.add('saohp-drawer', 'saohp-simple'); hpMark('DRAWER'); }
        return;
      }
      const ext = extOf(panel);
      if (!ext) return;
      if (!panel.classList.contains('saohp-drawer')) { baseSize(panel, ext); panel.classList.add('saohp-drawer'); hpMark('DRAWER'); }
      reflow(panel, ext);
      fillHeight(panel, ext);
      alignTotals(panel);
      const fl = panel.querySelector('.UpdateDlgFloor');
      if (fl) {
        const want = (fl.scrollHeight - fl.clientHeight) > 6 ? 'auto' : 'hidden';
        if (fl.style.overflowY !== want) fl.style.setProperty('overflow-y', want, 'important');
      }
    });
    syncHandles(activeDrawer());
    fixLookupLayout();
  }

  function fixLookupLayout() {
    Array.prototype.forEach.call(document.querySelectorAll('.modal-lookup-container'), (lk) => {
      if (!hpVisible(lk)) return;
      const hd = lk.querySelector('tr.lookup-headerbar > td.HeaderText');
      if (!hd) return;
      const h = Math.ceil(hd.getBoundingClientRect().height) + 'px';
      if (lk.style.getPropertyValue('--saohp-lk-title') !== h) lk.style.setProperty('--saohp-lk-title', h);
      const dv = lk.querySelector('.DataViewContainer'), fr = lk.querySelector('tr.header-filter-from');
      if (dv) {
        const key = [dv.offsetTop, dv.offsetLeft, dv.clientWidth, hd.offsetHeight + (fr ? fr.offsetHeight : 0)].join(',');
        if (lk.dataset.saohpLk !== key) {
          const k = key.split(',');
          lk.dataset.saohpLk = key;
          lk.style.setProperty('--saohp-lk-top', k[0] + 'px'); lk.style.setProperty('--saohp-lk-left', k[1] + 'px');
          lk.style.setProperty('--saohp-lk-w', k[2] + 'px'); lk.style.setProperty('--saohp-lk-hdr', k[3] + 'px');
        }
      }
      const row = lk.querySelector('tr.Row, tr.AlternatingRow');
      if (row) {
        let cols = 0; Array.prototype.forEach.call(row.children, (c) => { cols += c.colSpan || 1; });
        if (cols > hd.colSpan) hd.colSpan = cols;
      }
    });
  }

  const topLayer = () => topOf('.modal-lookup-container, .UpdateDlgPanel');
  function closeLookup(lk) {
    const x = lk.querySelector('tr.lookup-headerbar .btn-close') || lk.querySelector('.btn-close');
    const t = x && (x.closest('.btn-form') || x);
    if (t) t.click();
  }
  const outsideTop = (e) => {
    const t = e.target;
    if (!t || !t.closest || !t.closest('.ModalBackground') || t.closest('.saohp-confirm, .saohp-detail-handles, #saohp-handles')) return null;
    const top = topLayer();
    return top && !top.contains(t) ? top : null;
  };
  const isLookup = (el) => el.classList.contains('modal-lookup-container');
  document.addEventListener('mousedown', (e) => {
    const top = outsideTop(e);
    if (top && isLookup(top)) { e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation(); }
  }, true);
  document.addEventListener('click', (e) => {
    const top = outsideTop(e); if (!top) return;
    if (isLookup(top)) { e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation(); closeLookup(top); return; }
    if (top.classList.contains('saohp-drawer')) closeDrawer(top);
  }, true);

  let raf = 0;
  const soon = () => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; process(); }); };
  new MutationObserver(soon).observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ['style', 'class'] });
  window.addEventListener('resize', () => { soon(); setTimeout(process, 200); });
  hpEvery(300, process);   // SAO dựng lại bố cục sau khi dữ liệu tải xong → kiểm lại đều đặn khi hộp đang mở
}

const HP_ICON_X = '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>';
const HP_ICON_WIDE = '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h16M8 8l-4 4 4 4M16 8l4 4-4 4"/></svg>';
const HP_ICON_NARROW = '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12h7M21 12h-7M7 8l3 4-3 4M17 8l-3 4 3 4"/></svg>';
const HP_ICON_TAB = '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg>';
const HP_DETAIL_MAX_STACK = 3;   // tối đa 3 ngăn chồng trong cùng khung tổng (báo cáo → chi tiết → chứng từ …)
const hpDetails = {};   // tên khung → { close(force) }, để trang bên trong gọi đóng ngăn ngoài

function hpFrameDepth() {
  let n = 0, w = window;
  try { while (w !== w.parent) { n++; w = w.parent; } } catch (e) { /* khung khác nguồn: dừng đếm */ }
  return n;
}

function hpOpenDetailDrawer(spec) {
  if (hpOff('DETAIL') || !document.body) return false;
  if (/^saohp-detail-/.test(window.name || '')) {
    try { if (typeof window.parent.__saohpOpenDetail === 'function') return !!window.parent.__saohpOpenDetail(spec); } catch (e) { /* khung cha không nối được */ }
    return false;
  }
  const stacked = document.querySelectorAll('.saohp-detail:not(.closing)').length;
  if (stacked >= HP_DETAIL_MAX_STACK) return false;      // quá nhiều ngăn chồng: quay về mở tab
  const name = 'saohp-detail-' + Date.now().toString(36);
  const root = hpEl('div', { class: 'saohp-detail', role: 'dialog', 'aria-modal': 'true', 'aria-label': spec.title || 'Chi tiết' });
  const scrim = hpEl('div', { class: 'saohp-detail-scrim' });
  const panel = hpEl('div', { class: 'saohp-detail-panel' });
  const loading = hpEl('div', { class: 'saohp-detail-loading' }, 'Đang tải…');
  const frame = hpEl('iframe', { name, class: 'saohp-detail-frame', title: spec.title || 'Chi tiết' });
  panel.appendChild(loading); panel.appendChild(frame);
  const handles = hpEl('div', { class: 'saohp-detail-handles' });
  const mk = (title, html, cls) => { const b = hpEl('button', { type: 'button', class: 'saohp-handle ' + (cls || ''), title, 'aria-label': title }); b.innerHTML = html; handles.appendChild(b); return b; };
  const bClose = mk('Đóng (bấm ra ngoài cũng đóng)', HP_ICON_X, 'saohp-handle-close');
  const bTab = mk('Mở thành một tab SAO', HP_ICON_TAB);
  root.appendChild(scrim); root.appendChild(panel); root.appendChild(handles);
  root.style.zIndex = String(20000 + stacked * 10);      // ngăn mở sau luôn nằm trên ngăn mở trước
  document.body.appendChild(root);

  let closing = false, isReady = false;
  function close(force) {
    if (closing) return;
    if (!force) { try { if (frame.contentWindow.__saohpCloseRecord && frame.contentWindow.__saohpCloseRecord()) return; } catch (e) { /* khung chưa sẵn sàng */ } }
    closing = true; clearTimeout(readyTimer);
    delete hpDetails[name];
    root.classList.add('closing');          // trượt ra rồi mới gỡ, không biến mất đột ngột
    setTimeout(() => root.remove(), 190);
  }
  function ready() {
    if (isReady || closing) return; isReady = true; clearTimeout(readyTimer);
    root.classList.add('ready'); setTimeout(() => loading.remove(), 220);
  }
  const readyTimer = setTimeout(ready, 8000);
  hpDetails[name] = { close, ready };
  bClose.addEventListener('click', () => close(false));
  scrim.addEventListener('click', () => close(false));
  bTab.addEventListener('click', () => { close(true); if (spec.openAsTab) spec.openAsTab(); });

  if (spec.method === 'post') {
    const f2 = hpEl('form', { method: 'post', action: spec.action, target: name, style: 'display:none' });
    (spec.fields || []).forEach((p) => { const h = hpEl('input', { type: 'hidden', name: p[0] }); h.value = p[1]; f2.appendChild(h); });
    document.body.appendChild(f2);
    f2.submit();
    f2.remove();
  } else {
    frame.src = spec.action;
  }
  hpMark('DETAIL');
  console.info('[saoHp] DETAIL mở trong ngăn:', spec.title);
  return true;
}

function hpInitEmbedded() {
  if (hpOff('DETAIL') || !/^saohp-detail-/.test(window.name || '')) return;
  const html = document.documentElement;
  html.classList.add('saohp-embedded');
  const tell = (fn) => { try { window.parent[fn](window.name); } catch (e) { /* khung cha không nối được */ } };
  const file = (location.pathname.split('/').pop() || '');
  const expectsDialog = /[?&]query=/i.test(location.search) && !/^(query_|rpt_)/i.test(file);
  const t0 = Date.now();
  let seen = false, seenAt = 0, gone = 0, told = false, loadAt = document.readyState === 'complete' ? Date.now() : 0;
  if (!loadAt) window.addEventListener('load', () => { loadAt = Date.now(); });
  const sendReady = () => { if (!told) { told = true; tell('__saohpDetailReady'); } };
  if (!expectsDialog) {
    const go = () => setTimeout(sendReady, 150);
    if (document.readyState === 'complete') go(); else window.addEventListener('load', go);
  }
  hpEvery(100, () => {
    const open = Array.prototype.some.call(document.querySelectorAll('.UpdateDlgPanel.saohp-drawer'), hpVisible);
    if (open) {
      if (!seen) { seen = true; seenAt = Date.now(); }
      if (gone) { gone = 0; html.classList.remove('saohp-closing'); }
      if (!told && Date.now() - seenAt > 450) sendReady();      // hộp đã co giãn xong
      return;
    }
    if (!seen) { if (!told && ((loadAt && Date.now() - loadAt > 2500) || Date.now() - t0 > 6000)) sendReady(); return; }
    html.classList.add('saohp-closing');
    if (++gone >= 3) tell('__saohpDetailClose');
  });
}
window.__saohpOpenDetail = (spec) => hpOpenDetailDrawer(spec);
window.__saohpDetailClose = (name) => { const d = hpDetails[name]; if (d) d.close(true); };
window.__saohpDetailReady = (name) => { const d = hpDetails[name]; if (d) d.ready(); };

function hpInitVisual() {
  const h = document.documentElement;
  if (!hpOff('TOOLBAR')) h.classList.add('saohp-tb');
  if (!hpOff('COMPLETE')) h.classList.add('saohp-ac');
  if (!hpOff('TABS')) h.classList.add('saohp-tabs');   // hàng tab chức năng nổi bật nhất trang
  if (hpStore.get('round', true)) h.classList.add('saohp-round');
  window.saoHp.round = (on) => { hpStore.set('round', !!on); h.classList.toggle('saohp-round', !!on); return !!on; };
}

function hpInitSelectAll() {
  if (hpOff('SELALL')) return;
  const hook = () => {
    const orig = window['toggle$Grid'];
    if (typeof orig !== 'function' || orig.__saohp) return;
    const wrapped = function (el) {
      try {
        const cell = el && el.closest && el.closest('td,th');
        const ht = cell && cell.closest('table');
        const bodyTable = ht && ht.id && document.getElementById(ht.id.replace(/gridHeader$/, 'gridTable'));
        if (!cell || !bodyTable) return orig.apply(this, arguments);
        const idx = cell.cellIndex;
        const cbs = Array.prototype.map.call(bodyTable.rows, (r) => r.children[idx] && r.children[idx].querySelector('input[type="checkbox"]'))
          .filter((c) => c && !c.disabled && c.getClientRects().length);
        if (!cbs.length) return orig.apply(this, arguments);
        const target = !cbs.every((c) => c.checked);
        let ctl = null;
        try { ctl = window.$find && window.$find(bodyTable.id.replace(/_gridTable$/, '')); } catch (e) { ctl = null; }
        const api = ctl && typeof ctl._setItemValue === 'function' && ctl._fields && ctl._fields[idx - 1] && ctl._fields[idx - 1].Type === 'Boolean';
        const rows = Array.prototype.slice.call(bodyTable.rows);
        cbs.forEach((c) => {
          if (c.checked === target) return;
          let done = false;
          if (api) { try { ctl._setItemValue(rows.indexOf(c.closest('tr')) + 1, idx, target); done = (c.checked === target); } catch (e) { done = false; } }
          if (!done) {                                                              // dự phòng khi không có API: đặt .checked và, nếu ô đang lưu true/false dạng chữ, đặt luôn giá trị đó
            c.checked = target;
            if (/^(true|false)$/i.test(c.value)) c.value = c.value[0] === 'T' ? (target ? 'True' : 'False') : (target ? 'true' : 'false');
          }
        });
        hpMark('SELALL');
        return undefined;
      } catch (e) {
        console.warn('[saoHp] SELALL', e);
        return orig.apply(this, arguments);
      }
    };
    wrapped.__saohp = true;
    window['toggle$Grid'] = wrapped;
  };
  hpEvery(700, hook);   // hàm do trang định nghĩa sau khi script này chạy → dò lại đều đặn
}

function hpInitColumnSort() {
  if (hpOff('COLSORT')) return;
  let menu = null;
  const collator = new Intl.Collator('vi', { numeric: true, sensitivity: 'base' });
  const hide = () => { if (menu) menu.style.display = 'none'; };
  const ctlOf = (id) => { try { return window.$find && window.$find(id); } catch (e) { return null; } };
  const sortable = (ctl) => !!(ctl && ctl._fields && Array.isArray(ctl._rows) && typeof ctl._renderCustomize === 'function');

  function compareCells(a, b, dir) {
    const blank = (v) => v === null || v === undefined || (typeof v === 'string' && v.trim() === '');
    if (blank(a) || blank(b)) return blank(a) === blank(b) ? 0 : (blank(a) ? 1 : -1);
    let r;
    if (a instanceof Date && b instanceof Date) r = a.getTime() - b.getTime();
    else if (typeof a === 'number' && typeof b === 'number') r = a - b;
    else r = collator.compare(String(a).trim(), String(b).trim());
    return dir === 'desc' ? -r : r;
  }
  function sortRows(ctl) {
    const st = ctl.__saohpSort;
    if (!st || !Array.isArray(ctl._rows)) return;
    const idx = ctl._fields.findIndex((f) => f.Name === st.field);
    if (idx < 0) return;
    ctl._rows.sort((x, y) => compareCells(x[idx], y[idx], st.dir));
  }
  function hook(ctl) {
    if (ctl.__saohpHooked) return;
    ctl.__saohpHooked = true;
    ['_renderCustomize', '_render'].forEach((name) => {
      const orig = ctl[name];
      if (typeof orig !== 'function') return;
      ctl[name] = function () { try { sortRows(this); } catch (e) { /* vẽ như cũ */ } return orig.apply(this, arguments); };
    });
  }
  function redraw(ctl) {
    const keep = ctl._gridPageIndex;
    if (keep < 0) ctl._gridPageIndex = 0;
    try { ctl._renderCustomize(1); } finally { ctl._gridPageIndex = keep; }
  }

  function choose(ctlId, field, dir) {
    const ctl = ctlOf(ctlId);
    if (!sortable(ctl)) return;
    try {
      if (!dir) { ctl.__saohpSort = null; if (typeof ctl.sort === 'function') ctl.sort(''); hpMark('COLSORT'); return; }
      hook(ctl);
      ctl.__saohpSort = { field, dir };
      redraw(ctl);
      hpMark('COLSORT');
    } catch (e) { /* để SAO tự xử lý, không chặn thao tác gốc */ }
  }

  function show(span, ctlId, field) {
    if (!menu) { menu = hpEl('div', { id: 'saohp-sort-menu', role: 'menu' }); document.body.appendChild(menu); }
    menu.textContent = '';
    [['▲', 'Sắp xếp A → Z', 'asc'], ['▼', 'Sắp xếp Z → A', 'desc'], ['✕', 'Bỏ sắp xếp', '']].forEach(([icon, label, dir]) => {
      const b = hpEl('button', { type: 'button', role: 'menuitem' });
      b.appendChild(hpEl('i', {}, icon));
      b.appendChild(document.createTextNode(label));
      b.addEventListener('click', (ev) => { ev.preventDefault(); ev.stopPropagation(); hide(); choose(ctlId, field, dir); });
      menu.appendChild(b);
    });
    const ctl = ctlOf(ctlId);
    if (ctl && ctl._gridTotalRowCount > (ctl._rows || []).length) {
      menu.appendChild(hpEl('div', { class: 'saohp-sort-note' }, 'Chỉ sắp xếp trong trang đang hiện (' + ctl._rows.length + '/' + ctl._gridTotalRowCount + ' dòng).'));
    }
    const r = span.getBoundingClientRect();
    menu.style.display = 'block';
    menu.style.left = Math.max(4, Math.min(r.left, window.innerWidth - menu.offsetWidth - 6)) + 'px';
    menu.style.top = (r.bottom + 4) + 'px';
  }

  document.addEventListener('click', (ev) => {
    const span = ev.target.closest && ev.target.closest('.GridHeaderText');
    if (span) {
      const m = /^(.*)_HeaderText_(\w+)$/.exec(span.id || '');
      if (m && sortable(ctlOf(m[1]))) { ev.stopPropagation(); show(span, m[1], m[2]); return; }
    }
    if (menu && !menu.contains(ev.target)) hide();
  }, true);
  window.addEventListener('scroll', hide, true);
  document.addEventListener('keydown', (ev) => { if (ev.key === 'Escape') hide(); });

  hpEvery(1000, () => {
    document.querySelectorAll('.GridHeaderText[id*="_HeaderText_"]').forEach((span) => {
      const m = /^(.*)_HeaderText_(\w+)$/.exec(span.id);
      const ctl = m && ctlOf(m[1]);
      if (!sortable(ctl)) return;
      if (!span.dataset.saohpSortable) { span.dataset.saohpSortable = '1'; span.title = (span.title ? span.title + ' · ' : '') + 'Bấm để sắp xếp'; }
      const st = ctl.__saohpSort;
      const dir = st && st.field === m[2] ? st.dir : '';
      if ((span.dataset.saohpSort || '') !== dir) { if (dir) span.dataset.saohpSort = dir; else delete span.dataset.saohpSort; }
    });
  });
}

function hpInitHorizontalWheel() {
  if (hpOff('HWHEEL')) return;
  document.addEventListener('wheel', (ev) => {
    if (ev.ctrlKey) return; // Ctrl+lăn = phóng to trình duyệt
    const grid = ev.target.closest && ev.target.closest('[id$="_divGrid"], [id$="_divHeader"]');
    if (!grid) return;
    const horizontal = ev.shiftKey || Math.abs(ev.deltaX) > Math.abs(ev.deltaY);
    if (!horizontal) return;
    const root = grid.id.replace(/_div(Grid|Header)$/, '');
    const bar = document.getElementById(root + '_divFooter') ||
      Array.from(document.querySelectorAll('.FooterStyle')).find((e) => e.scrollWidth > e.clientWidth + 1 && e.offsetParent);
    if (!bar || bar.scrollWidth <= bar.clientWidth + 1) return;
    const d = Math.abs(ev.deltaX) > Math.abs(ev.deltaY) ? ev.deltaX : ev.deltaY;
    const before = bar.scrollLeft;
    bar.scrollLeft = before + d * (ev.deltaMode === 1 ? 16 : 1);
    if (bar.scrollLeft !== before) { ev.preventDefault(); hpMark('HWHEEL'); }
  }, { passive: false, capture: true });
}

function hpInitEscapeClose() {
  if (hpOff('ESCCLOSE')) return;

  const topEl = (sel) => {
    let best = null, bz = -Infinity;
    Array.prototype.forEach.call(document.querySelectorAll(sel), (el) => {
      if (!hpVisible(el)) return;
      const z = parseInt(getComputedStyle(el).zIndex, 10) || 0;
      if (z >= bz) { best = el; bz = z; }
    });
    return best;
  };
  const clickClose = (box) => {
    const btn = Array.prototype.find.call(box.querySelectorAll('button, .btn-item'), (b) => hpVisible(b) && /^(dong|huy)$/.test(hpNorm(b.textContent)));
    if (btn) { btn.click(); return true; }
    const x = box.querySelector('.UpdateDlgTitle .btn-close, tr.lookup-headerbar .btn-close, .btn-close');
    const t = x && (x.closest('.btn-form') || x);
    if (t) { t.click(); return true; }
    return false;
  };

  function closeTopLayer() {
    const detail = topEl('.saohp-detail:not(.closing)');
    if (detail) {
      const fr = detail.querySelector('iframe.saohp-detail-frame');
      const h = fr && typeof hpDetails !== 'undefined' ? hpDetails[fr.name] : null;
      if (h) { h.close(false); return true; }   // false = hỏi hộp chứng từ bên trong đóng theo đường Đóng/Hủy trước
    }
    const layer = topEl('.modal-lookup-container, .UpdateDlgPanel');
    if (layer && clickClose(layer)) return true;
    return false;
  }
  window.__saohpEscClose = closeTopLayer;

  const cellStart = new WeakMap();
  document.addEventListener('focusin', (e) => { if (e.target && e.target.classList && e.target.classList.contains('CellInput')) cellStart.set(e.target, e.target.value); }, true);
  const isEditable = (el) => {
    if (!el || !el.tagName) return false;
    if (el.isContentEditable) return true;
    if (el.classList.contains('CellInput') && cellStart.has(el)) return el.value !== cellStart.get(el);
    const t = el.tagName;
    if (t === 'TEXTAREA' || t === 'SELECT') return !el.disabled && !el.readOnly;
    return t === 'INPUT' && !/^(button|checkbox|radio|submit|reset|image)$/i.test(el.type) && !el.disabled && !el.readOnly;
  };

  document.addEventListener('keydown', (ev) => {
    if (ev.key !== 'Escape' || ev.defaultPrevented || ev.isComposing || ev.shiftKey || ev.ctrlKey || ev.altKey || ev.metaKey) return;
    if (document.querySelector('.saohp-dialog')) return;                                   // hộp xác nhận tự xử lý Esc
    const sm = document.getElementById('saohp-sort-menu');
    if (sm && sm.style.display !== 'none') return;                                          // menu sắp xếp tự đóng bằng Esc
    if (isEditable(ev.target)) { ev.target.blur(); return; }                                // Esc lần 1: chỉ rời ô nhập
    let done = closeTopLayer();
    if (!done && window.parent && window.parent !== window) {
      try { done = !!(window.parent.__saohpEscClose && window.parent.__saohpEscClose()); } catch (e) { /* khung cha khác nguồn */ }
    }
    if (done) { ev.preventDefault(); ev.stopPropagation(); hpMark('ESCCLOSE'); }
  }, true);
}

function hpInitLockedColumns() {
  if (hpOff('LOCKFIX')) return;
  let queued = false;
  function sync() {
    queued = false;
    document.querySelectorAll('.GridHeader').forEach((tr) => {
      Array.prototype.forEach.call(tr.children, (td) => {
        const hc = td.querySelector('.HeaderCellContainer');
        const fp = td.querySelector('.FilterPanel');
        if (!hc || !fp || !/absolute/.test(hc.style.cssText) || !/absolute/.test(fp.style.cssText)) return;
        if (fp.style.left !== hc.style.left) { fp.style.left = hc.style.left; hpMark('LOCKFIX'); }
      });
    });
  }
  function coverFooter() {
    document.querySelectorAll('.FooterStyle[id$="divFooter"]').forEach((f) => {
      const root = f.id.replace(/divFooter$/, '');
      const abs = Array.prototype.filter.call(document.querySelectorAll('[id^="' + root + '"] .GridHeader .HeaderCellContainer, #' + root.replace(/_$/, '') + ' .GridHeader .HeaderCellContainer'),
        (e) => /absolute/.test(e.style.cssText) && e.offsetWidth);
      let w = 0;
      if (abs.length) w = Math.max.apply(null, abs.map((e) => e.getBoundingClientRect().right)) - f.getBoundingClientRect().left;
      const v = w > 0 ? Math.round(w) + 'px' : '0px';
      if (f.style.getPropertyValue('--saohp-lockw') !== v) { f.style.setProperty('--saohp-lockw', v); hpMark('FOOTW'); }
    });
  }
  function alignHeaderWidth() {
    document.querySelectorAll('[id$="MainReport_divGrid"]').forEach((g) => {
      const h = document.getElementById(g.id.replace(/divGrid$/, 'divHeader'));
      if (!h || !g.clientWidth) return;
      const w = g.clientWidth + 'px';
      if (h.style.maxWidth !== w) { h.style.setProperty('max-width', w, 'important'); hpMark('HDRW'); }
    });
  }
  const queue = () => { if (!queued) { queued = true; requestAnimationFrame(() => { sync(); alignHeaderWidth(); coverFooter(); }); } };
  document.addEventListener('scroll', queue, true); // scroll không nổi bọt → bắt ở pha capture
  hpEvery(700, () => { sync(); alignHeaderWidth(); coverFooter(); }); // lần khóa/mở khóa/lọc lại, đổi cỡ cửa sổ
}

const HP_TREE_GRID_PAGES = [
  { name: 'BOQ1 – Kỹ thuật', path: /\/boq1\.aspx$/i, codeField: 'stt_goc', buttonField: 'stt_goc', levelField: '', collapse: true, levelFilter: false, edit: true, editKind: 'roman' },
  { name: 'Dự toán thi công BOQ2', path: /\/dutoanboq2\.aspx$/i, codeField: 'stt', buttonField: 'stt', levelField: 'cap_do', collapse: true, levelFilter: true, edit: true, editKind: 'numeric' },
  { name: 'Margin – Báo giá', path: /\/cn_margin\.aspx$/i, codeField: 'stt_goc', buttonField: 'stt', levelField: 'cap_do', collapse: true, levelFilter: true, edit: false, editKind: '' },
];

const HP_TREE_CODE = /^(?:[IVXLC]+|\d+)(?:\.\d+)*$/;
const hpTreeKind = (code) => (/^[IVXLC]/.test(code) ? 'roman' : 'numeric');

function hpTreeGridPage() {
  return HP_TREE_GRID_PAGES.find((p) => p.path.test(location.pathname)) || null;
}
const hpTreeOff = (name, legacy) => hpOff(name) || hpOff(legacy);

function hpTreeFieldCol(table, name) {
  try {
    const c = name && window.$find && window.$find(table.id.replace(/_gridTable$/, ''));
    const i = c && c._fields ? c._fields.findIndex((f) => f.Name === name) : -1;
    return i >= 0 ? i + 1 : -1;
  } catch (e) { return -1; }
}

function hpInitTreeGrid() {
  const cfg = hpTreeGridPage();
  if (!cfg || !cfg.collapse || hpTreeOff('TREEGRID', 'BOQTREE')) return;
  const st = { table: null, rows: [], codes: [], depth: [], kids: [], col: -1, btnCol: -1, capCol: -1, lvl1: false, lvlBtn: null, sig: '', collapsed: new Set(), bar: null, info: null, note: null, lvlBox: null, maxKidDepth: 0 };
  const bodyTable = () => document.querySelector('[id$="MainReport_gridTable"]');
  const cellVal = (td) => { const i = td && td.querySelector('input'); return String((i ? i.value : (td && td.textContent)) || '').trim(); };
  const ticked = (tr) => { const c = tr.querySelector('input[type="checkbox"]'); return !!(c && c.checked); };

  function read() {
    const t = bodyTable();
    if (!t || !t.rows.length) return null;
    const col = hpTreeFieldCol(t, cfg.codeField);
    if (col < 0) return null;                                              // lưới chưa dựng xong hoặc trang đổi cấu trúc: thử lại ở lần quét sau
    const btn = hpTreeFieldCol(t, cfg.buttonField);
    const rows = Array.prototype.slice.call(t.rows);
    const codes = rows.map((r) => { const v = cellVal(r.children[col]); return HP_TREE_CODE.test(v) ? v : ''; });
    return { t, rows, col, btnCol: btn > 0 ? btn : col, capCol: cfg.levelFilter ? hpTreeFieldCol(t, cfg.levelField) : -1, codes, sig: codes.length + '|' + codes.join(',') };
  }

  function build(m) {
    st.table = m.t; st.rows = m.rows; st.col = m.col; st.btnCol = m.btnCol; st.capCol = m.capCol; st.codes = m.codes; st.sig = m.sig;
    const n = m.rows.length;
    st.depth = m.codes.map((c) => (c ? c.split('.').length - 1 : 0));
    st.kids = m.codes.map((c, i) => !!c && i + 1 < n && m.codes[i + 1].indexOf(c + '.') === 0);
    st.maxKidDepth = 0; st.kids.forEach((k, i) => { if (k && st.depth[i] > st.maxKidDepth) st.maxKidDepth = st.depth[i]; });
    m.rows.forEach((tr, i) => {
      const td = tr.children[m.btnCol];
      if (!td) return;
      td.style.position = 'relative';
      const inp = td.querySelector('input'); if (inp && inp.style.paddingLeft !== '18px') inp.style.paddingLeft = '18px';
      let b = td.querySelector('.saohp-tg');
      if (st.kids[i]) {
        if (!b) { b = hpEl('button', { type: 'button', class: 'saohp-tg', 'data-code': m.codes[i] }); td.appendChild(b); }
        else b.dataset.code = m.codes[i];
      } else if (b) b.remove();
    });
    const alive = new Set(m.codes); st.collapsed.forEach((c) => { if (!alive.has(c)) st.collapsed.delete(c); });
    if (!m.t.dataset.saohpTree) {
      m.t.dataset.saohpTree = '1';
      m.t.addEventListener('mousedown', (e) => { if (e.target.closest && e.target.closest('.saohp-tg')) { e.preventDefault(); } }, true);
      m.t.addEventListener('click', (e) => {
        const b = e.target.closest && e.target.closest('.saohp-tg');
        if (!b) return;
        e.preventDefault(); e.stopPropagation();
        const c = b.dataset.code;
        if (st.collapsed.has(c)) st.collapsed.delete(c); else st.collapsed.add(c);
        apply();
      }, true);
    }
    ensureBar();
    hpMark('TREEGRID');
  }

  function apply() {
    const coll = st.collapsed; let stripe = 0, hiddenN = 0;
    st.rows.forEach((tr, i) => {
      const code = st.codes[i]; let hide = false;
      if (code && coll.size) {
        let p = code, k;
        while ((k = p.lastIndexOf('.')) > 0) { p = p.slice(0, k); if (coll.has(p)) { hide = true; break; } }
      }
      if (!hide && st.lvl1 && st.capCol > 0) { const lv = parseInt(cellVal(tr.children[st.capCol]), 10); if (lv > 1) hide = true; }
      if (hide) {
        if (tr.style.display !== 'none') tr.style.display = 'none';
        tr.dataset.saohpHide = '1'; hiddenN++;
      } else {
        if (tr.dataset.saohpHide) { tr.style.display = ''; delete tr.dataset.saohpHide; }
        tr.dataset.saohpStripe = String(stripe++ % 2);          // tô lại xen kẽ trắng/xanh nhạt cho các dòng đang hiện
      }
      const b = tr.children[st.btnCol] && tr.children[st.btnCol].querySelector('.saohp-tg');
      if (b) { const t = coll.has(code) ? '▸' : '▾'; if (b.textContent !== t) { b.textContent = t; b.title = coll.has(code) ? 'Mở nhóm ' + code : 'Thu gọn nhóm ' + code; } }
    });
    st.table.classList.toggle('saohp-tree-collapsed', coll.size > 0 || st.lvl1);
    if (st.lvlBtn) { st.lvlBtn.classList.toggle('on', st.lvl1); st.lvlBtn.setAttribute('aria-pressed', st.lvl1 ? 'true' : 'false'); }
    if (st.info) st.info.textContent = 'Đang hiện ' + (st.rows.length - hiddenN) + ' / ' + st.rows.length + ' dòng';
  }

  function levelTo(n) {       // thu gọn mọi nhóm sâu từ cấp n trở xuống → chỉ còn hiện tới cấp n
    st.collapsed.clear(); st.lvl1 = false;
    st.codes.forEach((c, i) => { if (st.kids[i] && st.depth[i] >= n) st.collapsed.add(c); });
    apply();
  }

  function ensureBar() {
    const hd = document.querySelector('[id$="MainReport_divHeader"]');
    if (!hd || !hd.parentNode) return;
    if (!st.bar || !st.bar.isConnected) {
      const bar = hpEl('div', { id: 'saohp-tree-bar', role: 'toolbar', 'aria-label': 'Gom nhóm theo mã STT' });
      st.bar = bar; st.lvlBox = hpEl('span', { class: 'saohp-tree-lvls' });
      const mk = (label, title, fn) => { const b = hpEl('button', { type: 'button', title }, label); b.addEventListener('click', fn); return b; };
      bar.appendChild(hpEl('b', {}, 'Gom nhóm:'));
      bar.appendChild(mk('Mở hết', 'Hiện mọi dòng', () => { st.collapsed.clear(); st.lvl1 = false; setNote(''); apply(); }));
      if (cfg.levelFilter) {
        st.lvlBtn = mk('Chỉ cấp độ 1', 'Chỉ hiện dòng nhóm gốc và dòng Cấp độ 1 (nơi nhập giá, số liệu chính); ẩn cấp độ 2 trở xuống. Bấm lần nữa để hiện lại', () => { st.lvl1 = !st.lvl1; setNote(''); apply(); });
        st.lvlBtn.className = 'saohp-tree-lvl1';
        bar.appendChild(st.lvlBtn);
      }
      bar.appendChild(st.lvlBox);
      st.info = hpEl('span', { class: 'saohp-tree-info' }); bar.appendChild(st.info);
      st.note = hpEl('div', { class: 'saohp-tree-note', role: 'status' }); bar.appendChild(st.note);
      hd.parentNode.insertBefore(bar, hd);
      st.mk = mk;
    }
    const want = Math.min(st.maxKidDepth, 3) + 1;
    if (st.lvlBox.children.length !== want) {
      st.lvlBox.textContent = '';
      for (let n = 0; n < want; n++) {
        st.lvlBox.appendChild(st.mk(n === 0 ? 'Chỉ nhóm gốc' : 'Đến cấp ' + n, n === 0 ? 'Chỉ hiện các dòng nhóm gốc (mã không có dấu chấm)' : 'Hiện tới cấp ' + n + ' (mã có ' + n + ' dấu chấm)', () => { setNote(''); levelTo(n); }));
      }
    }
  }
  const setNote = (s) => { if (st.note) st.note.textContent = s; };

  document.addEventListener('click', (e) => {
    const b = e.target.closest && e.target.closest('button, .item-toolbar, .btn-item, a');
    if (!b || hpNorm(b.textContent) !== 'xoa dong' || !(st.collapsed.size || st.lvl1)) return;
    const risky = st.rows.filter((tr) => tr.dataset.saohpHide && ticked(tr)).length;
    if (!risky) return;
    e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation();
    st.collapsed.clear(); st.lvl1 = false; apply();
    setNote('Có ' + risky + ' dòng đang được tick nằm trong nhóm đang ẩn. Đã mở rộng hết để bạn thấy. Kiểm tra rồi bấm "Xóa dòng" lại nếu đúng ý.');
  }, true);

  window.__saohpTree = {
    refresh(reveal) {
      const m = read(); if (!m) return;
      if (reveal) { let p = reveal, k; st.collapsed.delete(p); while ((k = p.lastIndexOf('.')) > 0) { p = p.slice(0, k); st.collapsed.delete(p); } st.lvl1 = false; }
      build(m); apply();
    },
  };

  hpEvery(800, () => {
    const m = read();
    if (!m) return;
    const stale = m.rows.length !== st.rows.length || m.rows.some((r, i) => r !== st.rows[i]);
    const missing = st.kids.some((k, i) => k && st.rows[i] && st.rows[i].children[st.btnCol] && !st.rows[i].children[st.btnCol].querySelector('.saohp-tg'));
    if (m.t !== st.table || m.sig !== st.sig || stale || missing || !st.bar || !st.bar.isConnected) { build(m); apply(); }
  });
}

function hpInitTreeGridEdit() {
  const cfg = hpTreeGridPage();
  if (!cfg || !cfg.edit || hpTreeOff('TREEEDIT', 'BOQMOVE')) return;
  const CODE = HP_TREE_CODE;
  const S = { t: null, ctl: null, ix: null, tools: null, row: -1, hideT: 0 };
  const depthOf = (c) => c.split('.').length - 1;
  const editable = (c) => !!c && (!cfg.editKind || cfg.editKind === 'any' || hpTreeKind(c) === cfg.editKind);   // vd BOQ2: dòng tiêu đề "I" không có nút
  const parentOf = (c) => (c.lastIndexOf('.') < 0 ? '' : c.slice(0, c.lastIndexOf('.')));
  const sibling = (a, b) => depthOf(a) === depthOf(b) && parentOf(a) === parentOf(b) && hpTreeKind(a) === hpTreeKind(b);

  function bind() {
    const t = document.querySelector('[id$="MainReport_gridTable"]');
    if (!t || !window.$find) return null;
    if (S.t === t && S.ctl) return S;
    const c = window.$find(t.id.replace(/_gridTable$/, ''));
    if (!c || !c._fields || !c._fields.length || !c._moveRow || !(c._appendRow || window.addNewRow)) return null;
    const ix = {}; c._fields.forEach((f, i) => { ix[f.Name] = i + 1; });
    if (!ix[cfg.codeField] || !ix[cfg.buttonField]) return null;
    S.t = t; S.ctl = c; S.ix = ix;
    if (!t.dataset.saohpMove) {
      t.dataset.saohpMove = '1';
      t.addEventListener('mouseover', onOver);
      t.addEventListener('mouseleave', () => { clearTimeout(S.hideT); S.hideT = setTimeout(hideTools, 250); });
    }
    return S;
  }

  const val = (r, name) => S.ctl._getItemValue(r, S.ix[name]);
  const setVal = (r, name, v) => { if (S.ix[name]) S.ctl._setItemValue(r, S.ix[name], v, true); };
  const readCodes = () => { const out = []; for (let r = 1; r <= S.ctl._rowCount; r++) { const v = String(val(r, cfg.codeField) || '').trim(); out.push(CODE.test(v) ? v : ''); } return out; };
  const commitEdit = () => { const a = document.activeElement; if (a && a.blur && a.tagName === 'INPUT') a.blur(); };
  const readOnly = () => { if (S.ctl._readOnly) return true; const tr = S.t && S.t.rows[0], td = tr && tr.children[S.ix[cfg.buttonField]], i = td && td.querySelector('input'); return !!(i && (i.readOnly || i.disabled)); };

  function ensureTools() {
    if (S.tools && S.tools.isConnected) return S.tools;
    const mk = (cls, label, title, fn) => { const b = hpEl('button', { type: 'button', class: cls, title }, label); b.addEventListener('mousedown', (e) => e.preventDefault()); b.addEventListener('click', (e) => { e.preventDefault(); e.stopPropagation(); fn(); }); return b; };
    const box = hpEl('div', { id: 'saohp-rowtools', role: 'toolbar', 'aria-label': 'Thêm dòng con / đổi vị trí' });
    box.appendChild(mk('saohp-rt-add', '+', 'Thêm dòng con ngay dưới nhóm này', () => act('add')));
    box.appendChild(mk('saohp-rt-up', '▲', 'Đưa lên (đổi chỗ với dòng cùng cấp phía trên, kèm dòng con)', () => act('up')));
    box.appendChild(mk('saohp-rt-down', '▼', 'Đưa xuống (đổi chỗ với dòng cùng cấp phía dưới, kèm dòng con)', () => act('down')));
    box.addEventListener('mouseenter', () => clearTimeout(S.hideT));
    box.addEventListener('mouseleave', () => { clearTimeout(S.hideT); S.hideT = setTimeout(hideTools, 250); });
    document.body.appendChild(box);
    S.tools = box;
    return box;
  }
  function hideTools() { if (S.tools) S.tools.style.display = 'none'; S.row = -1; }
  function onOver(e) {
    const tr = e.target.closest && e.target.closest('tr');
    if (!tr || !S.t || tr.parentNode.parentNode !== S.t || !bind() || readOnly()) return;
    const cell = tr.children[S.ix[cfg.buttonField]];
    if (!cell || !(e.target === cell || cell.contains(e.target))) {
      clearTimeout(S.hideT); S.hideT = setTimeout(hideTools, 250); return;
    }
    clearTimeout(S.hideT);
    const r = Array.prototype.indexOf.call(S.t.rows, tr) + 1;
    if (r < 1 || r === S.row) return;
    const code = String(val(r, cfg.codeField) || '').trim();
    if (!CODE.test(code) || !editable(code)) { hideTools(); return; }
    S.row = r;
    const box = ensureTools(), cr = cell.getBoundingClientRect();
    box.style.display = 'flex';
    box.style.left = Math.max(0, cr.right - box.offsetWidth - 2) + 'px';
    box.style.top = Math.round(cr.top + (cr.height - box.offsetHeight) / 2) + 'px';
  }

  const reverse = (a, b) => { for (; a < b; a++, b--) S.ctl._moveRow(a, b); };
  function swapBlocks(aS, aE, bS, bE) {       // khối A=[aS..aE] đứng trước khối B=[bS..bE] (liền kề) → B rồi A
    const lb = bE - bS + 1;
    reverse(aS, bE); reverse(aS, aS + lb - 1); reverse(aS + lb, bE);
  }
  function renumberSort(from, to) {
    if (!S.ix.sort_id || String(val(1, 'sort_id') || '') === '') return;
    for (let r = from; r <= to; r++) setVal(r, 'sort_id', r);
  }
  function recode(r, from, to) {              // đổi tiền tố mã của dòng r: from → to (chỉ cột mã)
    const old = String(val(r, cfg.codeField) || '').trim();
    if (old !== from && old.indexOf(from + '.') !== 0) return;      // khớp theo đoạn: I.1 không khớp I.10
    setVal(r, cfg.codeField, to + old.slice(from.length));          // chỉ cột STT mã; mọi cột khác đi theo dòng, không sửa
  }
  function flash(r) {
    const tr = S.t.rows[r - 1]; if (!tr) return;
    tr.classList.add('saohp-flash'); setTimeout(() => tr.classList.remove('saohp-flash'), 1600);
    try { tr.scrollIntoView({ block: 'nearest' }); } catch (e) { /* bỏ qua */ }
  }
  const refreshTree = (reveal) => { if (window.__saohpTree) window.__saohpTree.refresh(reveal); };
  const toast = (m) => { const old = document.getElementById('saohp-rt-toast'); if (old) old.remove(); const t = hpEl('div', { id: 'saohp-rt-toast', role: 'status' }, m); document.body.appendChild(t); setTimeout(() => t.remove(), 3500); };

  function blockEnd(codes, i) { let j = i; while (j + 1 < codes.length && codes[j + 1].indexOf(codes[i] + '.') === 0) j++; return j; }   // 0-based

  function act(kind) {
    if (!bind() || S.row < 1) return;
    commitEdit();
    const codes = readCodes(), i = S.row - 1, code = codes[i];
    if (!code || !editable(code)) return;
    try { kind === 'add' ? addChild(codes, i) : moveBlock(codes, i, kind === 'up' ? -1 : 1); }
    catch (e) { toast('Không thực hiện được: ' + (e && e.message ? e.message : e)); }
    hideTools();
  }

  function addChild(codes, i) {
    const P = codes[i], N = S.ctl._rowCount, j = blockEnd(codes, i);
    let max = 0;
    for (let k = i + 1; k <= j; k++) { const m = codes[k].slice(P.length + 1); if (codes[k].indexOf(P + '.') === 0 && /^\d+$/.test(m)) max = Math.max(max, +m); }
    const nc = P + '.' + (max + 1), T = j + 2;       // vị trí 1-based của dòng mới
    if (typeof window.addNewRow === 'function') window.addNewRow(S.ctl); else S.ctl._appendRow(null, true);
    if (S.ctl._rowCount !== N + 1) throw new Error('SAO không thêm được dòng');
    for (let k = N + 1; k > T; k--) S.ctl._moveRow(k, k - 1);
    setVal(T, cfg.codeField, nc);
    renumberSort(T, N + 1);
    refreshTree(nc);
    flash(T);
    try { const it = S.ctl._getItem(T, S.ix.ma_vt || S.ix.ten_vt); if (it && it.focus) it.focus(); } catch (e) { /* bỏ qua */ }
    toast('Đã thêm dòng ' + nc + '. Nhập thông tin rồi lưu như bình thường.');
  }

  function moveBlock(codes, i, dir) {
    const c = codes[i], d = depthOf(c), e = blockEnd(codes, i);
    let aS, aE, bS, bE, cA, cB;                       // A đứng trước B
    if (dir < 0) {
      let s = i - 1;
      while (s >= 0 && codes[s] && depthOf(codes[s]) > d) s--;
      if (s < 0 || !codes[s] || !sibling(codes[s], c)) { toast('Đã ở đầu nhóm, không đưa lên được nữa.'); return; }
      aS = s; aE = i - 1; bS = i; bE = e; cA = codes[s]; cB = c;
    } else {
      const n = e + 1;
      if (n >= codes.length || !codes[n] || !sibling(codes[n], c)) { toast('Đã ở cuối nhóm, không đưa xuống được nữa.'); return; }
      aS = i; aE = e; bS = n; bE = blockEnd(codes, n); cA = c; cB = codes[n];
    }
    const lb = bE - bS + 1;
    swapBlocks(aS + 1, aE + 1, bS + 1, bE + 1);       // sang 1-based
    for (let r = aS + 1; r < aS + 1 + lb; r++) recode(r, cB, cA);
    for (let r = aS + 1 + lb; r <= bE + 1; r++) recode(r, cA, cB);
    renumberSort(aS + 1, bE + 1);
    refreshTree();
    const mine = dir < 0 ? aS + 1 : aS + 1 + lb;      // vị trí mới của khối vừa bấm
    flash(mine);
    toast('Đã đổi chỗ ' + c + ' ↔ ' + (dir < 0 ? cA : cB) + ' (mã STT hoán đổi cho nhau).');
  }

  hpEvery(1000, () => { if (bind()) hpMark('TREEEDIT'); });
}

function hpInitRowView() {
  if (hpOff('ROWVIEW')) return;
  const viewBtn = () => Array.prototype.find.call(document.querySelectorAll('.toolbar-list .item-toolbar, .toolbar-list a, .toolbar-list button'),
    (b) => hpNorm(b.textContent) === 'xem' && b.getClientRects().length && !b.disabled && !/Disabled/.test(b.className));
  const firstCol = (tr) => Array.prototype.findIndex.call(tr.children,
    (c, i) => i > 0 && !/IndexCell/.test(c.className) && c.getClientRects().length && !c.querySelector('input[type="checkbox"]'));
  const cellOf = (e) => {
    const td = e.target && e.target.closest && e.target.closest('td');
    const tbl = td && td.closest('table[id$="gridTable"]');
    if (!tbl || tbl.closest('.UpdateDlgPanel, .modal-lookup-container')) return null;
    const tr = td.parentElement;
    return tr && td.cellIndex === firstCol(tr) ? td : null;
  };
  const panelOpen = () => Array.prototype.some.call(document.querySelectorAll('.UpdateDlgPanel'), (p) => p.getClientRects().length);

  document.addEventListener('mouseover', (e) => {
    if (!viewBtn()) return;
    const td = cellOf(e);
    if (td && !td.classList.contains('saohp-rowview')) { td.classList.add('saohp-rowview'); td.title = 'Bấm để xem chi tiết dòng này'; hpMark('ROWVIEW'); }
  });
  document.addEventListener('click', (e) => {
    if (e.button !== 0 || e.ctrlKey || e.shiftKey || e.altKey || e.metaKey) return;
    if (e.target.closest && e.target.closest('a, button, input[type="checkbox"], select')) return;
    const td = cellOf(e); if (!td) return;
    const btn = viewBtn(); if (!btn || panelOpen()) return;
    setTimeout(() => { if (!panelOpen()) btn.click(); }, 80);
  });
}

  hpAddStyle('saohp-style', HP_CSS);
  if (hpIsServerErrorPage()) { hpInitErrorPage(); return; }
  initShell();
  initPage();
  [hpInitShell, hpInitGrid, hpInitForm, hpInitReportFilter, hpInitPrintSearch, hpInitDrilldown, hpInitMenuScroll, hpInitHome, hpInitDrawer, hpInitEmbedded, hpInitVisual, hpInitSelectAll, hpInitColumnSort, hpInitHorizontalWheel, hpInitEscapeClose, hpInitLockedColumns, hpInitTreeGrid, hpInitTreeGridEdit, hpInitRowView].forEach((f) => {
    try { f(); } catch (e) { console.warn('[saoHp]', f.name, e); }
  });
  console.info('[SAO Hoàn chỉnh] 3.12.5 đã chạy ở ' + location.pathname);
})();
