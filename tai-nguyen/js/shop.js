/* Trang đặt hàng shop.thanglong.cloud
   1. Nội dung tám ngành   2. Bảng ví dụ   3. Phiếu đặt   4. Biểu mẫu   5. Menu và thanh dưới điện thoại */
(function () {
  'use strict';
  const $ = (s, g) => (g || document).querySelector(s);
  const $$ = (s, g) => [...(g || document).querySelectorAll(s)];
  const H = window.HINH, tinh = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const tien = n => n.toLocaleString('vi-VN') + 'đ';
  const bt = (t, l = '') => `<svg class="bt ${l}" aria-hidden="true"><use href="#i-${t}"/></svg>`;

  /* =====================================================================
     1. NỘI DUNG TÁM NGÀNH, toàn bộ là ví dụ minh họa
     cn: cá nhân kinh doanh, dn: doanh nghiệp. Chỗ nào hai bên giống nhau thì viết một lần.
     a, b: hai lựa chọn trên điện thoại (mau: chấm màu, ds: chữ). s.a, s.b là lựa chọn đang bấm.
     ===================================================================== */
  const LOP = ['5 đến 7', '8 đến 10', '11 đến 13'];       // lớp vẽ theo tuổi, dùng ở ngành đào tạo
  const NGANH = {
    'thoi-trang': {
      ten: 'Thời trang', cho: 'Gõ tên tiệm của bạn', nen: '#ffc94f', khach: 'Chị Ngân', gio: [21, 47],
      luc: { cn: 'Khách hỏi size lúc bạn đang gói hàng', dn: 'Khách hỏi size khi cửa hàng đã tắt đèn' },
      mon: 'Áo dài gấm cổ tròn', gia: () => tien(690000), nut: 'Đặt hàng',
      a: { ten: 'Màu', mau: [['Đỏ son', '#b5152b'], ['Hồng đào', '#ec7f92'], ['Xanh cổ vịt', '#17756f'], ['Xanh chàm', '#27408a']] },
      b: { ten: 'Size', ds: ['S', 'M', 'L', 'XL'], san: 1 },
      hinh: (s, m) => H.aoDai(m),
      hoi: s => ['46 kg, cao 1m53', '52 kg, cao 1m58', '58 kg, cao 1m61', '64 kg, cao 1m63'][s.b] + ' thì mặc size gì em?',
      tra: 'Xem bảng size, kiểm hàng còn',
      dap: (s, a, b) => `Dạ chị mặc vừa size ${b} ạ. Màu ${a.toLowerCase()} còn hàng, chị cho em xin địa chỉ để ghi đơn nhé.`,
      chot: (s, a) => `Cho chị màu ${a.toLowerCase()}, giao về Cầu Giấy nhé.`,
      viec: {
        cn: ['Ghi đơn vào bảng tính, cộng sẵn phí giao', 'Nhắc bạn gói hàng trước chuyến lấy 9 giờ sáng', 'Soạn nháp bài đăng cho mẫu đang được hỏi nhiều'],
        dn: (s, a, b) => [`Kiểm kho, giữ một áo ${a.toLowerCase()} size ${b}`, 'Tạo hồ sơ khách, ghi nguồn là quảng cáo áo dài', 'Báo kế toán chờ khoản 690.000đ']
      },
      quyet: { cn: ['Đăng bài về mẫu áo dài đang được hỏi nhiều?', 'Đã duyệt. Bài lên lúc 8:00 sáng mai.'], dn: ['Giảm 5% cho khách hỏi mua 5 áo?', 'Đã duyệt. Báo giá mới đang gửi đi.'] },
      dong: (s, a, b) => [['Màu', a], ['Size', b], ['Thành tiền', tien(690000)]],
      tu: { cn: 'Video TikTok của bạn', dn: 'Quảng cáo áo dài' }, them: 'noi-dung', mau: ['ao-dai', 'Mở trang mẫu áo dài Tết']
    },
    'qua-tang': {
      ten: 'Quà tặng', cho: 'Gõ tên cửa hàng của bạn', nen: '#f7b1a4', khach: { cn: 'Anh Dũng', dn: 'Anh Dũng, phòng hành chính' }, gio: [10, 12],
      luc: { cn: 'Khách đặt giỏ Tết lúc bạn đang buộc nơ', dn: 'Khách đặt 30 giỏ Tết lúc xưởng đang đóng hàng' },
      mon: 'Giỏ quà Tết sum vầy', gia: s => tien([650000, 890000, 1250000][s.b]), nut: 'Đặt giỏ quà',
      a: { ten: 'Nơ', mau: [['Đỏ', '#c41b2e'], ['Vàng', '#f3b41b'], ['Xanh', '#1d6f5c']] },
      b: { ten: 'Cỡ giỏ', ds: ['Nhỏ', 'Vừa', 'Lớn'], san: 1 },
      hinh: (s, m) => H.gio(m, s.b),
      hoi: { cn: 'Gửi thẳng tới nhà mẹ anh, kèm thiệp được không em?', dn: 'Công ty anh lấy 30 giỏ, giao tới 30 địa chỉ được không?' },
      tra: { cn: 'Xem cách gói và giao của tiệm', dn: 'Xem giá lô, kiểm lịch giao' },
      dap: { cn: 'Dạ được ạ. Anh nhắn em lời chúc và địa chỉ của bác. Giỏ gửi đi không để giá.', dn: 'Dạ được ạ. Anh gửi em danh sách người nhận, em chia theo tuyến giao rồi soạn báo giá.' },
      chot: { cn: 'Em ghi giúp anh: Chúc mẹ năm mới khỏe, Tết này con về sớm.', dn: 'Anh gửi danh sách rồi, cần giao trước 23 tháng Chạp nhé.' },
      viec: {
        cn: ['Hỏi đủ địa chỉ, lời chúc và ngày giao', 'Gom các đơn giao cùng khu vào một chuyến', 'Hẹn nhắc bạn trước ngày giao một hôm'],
        dn: ['Soạn báo giá 30 giỏ theo bảng giá của bạn', 'Kiểm kho từng món, báo sớm món sắp hết', 'Chia 30 địa chỉ thành ba tuyến giao']
      },
      quyet: { cn: ['In tấm thiệp theo lời anh Dũng vừa gửi?', 'Đã duyệt. Thiệp nằm trong danh sách in sáng nay.'], dn: ['Giảm 8% cho đơn 30 giỏ này?', 'Đã duyệt. Báo giá đang gửi đi.'] },
      dong: (s, a, b) => s.ai === 'cn' ? [['Cỡ giỏ', b + ', nơ ' + a.toLowerCase()], ['Gửi tới', 'Nhà mẹ anh Dũng, kèm thiệp'], ['Thành tiền', tien([650000, 890000, 1250000][s.b])]] : [['Cỡ giỏ', b + ', nơ ' + a.toLowerCase()], ['Số lượng', '30 giỏ, 30 địa chỉ'], ['Tạm tính', tien([650000, 890000, 1250000][s.b] * 30)]],
      tu: { cn: 'Bài đăng giỏ quà Tết', dn: 'Quảng cáo quà doanh nghiệp' }, them: 'noi-dung', mau: ['qua-tet', 'Mở trang mẫu quà Tết']
    },
    'do-an': {
      ten: 'Đồ ăn', cho: 'Gõ tên bếp của bạn', nen: '#ffd9b0', khach: 'Chị Thảo', gio: [10, 25],
      luc: { cn: 'Khách đặt bánh lúc bạn đang đứng lò', dn: 'Khách đặt bánh lúc bếp vào giờ cao điểm' },
      mon: 'Bánh quy bơ hạt điều', gia: s => tien([95000, 180000, 340000][s.a]), nut: 'Đặt bánh',
      a: { ten: 'Hộp', ds: ['250 g', '500 g', '1 kg'], san: 1 },
      b: { ten: 'Giờ nhận', ds: ['11:00', '15:00', '19:00'], san: 1 },
      hinh: s => H.banh(s.a),
      hoi: () => 'Bánh để được bao lâu em? Nhà chị có bé ba tuổi.',
      tra: 'Xem công thức và hạn dùng',
      dap: () => 'Dạ hộp kín để được 14 ngày ạ. Bánh có bơ và hạt điều, bé dị ứng hạt thì chị tránh giúp em nhé.',
      chot: (s, a, b) => `Bé nhà chị ăn được. Cho chị một hộp ${a}, nhận lúc ${b}.`,
      viec: {
        cn: ['Trả lời theo đúng công thức của bạn', 'Cộng số bánh phải nướng cho từng giờ giao', 'Hẹn hai ngày sau hỏi thăm khách'],
        dn: ['Chuyển đơn vào bếp theo giờ nhận', 'Báo sớm nguyên liệu sắp hết, kèm số cần mua', 'Gom đơn giao cùng khu vào một chuyến']
      },
      quyet: { cn: (s, a, b) => [`Nướng thêm một mẻ trước ${b}?`, 'Đã duyệt. Khách đang chờ được báo ngay.'], dn: ['Đặt thêm 5 kg bơ, mai là hết?', 'Đã duyệt. Đơn mua đang gửi nhà cung cấp.'] },
      dong: (s, a, b) => [['Hộp', a], ['Nhận lúc', b], ['Thành tiền', tien([95000, 180000, 340000][s.a])]],
      tu: { cn: 'Bài đăng trên Fanpage', dn: 'Gian hàng trên mạng' }, them: 'noi-dung'
    },
    'lam-dep': {
      ten: 'Làm đẹp', cho: 'Gõ tên tiệm của bạn', nen: '#cfe6da', khach: 'Chị Hà', gio: [16, 8],
      luc: { cn: 'Khách xin giữ chỗ lúc tay bạn còn dính dầu gội', dn: 'Khách xin giữ chỗ lúc lễ tân đang tiếp người khác' },
      mon: 'Gội đầu dưỡng sinh 60 phút', gia: () => tien(250000), nut: 'Giữ chỗ',
      a: { ten: 'Mùi', ds: ['Bồ kết', 'Sả chanh', 'Hoa bưởi'], san: 2 },
      b: { ten: 'Giờ muốn tới', ds: ['9:00', '14:30', '19:00'], san: 2 },
      hinh: s => H.chau(s.a),
      hoi: s => ['Sáng mai', 'Chiều mai', 'Tối nay'][s.b] + ' còn chỗ không em? Chị đi hai người.',
      tra: 'Xem lịch hẹn, tìm giường trống',
      dap: (s, a, b) => `Dạ ${b} còn trống hai giường ạ. Em giữ tạm cho chị, lát nữa có người gọi xác nhận.`,
      chot: (s, a) => `Được em, cho chị mùi ${a.toLowerCase()} nhé.`,
      viec: {
        cn: ['Giữ chỗ tạm, không xếp trùng giờ', 'Hẹn nhắc khách trước giờ tới hai tiếng', 'Ghi lại mùi khách thích cho lần sau'],
        dn: ['Xếp khách theo giường và thợ đang rảnh', 'Hẹn nhắc khách trước giờ tới hai tiếng', 'Gom giờ làm của từng thợ vào bảng công']
      },
      quyet: { cn: (s, a, b) => [`Giữ hai giường lúc ${b} cho chị Hà?`, 'Đã duyệt. Tin xác nhận đang gửi cho khách.'], dn: ['Đổi ca tối nay giữa hai bạn thợ?', 'Đã duyệt. Lịch mới đã báo cho cả hai.'] },
      dong: (s, a, b) => [['Mùi', a], ['Giờ hẹn', b + (s.b === 2 ? ' tối nay' : ' ngày mai') + ', hai người'], ['Tạm tính', tien(500000)]],
      tu: { cn: 'Khách cũ giới thiệu', dn: 'Quảng cáo quanh khu phố' }, them: 'noi-dung'
    },
    'su-kien': {
      ten: 'Sự kiện', cho: 'Gõ nghệ danh của bạn', nen: s => ['#5a3a78', '#3a2a63', '#ffd9cc'][s.a], khach: 'Anh Khoa', gio: [19, 40],
      luc: { cn: 'Khách hỏi lịch lúc bạn đang cầm mic', dn: 'Khách hỏi lịch lúc ê-kíp đang chạy chương trình' },
      mon: 'MC dẫn chương trình', gia: () => 'Báo giá theo buổi', nut: 'Giữ ngày này',
      a: { ten: 'Chương trình', ds: ['Cưới', 'Công ty', 'Khai trương'], day: ['Đám cưới', 'Tiệc công ty', 'Khai trương'], san: 0 },
      b: { ten: 'Buổi', ds: ['Sáng', 'Trưa', 'Tối'], san: 2 },
      hinh: s => H.mc(s.a),
      hoi: (s, a, b) => `${b} thứ Bảy tuần sau bên mình còn trống không?`,
      tra: { cn: 'Dò lịch dẫn của bạn', dn: 'Dò lịch ê-kíp và thiết bị' },
      dap: (s, a, b) => `Dạ ${b.toLowerCase()} thứ Bảy còn trống ạ. Anh cho em xin địa điểm và số khách, em soạn báo giá gửi anh xem.`,
      chot: () => 'Nhà hàng ở Nguyễn Trãi, khoảng 200 khách nhé.',
      viec: {
        cn: ['Dò lịch, giữ tạm ngày khách hỏi', 'Soạn báo giá từ mức giá bạn đang dùng', 'Hẹn nhắc bạn gọi lại nếu hai ngày chưa chốt'],
        dn: ['Xếp người và thiết bị cho chương trình này', 'Phát hiện hai chương trình trùng bộ loa', 'Soạn hợp đồng theo mẫu của công ty']
      },
      quyet: { cn: ['Gửi báo giá này cho anh Khoa?', 'Đã duyệt. Báo giá đang gửi đi.'], dn: ['Thuê thêm một bộ loa vì trùng lịch?', 'Đã duyệt. Phiếu thuê đang gửi nhà cung cấp.'] },
      dong: (s, a, b) => [['Chương trình', a], ['Ngày', b + ' thứ Bảy tuần sau'], ['Giá', 'Nháp xong, chờ duyệt']],
      tu: { cn: 'Video bạn dẫn đám cưới', dn: 'Khách cũ giới thiệu' }, them: 'noi-dung', mau: ['mc', 'Mở trang mẫu MC sự kiện']
    },
    'dao-tao': {
      ten: 'Đào tạo', cho: 'Gõ tên lớp của bạn', nen: '#bfe0f2', khach: 'Chị Loan', gio: { cn: [9, 15], dn: [19, 20] },
      luc: { cn: 'Phụ huynh hỏi lớp lúc bạn đang dạy', dn: 'Phụ huynh hỏi lớp khi văn phòng đã về' },
      mon: 'Lớp vẽ thiếu nhi', gia: () => tien(600000) + ' một tháng', nut: 'Đăng ký học thử',
      a: { ten: 'Tuổi của bé', ds: ['6', '9', '12'], san: 1 },
      b: { ten: 'Ca học', ds: ['Tối T4', 'Sáng T7', 'Chiều CN'], day: ['Tối thứ Tư', 'Sáng thứ Bảy', 'Chiều Chủ nhật'], san: 1 },
      hinh: s => H.lopVe(s.a),
      hoi: (s, a) => `Con mình ${a} tuổi, chưa học vẽ bao giờ, vào lớp nào được?`,
      tra: 'Xem lớp theo tuổi, chỗ còn trống',
      dap: s => `Dạ bé vào lớp ${LOP[s.a]} tuổi ạ. Buổi học thử có sẵn giấy và màu, chị chỉ cần đưa bé tới.`,
      chot: (s, a, b) => `Cho bé học thử ${b[0].toLowerCase() + b.slice(1)} này nhé.`,
      viec: {
        cn: ['Xếp bé vào ca còn chỗ', 'Hẹn nhắc phụ huynh trước buổi học thử', 'Soạn nháp nhận xét sau mỗi buổi'],
        dn: ['Xếp bé vào ca còn chỗ, báo giáo viên', 'Soạn tin nhắc học phí đúng hạn, đúng giọng', 'Báo sớm lớp nào sắp đầy']
      },
      quyet: { cn: ['Gửi nhận xét buổi học thử cho chị Loan?', 'Đã duyệt. Tin nhắn đang gửi đi.'], dn: s => [`Mở thêm ca vì lớp ${LOP[s.a]} tuổi sắp đầy?`, 'Đã duyệt. Ca mới đang được xếp lịch.'] },
      dong: (s, a, b) => [['Lớp', LOP[s.a] + ' tuổi, học thử'], ['Ca học', b], ['Học phí', tien(600000) + ' một tháng']],
      tu: { cn: 'Nhóm phụ huynh', dn: 'Quảng cáo tuyển sinh' }, them: 'quang-cao'
    },
    'vat-tu': {
      ten: 'Vật tư', cho: 'Gõ tên kho hàng của bạn', nen: '#dfe6ee', khach: 'Anh Tín', gio: { cn: [14, 5], dn: [9, 30] },
      luc: { cn: 'Khách hỏi giá lô lúc bạn đang bốc hàng', dn: 'Khách hỏi giá lô lúc phòng kinh doanh đang họp' },
      mon: 'Pallet nhựa 1200 x 1000 mm', gia: () => 'Giá theo lô', nut: 'Hỏi giá lô này',
      a: { ten: 'Màu', mau: [['Xanh dương', '#2673e8'], ['Đen', '#343a44'], ['Đỏ', '#dc3a30'], ['Xanh lá', '#1f9d5b']] },
      b: { ten: 'Số lượng', ds: ['20 cái', '100 cái', '300 cái'], san: 1 },
      hinh: (s, m) => H.pallet(m, s.b),
      hoi: () => 'Kê hàng một tấn, dùng xe nâng thì loại này chịu được không em?',
      tra: 'Xem bảng tải trọng từng loại',
      dap: (s, a, b) => `Dạ được ạ, loại này chịu 1.200 kg khi xe nâng chở. Anh cho em nơi giao để tính giá lô ${b} nhé.`,
      chot: () => 'Giao về kho anh ở Bắc Ninh nhé.',
      viec: {
        cn: ['Hỏi đủ tải trọng, số lượng, nơi giao', 'Soạn báo giá theo bảng giá từng mức', 'Hẹn nhắc bạn gọi lại khách đang cân nhắc'],
        dn: (s, a, b) => [`Kiểm kho, giữ ${b} màu ${a.toLowerCase()}`, 'Xếp chuyến xe theo lịch giao trong tuần', 'Soạn tin nhắc khoản quá hạn, giọng nhẹ']
      },
      quyet: { cn: (s, a, b) => [`Gửi báo giá lô ${b} cho anh Tín?`, 'Đã duyệt. Báo giá đang gửi đi.'], dn: ['Cho khách quen nợ lô này 15 ngày?', 'Đã duyệt. Kế toán đã nhận hạn thu tiền.'] },
      dong: (s, a, b) => [['Số lượng', b + ', màu ' + a.toLowerCase()], ['Dùng cho', 'Hàng một tấn, có xe nâng'], ['Giá', 'Nháp xong, chờ duyệt']],
      tu: { cn: 'Tìm trên mạng', dn: 'Khách quen đặt lại' }, them: 'quang-cao', mau: ['pallet', 'Mở trang mẫu pallet nhựa']
    },
    'sua-chua': {
      ten: 'Sửa chữa', cho: 'Gõ tên đội thợ của bạn', nen: '#d4efe9', khach: 'Cô Hiền', gio: { cn: [11, 10], dn: [8, 20] },
      luc: { cn: 'Khách hẹn thợ lúc bạn đang ở nhà khách khác', dn: 'Khách hẹn thợ lúc tổng đài kín máy' },
      mon: 'Vệ sinh máy lạnh tại nhà', gia: s => tien([180000, 350000][s.a]) + ' một máy', nut: 'Hẹn thợ tới',
      a: { ten: 'Loại máy', ds: ['Treo tường', 'Âm trần'], san: 0 },
      b: { ten: 'Số máy', ds: ['1 máy', '2 máy', '3 máy'], san: 1 },
      hinh: s => H.mayLanh(s.a, s.b),
      hoi: () => 'Máy nhà cô chảy nước, chiều nay có thợ không cháu?',
      tra: 'Xem lịch thợ, tìm người gần nhất',
      dap: () => 'Dạ chiều nay thợ tới được lúc 15:30 ạ. Cô chụp giúp cháu chỗ chảy nước để thợ mang đúng đồ.',
      chot: () => 'Cô gửi ảnh rồi, nhà cô ở Thanh Xuân.',
      viec: {
        cn: ['Hỏi tình trạng máy, xin ảnh trước khi đi', 'Xếp việc theo đường đi trong ngày', 'Hẹn sáu tháng sau nhắc khách vệ sinh lại'],
        dn: ['Chia việc cho thợ gần nhà khách nhất', 'Hẹn báo khách khi thợ sắp tới', 'Mở lại hồ sơ máy từ lần sửa trước']
      },
      quyet: { cn: ['Nhận việc lúc 15:30, cách chỗ bạn 2 km?', 'Đã duyệt. Khách vừa được báo giờ thợ tới.'], dn: ['Báo khách thay tụ máy giá 350.000đ?', 'Đã duyệt. Thợ đang báo giá với khách.'] },
      dong: (s, a, b) => [['Máy', b + ' ' + a.toLowerCase()], ['Thợ tới', '15:30 chiều nay'], ['Tạm tính', tien([180000, 350000][s.a] * (s.b + 1))]],
      tu: { cn: 'Tìm thợ gần nhà', dn: 'Khách cũ gọi lại' }, them: 'quang-cao'
    }
  };

  /* Tên giải pháp, thứ tự như trên kệ. Sửa tên thì sửa cả thẻ giá trong index.html. */
  const GP = {
    'trang': 'Trang đặt hàng riêng', 'gian-hang': 'Gian hàng thương mại điện tử', 'agent': 'AI Agent riêng', 'crm': 'CRM có AI cho phòng ban',
    'crm-rieng': 'CRM riêng', 'noi-dung': 'Nội dung Fanpage, TikTok', 'quang-cao': 'Chạy quảng cáo', 'chien-luoc': 'Chiến lược thương hiệu'
  };
  /* Thẻ thứ ba trên bảng ví dụ đổi theo ngành và theo người xem */
  const THE_BA = { 'noi-dung': 'Để nhiều người biết tới bạn', 'quang-cao': 'Để người đang cần tìm thấy bạn', 'crm': 'Nơi giữ đơn và hồ sơ khách' };

  /* ---------- Trạng thái: giữ tạm trong tab đang mở, đóng tab là mất ---------- */
  const KHOA = 'tla-phieu-dat';
  const s = { ai: 'cn', nganh: 'thoi-trang', a: 0, b: 1, ten: '' };
  const gp = new Set();
  let duyetXong = '';
  try {
    const c = JSON.parse(sessionStorage.getItem(KHOA) || 'null');
    if (c && NGANH[c.nganh]) { s.ai = c.ai === 'dn' ? 'dn' : 'cn'; s.nganh = c.nganh; s.ten = String(c.ten || '').slice(0, 30); (c.gp || []).forEach(k => GP[k] && gp.add(k)); }
  } catch (_) { /* trình duyệt chặn lưu tạm thì thôi */ }
  const mang = new URLSearchParams(location.search);     // ?nganh=lam-dep&ai=dn mở thẳng một ngành
  if (NGANH[mang.get('nganh')]) s.nganh = mang.get('nganh');
  if (/^(cn|dn)$/.test(mang.get('ai') || '')) s.ai = mang.get('ai');
  const luu = () => { try { sessionStorage.setItem(KHOA, JSON.stringify({ ai: s.ai, nganh: s.nganh, ten: s.ten, gp: [...gp] })); } catch (_) {} };

  /* =====================================================================
     2. BẢNG VÍ DỤ
     ===================================================================== */
  const bang = $('[data-bang]'), o = Object.fromEntries($$('[data-v]', bang).map(e => [e.dataset.v, e])), cot = $('.ba-cot', bang);
  const chu = (n, x) => n[x].mau ? n[x].mau[s[x]][0] : (n[x].day || n[x].ds)[s[x]];
  const lay = (v, n) => { if (v && typeof v === 'object' && !Array.isArray(v) && ('cn' in v)) v = v[s.ai]; return typeof v === 'function' ? v(s, chu(n, 'a'), chu(n, 'b')) : v; };
  const gio = (n, them) => { const [h, p] = lay(n.gio, n), t = h * 60 + p + them; return Math.floor(t / 60) % 24 + ':' + String(t % 60).padStart(2, '0'); };

  function veLua(x) {
    const n = NGANH[s.nganh], d = n[x], hop = $(`[data-lua=${x}]`, bang), nhan = $('#dt-' + x);
    nhan.textContent = d.ten + ': '; const b = document.createElement('b'); b.textContent = chu(n, x); nhan.append(b);
    hop.classList.toggle('mau', !!d.mau);
    hop.replaceChildren(...(d.mau || d.ds).map((v, i) => {
      const e = document.createElement('button'); e.type = 'button'; e.setAttribute('role', 'radio'); e.setAttribute('aria-checked', i === s[x]); e.tabIndex = i === s[x] ? 0 : -1; e.dataset.i = i;
      if (d.mau) { e.style.background = v[1]; e.setAttribute('aria-label', v[0]); } else { e.textContent = v; if (d.day) e.setAttribute('aria-label', d.day[i]); }
      return e;
    }));
  }
  function veBang() {
    const n = NGANH[s.nganh], mau = n.a.mau ? n.a.mau[s.a][1] : '';
    o.luc.textContent = lay(n.luc, n); $$('[data-khach]', bang).forEach(e => { e.textContent = lay(n.khach, n).split(',')[0]; });
    o.mon.textContent = n.mon; o.gia.textContent = lay(n.gia, n); o.nut.textContent = n.nut;
    o.hinh.style.background = lay(n.nen, n); o.hinh.innerHTML = `<svg viewBox="-13 14 326 236" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${n.hinh(s, mau)}</svg>`;
    o.hinh.setAttribute('aria-label', [n.mon, n.a.ten + ' ' + chu(n, 'a'), n.b.ten + ' ' + chu(n, 'b')].join(', '));
    o.hoi.textContent = lay(n.hoi, n); o.tra.textContent = lay(n.tra, n); o.dap.textContent = lay(n.dap, n); o.chot.textContent = lay(n.chot, n);
    o.viec.innerHTML = lay(n.viec, n).map((v, i) => `<li><i>${bt('check')}</i><span>${v}</span><time>${gio(n, [1, 1, 3][i])}</time></li>`).join('');
    o.ai.textContent = s.ai === 'cn' ? 'Bạn quyết' : 'Người của bạn quyết';
    o.nguoi.textContent = lay(n.khach, n) + ', ' + gio(n, 1);
    const dong = [...lay(n.dong, n), ['Khách đến từ', lay(n.tu, n)], ['Đơn nằm ở', s.ai === 'cn' ? 'Điện thoại và bảng tính của bạn' : 'CRM, chị Mai phụ trách']];
    o.dong.innerHTML = dong.map(([a, b], i) => `<div><dt>${a}</dt><dd><span style="--k:${i}">${b}</span></dd></div>`).join('');
    duyetXong = ''; veDuyet();
    const m = n.mau; o.mau.hidden = !m;
    if (m) { $('span', o.mau).textContent = m[1]; o.mau.href = `mau/${m[0]}/index.html` + (s.ten.trim() ? '?shop=' + encodeURIComponent(s.ten.trim()) : ''); }
    const ba = $('[data-the-ba]'), k = s.ai === 'dn' ? 'crm' : n.them;
    ba.dataset.gp = k; $('b', ba).textContent = GP[k]; $('.chua', ba).textContent = THE_BA[k];
    $('[data-ten]').placeholder = s.ai === 'cn' ? n.cho : 'Gõ tên công ty của bạn';
    veThe();
  }
  function veDuyet() {
    const n = NGANH[s.nganh], q = lay(n.quyet, n), hop = $('[data-duyet]');
    o.cho.textContent = duyetXong ? (duyetXong === 'roi' ? (s.ai === 'cn' ? 'Bạn vừa duyệt' : 'Quản lý vừa duyệt') : 'Để lại đó') : (s.ai === 'cn' ? 'Chờ bạn quyết' : 'Chờ quản lý duyệt');
    o.quyet.textContent = !duyetXong ? q[0] : duyetXong === 'roi' ? q[1] : 'AI Agent chưa làm gì thêm, khi nào quyết thì bấm Duyệt.';
    $('[data-kq=roi]', hop).hidden = duyetXong === 'roi'; $('[data-kq=sau]', hop).hidden = !!duyetXong;
    $('div', hop).hidden = duyetXong === 'roi';
  }
  /* Cho đơn chạy lại từ trái sang phải */
  let hen;
  function chay(moi) {
    if (tinh) return;
    clearTimeout(hen); cot.classList.remove('chay'); $('.may-dt', cot).classList.toggle('moi', !!moi); void cot.offsetWidth;
    cot.classList.add('chay'); hen = setTimeout(() => cot.classList.remove('chay'), 4200);
  }
  function doiNganh(k, chayLuon) {
    s.nganh = k; s.a = NGANH[k].a.san || 0; s.b = NGANH[k].b.san || 0;
    veLua('a'); veLua('b'); veBang(); if (window.rongDoi) window.rongDoi(k);
    const f = $('[data-nganh-form]'); if (f && f.value !== 'khac') f.value = k;
    if (chayLuon) chay(true); luu(); veTin();
  }
  $('[data-chon]').addEventListener('change', e => {
    if (e.target.name === 'nganh') doiNganh(e.target.value, true);
    else { s.ai = e.target.value; veBang(); chay(false); luu(); veTin(); if (window.rongGon) window.rongGon(); }
  });
  $('[data-chon]').addEventListener('submit', e => e.preventDefault());
  /* Điện thoại: chạm vào một ngành thì rồng đổi vảy, rồi trang trượt xuống bảng ví dụ. Dùng bàn phím thì đứng yên. */
  $('[data-chon]').addEventListener('click', e => {
    if (e.target.name === 'nganh' && e.detail && innerWidth <= 860) setTimeout(() => $('#nganh').scrollIntoView({ behavior: tinh ? 'auto' : 'smooth', block: 'start' }), 650);
  });
  $$('[data-lua]', bang).forEach(hop => {
    const x = hop.dataset.lua;
    const bam = i => { s[x] = i; veLua(x); veBang(); hop.children[i].focus({ preventScroll: true }); };
    hop.addEventListener('click', e => { const b = e.target.closest('button'); if (b) bam(+b.dataset.i); });
    hop.addEventListener('keydown', e => {
      const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (!d) return;
      e.preventDefault(); bam((s[x] + d + hop.children.length) % hop.children.length);
    });
  });
  o.nut.addEventListener('click', () => { chay(false); if (innerWidth <= 700) { const c = $$('.cot', cot)[1]; scrollTo({ top: c.getBoundingClientRect().top + scrollY - 90, behavior: tinh ? 'auto' : 'smooth' }); } });
  $('[data-duyet]').addEventListener('click', e => {
    const b = e.target.closest('[data-kq]'); if (!b) return;
    duyetXong = b.dataset.kq; veDuyet(); if (duyetXong === 'sau') $('[data-kq=roi]').focus({ preventScroll: true });
  });
  const oTen = $('[data-ten]'), ct = $('#cong-ty'); let tuSuaTen = false;
  oTen.addEventListener('input', () => {
    s.ten = oTen.value; if (!tuSuaTen) ct.value = s.ten; luu(); veTin();
    const m = NGANH[s.nganh].mau; if (m) o.mau.href = `mau/${m[0]}/index.html` + (s.ten.trim() ? '?shop=' + encodeURIComponent(s.ten.trim()) : '');
  });
  ct.addEventListener('input', () => { tuSuaTen = true; veTin(); });

  /* Hình trên kệ */
  $$('[data-hinh]').forEach(e => { e.innerHTML = H.mon[e.dataset.hinh](); });

  /* =====================================================================
     3. PHIẾU ĐẶT: thẻ giá trên bảng, trên kệ và ô chọn trong biểu mẫu luôn khớp nhau
     ===================================================================== */
  const chonGP = $('[data-chon-gp]');
  Object.entries(GP).forEach(([k, t]) => {
    const l = document.createElement('label'), i = document.createElement('input'); i.type = 'checkbox'; i.value = k; l.append(i, t); chonGP.append(l);
  });
  function veThe() {
    $$('.the').forEach(b => b.setAttribute('aria-pressed', gp.has(b.dataset.gp)));
    $$('input', chonGP).forEach(i => { i.checked = gp.has(i.value); });
    $$('[data-so]').forEach(e => { e.textContent = gp.size; });
    $$('[data-so-doc]').forEach(e => { e.textContent = gp.size ? `, có ${gp.size} giải pháp` : ', chưa có giải pháp nào'; });
    $('[data-chon-ghi]').textContent = !gp.size ? 'Chưa chọn cũng được, chúng tôi hỏi thêm khi gọi lại.' : gp.has('trang') ? (gp.size > 1 ? 'Trang đặt hàng riêng 3,5 triệu đồng trọn gói. Phần còn lại có báo giá sau buổi tư vấn đầu tiên.' : 'Trang đặt hàng riêng 3,5 triệu đồng trọn gói, bản nháp sau 24 giờ, ưng rồi mới cọc.') : 'Bạn nhận bản mô tả công việc kèm báo giá sau buổi tư vấn đầu tiên.';
    const t = $('[data-them=trang]'); if (t) t.textContent = gp.has('trang') ? 'Đã có trong phiếu, điền nốt thông tin' : 'Cho trang đặt hàng vào phiếu';
  }
  const nay = () => $$('[data-so]').forEach(e => { e.classList.remove('nay'); void e.offsetWidth; e.classList.add('nay'); });
  /* Một chiếc vảy bay từ thẻ giá lên nút Phiếu đặt */
  function bay(tu) {
    const dich = $$('[data-so]').find(e => e.getClientRects().length); if (tinh || !dich || !tu.animate) return nay();
    const a = tu.getBoundingClientRect(), b = dich.getBoundingClientRect(), v = document.createElement('i'); v.className = 'vay-bay'; document.body.append(v);
    const x0 = a.left + a.width / 2 - 13, y0 = a.top + a.height / 2 - 13, x1 = b.left + b.width / 2 - 13, y1 = b.top + b.height / 2 - 13, cong = Math.min(120, Math.abs(y1 - y0) * .3 + 40);
    v.animate([{ transform: `translate(${x0}px,${y0}px) rotate(0) scale(1.3)` }, { transform: `translate(${(x0 + x1) / 2 - cong}px,${(y0 + y1) / 2}px) rotate(200deg) scale(1.1)`, offset: .5 }, { transform: `translate(${x1}px,${y1}px) rotate(360deg) scale(.7)` }], { duration: 620, easing: 'cubic-bezier(.45,.05,.4,1)' }).onfinish = () => { v.remove(); nay(); };
  }
  function doiGP(k, co, tu) { if (co) gp.add(k); else gp.delete(k); veThe(); luu(); veTin(); if (co && tu) bay(tu); else nay(); }
  document.addEventListener('click', e => { const b = e.target.closest('.the'); if (b) doiGP(b.dataset.gp, !gp.has(b.dataset.gp), $('i', b)); });
  chonGP.addEventListener('change', e => doiGP(e.target.value, e.target.checked));
  const toi = (el, tieuDiem) => { el.scrollIntoView({ behavior: tinh ? 'auto' : 'smooth', block: 'start' }); if (tieuDiem) tieuDiem.focus({ preventScroll: true }); };
  $('[data-them=trang]').addEventListener('click', e => { if (gp.has('trang')) toi($('#lien-he'), $('#ho-ten')); else doiGP('trang', true, e.currentTarget); });
  $('[data-nganh-khac]').addEventListener('click', () => { $('[data-nganh-form]').value = 'khac'; veTin(); });

  /* =====================================================================
     4. BIỂU MẪU: gửi vào cùng bảng khách với thanglong.cloud, hoặc soạn sẵn lời nhắn Messenger
     ===================================================================== */
  const NHAN = 'https://script.google.com/macros/s/AKfycbzrtWrH6so1yaohTSBFiU-20SzV8h-Z6U39BuxjCplxhpi_c2PDAk6shx5LUXZRlw-9/exec';
  const f = $('[data-bieu-mau]'), kq = $('.ket-qua', f), ten = $('#ho-ten'), sdt = $('#dien-thoai'), dy = $('#dong-y'), viec = $('#loi-nhan'), nganhF = $('[data-nganh-form]'), mess = $$('[data-messenger]');
  const tenNganh = () => nganhF.options[nganhF.selectedIndex].text, dsGP = () => Object.keys(GP).filter(k => gp.has(k)).map(k => GP[k]);
  const aiChu = () => s.ai === 'cn' ? 'cá nhân kinh doanh' : 'doanh nghiệp';
  function loiNhan() {
    const d = dsGP(), h = viec.value.trim(), c = ct.value.trim();
    return [`Chào Thăng Long Agency, tôi là ${ten.value.trim() || aiChu()}${ten.value.trim() ? ', ' + aiChu() : ''}${c ? ', ' + c : ''}.`, `Ngành: ${tenNganh()}.`, d.length ? `Tôi muốn đặt: ${d.join('; ')}.` : 'Tôi muốn hỏi nên giao việc nào cho AI Agent trước.', h ? 'Việc đang cần: ' + h : '', sdt.value.trim() ? 'Số điện thoại: ' + sdt.value.trim() : ''].filter(Boolean).join('\n');
  }
  function veTin() { const u = 'https://m.me/web.thanglong.agency?text=' + encodeURIComponent(loiNhan()); mess.forEach(a => { a.href = u; }); }
  f.addEventListener('input', veTin); nganhF.addEventListener('change', veTin);

  const bao = (e, t) => { const l = e.closest('.o-nhap').querySelector('.loi'); l.textContent = t; l.hidden = !t; e.classList.toggle('sai', !!t); e.setAttribute('aria-invalid', !!t); return !t; };
  const xetTen = () => bao(ten, ten.value.trim() ? '' : 'Bạn cho chúng tôi biết tên để tiện xưng hô nhé.');
  const xetSdt = () => bao(sdt, /^(0\d{9}|\+?84\d{9})$/.test(sdt.value.replace(/[\s.\-()]/g, '')) ? '' : 'Số điện thoại cần đủ 10 số, bắt đầu bằng 0.');
  const xetDy = () => bao(dy, dy.checked ? '' : 'Bạn tích vào ô này để chúng tôi được phép gọi lại.');
  ten.addEventListener('blur', () => ten.value && xetTen()); sdt.addEventListener('blur', () => sdt.value && xetSdt());
  [[ten, xetTen], [sdt, xetSdt]].forEach(([e, x]) => e.addEventListener('input', () => e.classList.contains('sai') && x()));
  dy.addEventListener('change', () => dy.classList.contains('sai') && xetDy());
  const noi = (t, tot) => { kq.textContent = t; kq.hidden = false; kq.classList.toggle('tot', !!tot); };

  mess.forEach(a => a.addEventListener('click', () => {
    if (navigator.clipboard) navigator.clipboard.writeText(loiNhan()).then(() => { if (f.contains(a)) noi('Lời nhắn đã chép sẵn. Nếu khung chat còn trống, bạn dán vào rồi gửi.', true); }, () => {});
  }));
  f.addEventListener('submit', async e => {
    e.preventDefault();
    const a = xetTen(), b = xetSdt(), c = xetDy();
    if (!a) return ten.focus(); if (!b) return sdt.focus(); if (!c) return dy.focus();
    const d = dsGP(), nut = $('button[type=submit]', f), h = viec.value.trim();
    const goi = new URLSearchParams({
      'ho-ten': ten.value.trim(), 'dien-thoai': sdt.value.trim(), 'cong-ty': ct.value.trim(),
      'phong-ban': d.length ? d[0] + (d.length > 1 ? ` và ${d.length - 1} giải pháp khác` : '') : 'Chưa rõ',
      'noi-dung-viec': [`Khách là ${aiChu()}, ngành ${tenNganh()}.`, d.length ? 'Muốn đặt: ' + d.join('; ') + '.' : 'Chưa chọn giải pháp.', h].filter(Boolean).join('\n'),
      'trang': 'Trang đặt hàng', 'dong-y': 'Có', 'trang-web': $('#trang-web').value
    });
    nut.disabled = true; nut.textContent = 'Đang gửi...'; kq.hidden = true;
    const dung = new AbortController(), chan = setTimeout(() => dung.abort(), 30000);
    try {
      const r = await fetch(NHAN, { method: 'POST', body: goi, signal: dung.signal });
      const t = await r.text(); let tra = {}; try { tra = JSON.parse(t) || {}; } catch (_) { /* nơi nhận không trả lời theo mẫu */ }
      if (!r.ok || tra.ok !== true) throw 0;
      noi('Đã nhận phiếu đặt. Chúng tôi sẽ gọi lại theo số ' + sdt.value.trim() + '.', true);
      f.reset(); gp.clear(); s.ten = ''; oTen.value = ''; tuSuaTen = false; nganhF.value = s.nganh; veThe(); luu(); veTin();
    } catch (_) { noi('Chưa gửi được, có thể do mạng. Bạn gọi giúp chúng tôi số 096 929 49 15 hoặc bấm Gửi qua Messenger.'); }
    clearTimeout(chan); nut.disabled = false; nut.textContent = 'Gửi phiếu đặt';
  });

  /* =====================================================================
     5. MENU VÀ THANH DƯỚI ĐIỆN THOẠI
     ===================================================================== */
  const nutDT = $('.menu-nut'), bangDT = $('#menu-dien-thoai');
  const moMenu = co => { nutDT.setAttribute('aria-expanded', co); $('.an', nutDT).textContent = co ? 'Đóng menu' : 'Mở menu'; bangDT.hidden = !co; document.body.style.overflow = co ? 'hidden' : ''; };
  nutDT.addEventListener('click', () => moMenu(bangDT.hidden));
  $$('a', $('.dau')).forEach(a => a.addEventListener('click', () => moMenu(false)));
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !bangDT.hidden) { moMenu(false); nutDT.focus(); } });
  matchMedia('(min-width:1101px)').addEventListener('change', () => moMenu(false));
  $$('[data-nam]').forEach(e => { e.textContent = new Date().getFullYear(); });
  const thanh = $('[data-thanh]');
  if ('IntersectionObserver' in window) {
    let quaDau = false, trongForm = false; const xet = () => { thanh.hidden = !quaDau || trongForm; };
    new IntersectionObserver(k => { quaDau = !k[0].isIntersecting && k[0].boundingClientRect.top < 0; xet(); }, { rootMargin: '-110px 0px 0px' }).observe($('.mo-dau'));
    new IntersectionObserver(k => { trongForm = k[0].isIntersecting; xet(); }).observe($('#lien-he'));
  }

  /* ---------- Bắt đầu ---------- */
  $(`[name=ai][value=${s.ai}]`).checked = true; $(`[name=nganh][value=${s.nganh}]`).checked = true;
  oTen.value = s.ten; ct.value = s.ten;
  doiNganh(s.nganh, false);
})();
