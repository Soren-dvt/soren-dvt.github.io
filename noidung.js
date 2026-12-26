/* ============================================================
   FILE NỘI DUNG PORTFOLIO - CHỈ CẦN SỬA FILE NÀY

   Cách sửa:
   - Chỉ sửa chữ nằm giữa hai dấu ngoặc kép "..."
   - Giữ nguyên dấu phẩy, dấu ngoặc { } [ ] ở cuối mỗi dòng
   - Muốn thêm một mục: chép nguyên khối { ... }, dán xuống dưới rồi sửa chữ
   - Mục để trống "" hoặc [] sẽ tự ẩn trên trang
   ============================================================ */

window.NOI_DUNG = {

  /* ---------- 1. THÔNG TIN CHUNG ---------- */
  ten: "Đoàn Văn Tâm",
  anhChanDung: "anh/chan-dung.png",
  fileCV: "",                       // Ví dụ: "cv/DoanVanTam-CV.pdf". Để trống thì ẩn nút Tải CV
  capNhat: "12/2026",

  /* ---------- 2. PHẦN MỞ ĐẦU ---------- */
  moDau: {
    logo: "Tâm",
    loiChao: "Hello, I'm Tâm!",
    tenHaiDong: ["Đoàn", "Văn Tâm"],
    chucDanh: "Digital Marketing Specialist · Paid Media & TikTok Shop",
    gioiThieu: "Mình chạy quảng cáo Facebook, TikTok, GMV Max và tự dựng luôn video cho camp. Tại NEVI, mình đưa một TikTok Shop từ 0 lên 300 đơn/ngày. Hiện tại mình scale Facebook Ads 5 tỷ doanh thu mỗi tháng, chi phí giữ dưới 18%.",
    bangChu: "Đọc phễu tới đơn · Scale bằng số liệu",

    /* Các thẻ bay quanh ảnh chân dung.
       - icon: ads, bag, live, play, tag, shop, chart
       - mau: vang, cam, xanh, ngoc, trang
       - Muốn thẻ là ảnh thật (bìa video, bài đăng): thêm anh: "anh/ten-anh.jpg"   */
    the: [
      { so: "5 tỷ", moTa: "doanh thu/tháng Facebook Ads", icon: "ads", mau: "vang" },
      { so: "300", moTa: "đơn/ngày TikTok Shop", icon: "bag", mau: "ngoc" },
      { so: "500tr+", moTa: "GMV livestream Coca-Cola", icon: "live", mau: "cam" },
      { so: "100K+", moTa: "lượt xem video TikTok", icon: "play", mau: "trang" },
      { so: "15", moTa: "gian hàng đang vận hành", icon: "shop", mau: "xanh" },
      { so: "1,9tr", moTa: "giá trị đơn trung bình", icon: "tag", mau: "vang" },
      { so: "40tr", moTa: "doanh thu dự án tốt nghiệp", icon: "chart", mau: "ngoc" }
    ]
  },

  /* ---------- 3. DẢI SỐ LIỆU ---------- */
  soLieu: [
    { so: "2+", moTa: "năm Digital Marketing" },
    { so: "<15%", moTa: "chi phí quảng cáo / doanh thu tại NEVI" },
    { so: "300", moTa: "đơn/ngày, TikTok Shop xây từ 0" },
    { so: "15", moTa: "gian hàng TikTok Shop đang vận hành" }
  ],

  /* ---------- 4. GIỚI THIỆU ---------- */
  gioiThieu: {
    the: {
      chucDanh: "Digital Marketing Specialist",
      tuNgay: "Từ 03/2026",
      nhanSoLon: "Doanh thu Facebook Ads mình scale mỗi tháng",
      soLon: "5 tỷ",
      donVi: "VND",
      ghiChu: "Chi phí quảng cáo giữ dưới 18% doanh thu",
      baBuoc: ["Test creative", "Đọc phễu tới đơn", "Scale có kiểm soát"],
      oNho: [
        { nhan: "Nền tảng", so: "4", chiTiet: "Facebook · TikTok · GMV Max · TikTok Shop" },
        { nhan: "Ngành hàng đã chạy", so: "4", chiTiet: "Bán lẻ · Thời trang · FMCG · Gia dụng" }
      ]
    },
    tieuDe: "Creative kéo khách tới,",
    tieuDeNhan: "con số quyết định có tăng tiền hay không.",
    doanVan: "Mình bắt đầu từ viết kịch bản và dựng video ngắn, rồi chuyển sang chạy quảng cáo và vận hành sàn. Vì tự làm được cả creative lẫn đọc số, mình test nhanh, biết video nào ra đơn, lúc nào nên tắt và lúc nào nên tăng ngân sách.",
    nguyenTac: [
      { ten: "Mục tiêu là đơn có lãi", moTa: "Đặt KPI theo chi phí trên doanh thu và CPA tối đa, không dừng ở giá mess hay CTR." },
      { ten: "Đọc phễu tới cuối", moTa: "Click, mở chat, tin nhắn, data, đơn. Biết phễu rơi ở bước nào để sửa đúng chỗ." },
      { ten: "Tự làm creative", moTa: "Viết kịch bản, dựng video, làm việc với KOC, nên test nhiều góc mà không phải chờ." },
      { ten: "Báo cáo rõ ràng", moTa: "Số liệu tự cập nhật trên Google Sheets, Looker Studio, kèm đề xuất cụ thể." }
    ]
  },

  /* ---------- 5. NĂNG LỰC ---------- */
  nangLuc: [
    { ten: "Chiến lược và chạy Paid Media", moTa: "Lên cấu trúc chiến dịch, phân bổ ngân sách, test và scale theo mục tiêu doanh thu.",
      kyNang: ["Facebook Ads, TikTok Ads", "GMV Max cho TikTok Shop", "Test audience và creative", "Phân bổ ngân sách theo KPI", "Quy tắc tắt và scale camp", "Chiến dịch Tin nhắn, Chuyển đổi"] },
    { ten: "Vận hành TikTok Shop và sàn", moTa: "Xây và vận hành gian hàng từ catalog đến đơn hàng, chạy campaign và livestream của sàn.",
      kyNang: ["15 gian hàng TikTok Shop", "Xây shop từ con số 0", "SEO và tối ưu listing", "Tồn kho, xử lý đơn", "Livestream bán hàng", "Shopee, Tiki, Sendo"] },
    { ten: "Đo lường và tự động hóa báo cáo", moTa: "Gom số từ Meta Ads và các file nguồn về một chỗ, tự cập nhật mỗi ngày để quyết định nhanh.",
      kyNang: ["Google Sheets, Looker Studio", "Apps Script kéo số Meta Ads", "Đọc phễu click tới đơn", "ROAS, CPA, CPL, ME/RE", "Báo cáo ngày, tuần, tháng", "Ứng dụng Claude vào phân tích"] },
    { ten: "Creative và video ngắn", moTa: "Tự lên ý tưởng, viết kịch bản và dựng video quảng cáo, làm việc với KOC, dùng AI để làm nhanh hơn.",
      kyNang: ["Kịch bản hook 3 giây đầu", "Dựng video ngắn", "Video quảng cáo cùng KOC", "Thiết kế hình ảnh, thumbnail", "Video bằng AI", "Test nhiều góc nội dung"] }
  ],

  /* ---------- 6. CASE STUDY (dự án) ---------- */
  caseStudy: [
    { nhom: "Toshiko Việt Nam · Bán lẻ toàn quốc", ten: "Scale Facebook Ads có lãi", thoiGian: "03/2026 – nay · Digital Marketing Specialist",
      so: [{ nhan: "Doanh thu / tháng", gia: "5 tỷ VND" }, { nhan: "Chi phí QC / doanh thu", gia: "<18%" }],
      boiCanh: "Thương hiệu bán lẻ toàn quốc cần tăng doanh số qua quảng cáo đa kênh và hệ thống gian hàng TikTok Shop.",
      viecLam: ["Lên chiến lược, chạy Facebook Ads, TikTok Ads, GMV Max", "Vận hành 15 gian hàng TikTok Shop", "Phân tích ROAS, CPA, CPL để phân bổ ngân sách", "Tự động hóa báo cáo KPI hằng ngày bằng Apps Script và Looker Studio"] },

    { nhom: "NEVI Group · Thời trang trung niên", ten: "Xây TikTok Shop từ con số 0", thoiGian: "03/2025 – 12/2025 · Digital Marketing Executive",
      so: [{ nhan: "Đơn / ngày", gia: "300" }, { nhan: "Chi phí QC / doanh thu", gia: "<15%" }],
      boiCanh: "Thương hiệu thời trang cho khách trung niên bắt đầu bán trên TikTok Shop, chưa có gian hàng và số liệu.",
      viecLam: ["Test và chọn sản phẩm thắng, sau đó scale ngân sách", "Setup catalog, SEO sản phẩm, quy trình xử lý đơn", "Dẫn dắt nội dung Facebook, TikTok; đưa AI vào sản xuất video", "Doanh thu 5 tỷ VND/quý trên Meta và TikTok"] },

    { nhom: "HV Group · Sản phẩm giá trị cao", ten: "Giữ đều đơn hàng giá trị cao", thoiGian: "10/2024 – 01/2025 · Digital Marketing Fresher",
      so: [{ nhan: "Đơn / ngày", gia: "50" }, { nhan: "Giá trị đơn trung bình", gia: "1,9 triệu" }],
      boiCanh: "Sản phẩm giá trị đơn cao, bán qua TikTok Ads và TikTok Shop.",
      viecLam: ["Nghiên cứu xu hướng, viết kịch bản, dựng video TikTok", "Quản lý ngân sách TikTok Ads theo CTR và tỷ lệ xem", "Vận hành gian hàng: đăng sản phẩm, tồn kho, hiệu suất", "Video đạt hơn 100K lượt xem"] },

    { nhom: "WE PRO · FMCG trên sàn", ten: "Livestream gian hàng Coca-Cola", thoiGian: "05/2024 – 07/2024 · E-commerce Intern",
      so: [{ nhan: "GMV chiến dịch", gia: "500 triệu+" }, { nhan: "Sàn vận hành", gia: "3" }],
      boiCanh: "Gian hàng chính hãng Coca-Cola trên TikTok Shop, Tiki, Sendo trong mùa chiến dịch tháng 6/2024.",
      viecLam: ["Vận hành gian hàng, tối ưu listing và tồn kho", "Hỗ trợ triển khai chiến dịch của sàn", "Setup livestream, ghim sản phẩm, chỉnh giá theo thời gian thực"] },

    { nhom: "Dự án FPT Polytechnic · Phụ kiện thời trang", ten: "Website và quảng cáo từ đầu", thoiGian: "2024 · Dự án tốt nghiệp",
      so: [{ nhan: "Doanh thu dự án", gia: "40 triệu" }, { nhan: "Kênh", gia: "4" }],
      boiCanh: "Dự án tự xây kênh bán phụ kiện thời trang trên website, Shopee, Fanpage và TikTok.",
      viecLam: ["Xây website bán hàng, tối ưu giao diện", "Chạy quảng cáo về website và quảng cáo nội sàn Shopee", "Lên ý tưởng, viết copy và lịch đăng Fanpage, TikTok"] }
  ],
  ghiChuCase: "Số liệu lấy từ báo cáo nội bộ tại từng công ty, đã làm tròn.",

  /* ---------- 7. ẢNH DASHBOARD, BÁO CÁO (đang trống nên tự ẩn) ----------
     Mẫu: { anh: "anh/dashboard-1.jpg", moTa: "Báo cáo KPI hằng ngày" }          */
  hinhAnh: [],

  /* ---------- 8. VIDEO ĐÃ LÀM (đang trống nên tự ẩn) ----------
     Mẫu: { ten: "Video KOC", link: "https://...", anhBia: "anh/video-1.jpg", ketQua: "100K lượt xem" }   */
  video: [],

  /* ---------- 9. CÁCH LÀM ---------- */
  cachLam: [
    { ten: "Hiểu sản phẩm", moTa: "Tìm insight, góc nội dung và điểm khác biệt so với đối thủ.", viDu: "Đọc thư viện quảng cáo của đối thủ trước khi viết kịch bản." },
    { ten: "Test nhanh", moTa: "3–4 góc nội dung, mỗi góc vài creative, ngân sách nhỏ có ngưỡng tắt rõ.", viDu: "Tắt mẫu khi đã chi gấp 1,5 lần CPA tối đa mà chưa ra đơn." },
    { ten: "Đọc phễu", moTa: "CPM, CTR, click, mở chat, tin nhắn, data, đơn.", viDu: "Mess rẻ nhưng ít data thì sửa kịch bản inbox, không đổi target." },
    { ten: "Sửa đúng chỗ", moTa: "Creative, target, vị trí hiển thị, kịch bản inbox hoặc trang đích.", viDu: "Tắt Reels, giữ Feed khi Reels tốn hơn nhiều lần mà không ra mess." },
    { ten: "Scale có kiểm soát", moTa: "Tăng ngân sách từng bậc, giữ chi phí trên doanh thu trong ngưỡng.", viDu: "Tăng 20–25% khi CPA đạt 3 ngày liền, cách nhau ít nhất 2 ngày." }
  ],

  /* ---------- 10. KINH NGHIỆM (mới nhất để trên cùng) ---------- */
  kinhNghiem: [
    { tu: "03/2026", den: "Hiện tại", logo: "TSK", congTy: "Toshiko Việt Nam", viTri: "Digital Marketing Specialist",
      moTa: "Chạy và scale Facebook Ads, TikTok Ads, GMV Max; vận hành 15 gian hàng TikTok Shop; tự động hóa báo cáo KPI.", the: ["Paid Media", "TikTok Shop", "Apps Script", "Video ngắn"] },
    { tu: "03/2025", den: "12/2025", logo: "NEVI", congTy: "NEVI Group", viTri: "Digital Marketing Executive",
      moTa: "Test sản phẩm, scale ngân sách, xây TikTok Shop từ 0 lên 300 đơn/ngày, dẫn dắt nội dung Facebook và TikTok.", the: ["Budget Scaling", "A/B Testing", "E-commerce"] },
    { tu: "10/2024", den: "01/2025", logo: "HV", congTy: "HV Group", viTri: "Digital Marketing Fresher",
      moTa: "Viết kịch bản, dựng video TikTok, quản lý ngân sách TikTok Ads và vận hành gian hàng.", the: ["TikTok Ads", "Content", "Video"] },
    { tu: "05/2024", den: "07/2024", logo: "WE", congTy: "WE PRO", viTri: "E-commerce Intern",
      moTa: "Vận hành gian hàng chính hãng Coca-Cola trên TikTok Shop, Tiki, Sendo; hỗ trợ livestream.", the: ["Vận hành sàn", "Livestream"] },
    { tu: "08/2022", den: "12/2024", logo: "FPT", congTy: "FPT Polytechnic HCM", viTri: "Digital Marketing, GPA 3,4",
      moTa: "Hoàn thành chương trình đúng tiến độ, dự án tốt nghiệp đạt doanh thu 40 triệu.", the: ["Học vấn"] }
  ],

  /* ---------- 11. CHỨNG CHỈ (đang trống nên tự ẩn) ----------
     Mẫu: { ten: "Meta Certified", noiCap: "Meta", nam: "2026", link: "" }        */
  chungChi: [],

  /* ---------- 12. LIÊN HỆ ---------- */
  lienHe: {
    tieuDe: "Cần người chạy quảng cáo ra đơn cho thương hiệu?",
    moTa: "Mình nhận vị trí Performance Marketing, Digital Marketing và dự án freelance về Facebook Ads, TikTok Ads, vận hành TikTok Shop.",
    dienThoai: "0392 962 877",
    email: "tamdoan1692004@gmail.com",
    linkedin: "https://www.linkedin.com/in/doan-van-tam-085736317/"
  }
};
