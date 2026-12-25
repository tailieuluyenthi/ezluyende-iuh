/**
 * ============================================================================
 * CẤU HÌNH HỆ THỐNG WEB LUYỆN ĐỀ & THI THỬ (ExamHub)
 * ============================================================================
 * Hướng dẫn:
 * 1. Dán URL Web App (/exec) của Google Apps Script vào APPS_SCRIPT_URL.
 * 2. Điền tên tài khoản GitHub và tên repository để tự động quét file đề .html
 *    trong 2 thư mục LuyenTap/ và ThiThu/.
 *    (Nếu host trên *.github.io và để trống, web sẽ tự suy luận từ URL).
 */
window.CONFIG = {
  APP_NAME: "EZLUYENDE IUH",
  APP_TAGLINE: "Nền tảng ôn luyện & đánh giá năng lực trực tuyến — chấm điểm tức thì, lời giải chuẩn xác, vinh danh thành tích thực chất.",

  // Dán Web App URL (/exec) vào đây
  APPS_SCRIPT_URL: "https://script.google.com/macros/s/AKfycbwOI_m_Wmqb_UFa_urKglIeTA8z6e7kDexY3OU4pwxhfi9CmECvYx9UhGnnSxbzqEwD/exec",

  // Thông tin kho đề trực tuyến (nếu để trống sẽ tự suy luận khi host trên github.io)
  GITHUB_OWNER: "tailieuluyenthi",
  GITHUB_REPO: "ezluyende-iuh",
  GITHUB_BRANCH: "main",

  // Chuỗi salt cố định để băm SHA-256 mật khẩu trước khi gửi
  PASSWORD_SALT: "ExamHub_VN_2026_SecureSalt_#9482",

  // Xác thực khu vực Quản trị (SHA-256 của "ExamHub_Admin|<mat-khau>")
  ADMIN_SALT: "ExamHub_Admin",
  ADMIN_PASSWORD_HASH: "86e988013858d516607398b1d1f01d11e1f00bf1b208a6d465ac7b1d76b86485",

  // Giá trị dự phòng khi ngoại tuyến (sẽ tự động ghi đè theo cấu hình từ máy chủ)
  DEFAULT_POINT_SETTINGS: {
    point_system_enabled: "TRUE",
    cost_download_doc: "1",
    cost_unlock_practice: "2",
    cost_unlock_mock: "1",
    ref_signup_bonus: "5",
    ref_60m_bonus_referrer: "5",
    ref_60m_bonus_invitee: "5",
    point_shop_enabled: "FALSE",
    price_single_vnd: "2500",
    combo_points: "5",
    combo_price_vnd: "10000",
    monthly_reward_enabled: "TRUE",
    reward_top1_points: "10",
    reward_top2_points: "5",
    reward_top3_points: "3"
  },

  // Giới hạn dung lượng tài liệu đóng góp (MB)
  MAX_UPLOAD_MB: 15,

  // Danh sách ảnh linh vật trong thư mục images/ (bạn có thể tự thêm/bớt hoặc thay đổi tại đây)
  MASCOT_ROTATE_MS: 4200,
  MASCOT_IMAGES: [
    { src: "images/mascot-15-dua-top.jpg", caption: "Bứt phá điểm 10/10" },
    { src: "images/mascot-12-gau-ban-hoc.jpg", caption: "Tập trung luyện đề" },
    { src: "images/mascot-11-gau-10-diem.jpg", caption: "Mục tiêu 10/10 A+" },
    { src: "images/mascot-10-gau-cup.jpg", caption: "Chinh phục đỉnh cao" },
    { src: "images/mascot-07-cu-a-plus.jpg", caption: "Bí kíp đạt điểm A+" },
    { src: "images/mascot-08-tho-100.jpg", caption: "Hoàn thành 100%" },
    { src: "images/mascot-09-meo-ghi-chep.jpg", caption: "Ghi nhớ kiến thức" },
    { src: "images/mascot-06-shiba-cup.jpg", caption: "Vinh danh xuất sắc" },
    { src: "images/mascot-14-gau-cham-chi.jpg", caption: "Kiên trì ôn luyện" },
    { src: "images/mascot-13-bxh-top1.jpg", caption: "Bảng xếp hạng Top 1" },
    { src: "images/mascot-01-chia-khoa.jpg", caption: "Mở khóa tri thức" },
    { src: "images/mascot-02-qua-tang.jpg", caption: "Quà tặng mùa thi" },
    { src: "images/mascot-03-hoc-tap.jpg", caption: "Luyện đề trực tuyến" },
    { src: "images/mascot-04-chien-thang.svg", caption: "Chiến thắng kỳ thi" },
    { src: "images/mascot-05-doc-sach.svg", caption: "Ôn luyện mỗi ngày" }
  ],

  // Ảnh nổi bật cho từng chuyên mục (tự động dự phòng nếu thiếu file)
  SECTION_BANNERS: {
    practice: ["images/mascot-07-cu-a-plus.jpg", "images/mascot-09-meo-ghi-chep.jpg", "images/mascot-05-doc-sach.svg"],
    mock: ["images/mascot-14-gau-cham-chi.jpg", "images/mascot-12-gau-ban-hoc.jpg", "images/mascot-05-doc-sach.svg"],
    leaderboard: ["images/mascot-13-bxh-top1.jpg", "images/mascot-10-gau-cup.jpg", "images/mascot-04-chien-thang.svg"],
    contribute: ["images/mascot-08-tho-100.jpg", "images/mascot-02-qua-tang.jpg", "images/mascot-04-chien-thang.svg"]
  },

  // Danh mục đề mặc định (dự phòng khi chạy local hoặc chưa cấu hình GitHub API)
  FALLBACK_EXAMS: [
    {
      mode: "luyen_tap",
      subject_id: "toan-hoc",
      subject_name: "Toán học",
      icon: "📐",
      color: "#4F46E5",
      exam_id: "lt-toan-hoc-de-01-ham-so",
      exam_title: "Đề 01: Khảo sát & Cực trị Hàm số",
      file_path: "LuyenTap/toan-hoc/de-01-ham-so.html",
      question_count: 5,
      time_limit_min: 0
    },
    {
      mode: "luyen_tap",
      subject_id: "vat-ly",
      subject_name: "Vật lý",
      icon: "⚛️",
      color: "#0EA5E9",
      exam_id: "lt-vat-ly-de-01-dao-dong-co",
      exam_title: "Đề 01: Dao động điều hòa & Con lắc",
      file_path: "LuyenTap/vat-ly/de-01-dao-dong-co.html",
      question_count: 5,
      time_limit_min: 0
    },
    {
      mode: "thi_thu",
      subject_id: "toan-hoc",
      subject_name: "Toán học",
      icon: "📐",
      color: "#4F46E5",
      exam_id: "tt-toan-hoc-giua-ky-01",
      exam_title: "Thi thử Giữa kỳ I - Đề số 01",
      file_path: "ThiThu/toan-hoc/thi-thu-giua-ky-01.html",
      question_count: 5,
      time_limit_min: 15
    },
    {
      mode: "thi_thu",
      subject_id: "vat-ly",
      subject_name: "Vật lý",
      icon: "⚛️",
      color: "#0EA5E9",
      exam_id: "tt-vat-ly-chuong-01",
      exam_title: "Thi thử Chương 1: Dao động cơ",
      file_path: "ThiThu/vat-ly/thi-thu-chuong-01.html",
      question_count: 5,
      time_limit_min: 15
    }
  ]
};
