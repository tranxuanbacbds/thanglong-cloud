/* Menu "Trang khác": mở, đóng bảng dẫn sang các trang còn lại của Thăng Long Agency.
   Năm trang dịch vụ dùng chung file này. Sửa ở nguon/trang-khac/ rồi chạy nguon/cong-cu/gan-link-cheo.js. */
(() => {
  'use strict';
  const nut = document.querySelector('.menu-tk'), bang = document.getElementById('trang-khac');
  if (!nut || !bang) return;
  const dau = nut.closest('.dau');
  const mo = co => { nut.setAttribute('aria-expanded', co); bang.hidden = !co; };
  nut.addEventListener('click', () => mo(bang.hidden));
  // bấm ra ngoài, bấm một link bất kỳ trên đầu trang, hoặc đi phím Tab ra khỏi đầu trang thì đóng lại
  document.addEventListener('click', e => { if (!bang.hidden && (!dau.contains(e.target) || e.target.closest('a'))) mo(false); });
  dau.addEventListener('focusout', e => { if (!bang.hidden && e.relatedTarget && !dau.contains(e.relatedTarget)) mo(false); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !bang.hidden) { mo(false); nut.focus(); } });
  // thu hẹp cửa sổ tới cỡ dùng menu điện thoại thì nút này ẩn đi, bảng cũng phải ẩn theo
  addEventListener('resize', () => { if (!bang.hidden && !nut.offsetWidth) mo(false); });
  // bấm nút Quay lại của trình duyệt: trang cũ hiện lại nguyên trạng, nên đóng bảng
  addEventListener('pageshow', () => mo(false));
})();
