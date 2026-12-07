import {
  BadgeConfig,
  GameQuestion,
  LessonReviewNote,
  StageConfig,
} from '../types/game';

export const CURRICULUM_META = {
  subject: 'Tin học',
  grade: 'Lớp 10',
  educationLevel: 'Trung học phổ thông (THPT)',
  textbook: 'Kết nối tri thức với cuộc sống (Định hướng Tin học ứng dụng)',
  examScope: 'Ôn tập cuối học kì I',
  lessonNumbers: [1, 2, 7, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25],
  totalLessons: 13,
  totalStages: 5,
};

export const STAGES: StageConfig[] = [
  {
    id: 1,
    code: 'Chặng 01',
    title: 'Trạm Dữ Liệu & Thế Giới Số',
    subtitle: 'Thông tin, đơn vị đo dữ liệu, thiết bị thông minh & thiết bị số',
    lessons: [1, 2, 7],
    lessonSummary: 'Bài 1 · Bài 2 · Bài 7',
    badgeId: 'badge_stage_1',
    badgeName: 'Kỹ Sư Dữ Liệu',
    badgeDescription: 'Chinh phục nền tảng thông tin, IoT/AI và an toàn thiết bị số',
    accentColor: '#2563EB',
    mapPosition: { x: 110, y: 310 },
    companionIntro:
      'Chào mừng tới Trạm Dữ Liệu Số! Hãy khởi động bằng cách nắm chắc đơn vị bit/byte/KB/GB, vai trò của IoT/AI và kỹ năng dùng thiết bị số an toàn.',
  },
  {
    id: 2,
    code: 'Chặng 02',
    title: 'Cổng Khởi Hành Python',
    subtitle: 'Ngôn ngữ bậc cao, biến, lệnh gán & vào ra đơn giản',
    lessons: [16, 17, 18],
    lessonSummary: 'Bài 16 · Bài 17 · Bài 18',
    badgeId: 'badge_stage_2',
    badgeName: 'Nhà Thám Hiểm Lệnh',
    badgeDescription: 'Làm chủ IDLE, kiểu dữ liệu, phép toán và lệnh input/print',
    accentColor: '#0284C7',
    mapPosition: { x: 280, y: 155 },
    companionIntro:
      'Cánh cổng Python đã mở! Chú ý phân biệt chữ hoa – chữ thường, kiểu dữ liệu trả về của input() và phép chia nguyên //, chia lấy dư % nhé!',
  },
  {
    id: 3,
    code: 'Chặng 03',
    title: 'Mê Cung Rẽ Nhánh & Vòng Lặp',
    subtitle: 'Cấu trúc if – elif – else, vòng lặp for và vòng lặp while',
    lessons: [19, 20, 21],
    lessonSummary: 'Bài 19 · Bài 20 · Bài 21',
    badgeId: 'badge_stage_3',
    badgeName: 'Bậc Thầy Thuật Toán',
    badgeDescription: 'Điều hướng xuất sắc qua điều kiện logic, range() và vòng lặp',
    accentColor: '#059669',
    mapPosition: { x: 475, y: 295 },
    companionIntro:
      'Mê cung thuật toán đòi hỏi sự chính xác tuyệt đối: kiểm tra dấu hai chấm (:), thụt lề đầu dòng, điểm dừng của range() và tránh vòng lặp vô hạn!',
  },
  {
    id: 4,
    code: 'Chặng 04',
    title: 'Kho Lưu Trữ Danh Sách',
    subtitle: 'Kiểu dữ liệu list, chỉ số, cắt lát và các phương thức xử lí',
    lessons: [22, 23],
    lessonSummary: 'Bài 22 · Bài 23',
    badgeId: 'badge_stage_4',
    badgeName: 'Kiến Trúc Sư List',
    badgeDescription: 'Thành thạo chỉ số 0, cắt lát a[m:n] và các lệnh append, insert, pop, sort',
    accentColor: '#D97706',
    mapPosition: { x: 665, y: 145 },
    companionIntro:
      'Danh sách (list) trong Python rất linh hoạt! Nhớ rằng phần tử đầu tiên luôn có chỉ số 0, phần tử cuối là -1, và phân biệt rõ remove() với pop().',
  },
  {
    id: 5,
    code: 'Chặng 05',
    title: 'Đỉnh Tháp Xâu Kí Tự',
    subtitle: 'Cấu trúc xâu kí tự str và các phương thức biến đổi xâu',
    lessons: [24, 25],
    lessonSummary: 'Bài 24 · Bài 25',
    badgeId: 'badge_stage_5',
    badgeName: 'Học Giả Xâu Kí Tự',
    badgeDescription: 'Chinh phục tính bất biến của xâu cùng split, replace, find, strip',
    accentColor: '#4F46E5',
    mapPosition: { x: 830, y: 270 },
    companionIntro:
      'Chặng cuối cùng trước Rương Kho Báu! Khác với danh sách, xâu kí tự là bất biến — mọi phương thức như upper(), replace() đều trả về một xâu mới.',
  },
];

export const BADGES: BadgeConfig[] = [
  {
    id: 'badge_stage_1',
    name: 'Kỹ Sư Dữ Liệu',
    description: 'Hoàn thành Chặng 1 (Bài 1, 2, 7)',
    category: 'stage',
    iconKey: 'cpu',
  },
  {
    id: 'badge_stage_2',
    name: 'Nhà Thám Hiểm Lệnh',
    description: 'Hoàn thành Chặng 2 (Bài 16, 17, 18)',
    category: 'stage',
    iconKey: 'terminal',
  },
  {
    id: 'badge_stage_3',
    name: 'Bậc Thầy Thuật Toán',
    description: 'Hoàn thành Chặng 3 (Bài 19, 20, 21)',
    category: 'stage',
    iconKey: 'git-branch',
  },
  {
    id: 'badge_stage_4',
    name: 'Kiến Trúc Sư List',
    description: 'Hoàn thành Chặng 4 (Bài 22, 23)',
    category: 'stage',
    iconKey: 'layers',
  },
  {
    id: 'badge_stage_5',
    name: 'Học Giả Xâu Kí Tự',
    description: 'Hoàn thành Chặng 5 (Bài 24, 25)',
    category: 'stage',
    iconKey: 'type',
  },
  {
    id: 'badge_streak',
    name: 'Chuỗi Bất Bại',
    description: 'Đạt chuỗi 5 câu trả lời đúng tuyệt đối liên tiếp',
    category: 'special',
    iconKey: 'flame',
  },
  {
    id: 'badge_speed',
    name: 'Tốc Độ Ánh Sáng',
    description: 'Hoàn thành một chặng với độ chính xác ≥ 85% trong dưới 3 phút',
    category: 'special',
    iconKey: 'zap',
  },
  {
    id: 'badge_treasure',
    name: 'Chủ Nhân Kho Báu',
    description: 'Mở khoá Rương Kho Báu sau khi vượt qua cả 5 chặng',
    category: 'special',
    iconKey: 'crown',
  },
];

export const QUESTIONS: GameQuestion[] = [
  // =========================================================================
  // CHẶNG 1: BÀI 1, BÀI 2, BÀI 7 (8 câu hỏi đa dạng)
  // =========================================================================
  {
    id: 's1_q1',
    stageId: 1,
    lessonNumber: 1,
    lessonTitle: 'Thông tin và xử lí thông tin',
    difficulty: 'Hiểu',
    type: 'mcq',
    prompt: 'Vì sao thông tin cần được mã hoá khi đưa vào máy tính?',
    options: [
      'Để thông tin dài hơn khi lưu trữ',
      'Để thông tin hiển thị đẹp mắt hơn',
      'Vì máy tính chỉ xử lí được dữ liệu dưới dạng dãy bit (0 và 1)',
      'Để máy tính không bị mất điện đột ngột',
    ],
    correctIndex: 2,
    explanation:
      'Máy tính điện tử hoạt động dựa trên mạch điện có hai trạng thái bật/tắt nên chỉ lưu trữ và xử lí trực tiếp dữ liệu dưới dạng dãy bit gồm 0 và 1. Do đó mọi thông tin đều phải được mã hoá thành dãy bit.',
    hint: 'Máy tính hiểu trực tiếp ngôn ngữ gồm hai kí hiệu nào?',
  },
  {
    id: 's1_q2',
    stageId: 1,
    lessonNumber: 1,
    lessonTitle: 'Thông tin và xử lí thông tin',
    difficulty: 'Vận dụng',
    type: 'mcq',
    prompt:
      'Mỗi ảnh có dung lượng 5 MB. Một thẻ nhớ 1 GB chứa được tối đa khoảng bao nhiêu ảnh (lấy 1 GB = 1024 MB)?',
    options: ['204 ảnh', '205 ảnh', '500 ảnh', '20 ảnh'],
    correctIndex: 0,
    explanation:
      'Đổi 1 GB = 1024 MB. Ta thực hiện phép chia lấy phần nguyên: 1024 ÷ 5 = 204 dư 4 MB. Vì 4 MB không đủ lưu thêm 1 ảnh 5 MB nên thẻ nhớ chứa tối đa 204 ảnh.',
    hint: 'Lấy 1024 chia cho 5 và chỉ lấy phần nguyên (không làm tròn lên).',
  },
  {
    id: 's1_q3',
    stageId: 1,
    lessonNumber: 1,
    lessonTitle: 'Thông tin và xử lí thông tin',
    difficulty: 'Vận dụng',
    type: 'fill_blank',
    prompt:
      'Một tệp tài liệu có dung lượng 3072 KB. Hãy điền dung lượng tương ứng của tệp đó theo đơn vị MB (biết 1 MB = 1024 KB):',
    placeholder: 'Nhập một số nguyên...',
    acceptedAnswers: ['3', '3 mb', '3mb'],
    displayAnswer: '3 MB',
    unit: 'MB',
    explanation:
      'Vì 1 MB = 1024 KB, nên 3072 KB = 3072 ÷ 1024 = 3 MB. Nhớ quy tắc bội số nhị phân 1024 giữa các đơn vị B → KB → MB → GB → TB.',
    hint: 'Chia 3072 cho 1024.',
  },
  {
    id: 's1_q4',
    stageId: 1,
    lessonNumber: 1,
    lessonTitle: 'Thông tin và xử lí thông tin',
    difficulty: 'Vận dụng',
    type: 'true_false',
    prompt: 'Một tệp video có dung lượng 1,5 GB. Xét tính Đúng / Sai của các nhận định sau:',
    statements: [
      { key: 'a', text: 'Dung lượng này bằng đúng 1500 MB.', isTrue: false },
      { key: 'b', text: 'Một thẻ nhớ 2 GB còn trống hoàn toàn chứa được tệp này.', isTrue: true },
      { key: 'c', text: 'Hai tệp như vậy (3 GB) không chứa vừa thẻ nhớ 2 GB.', isTrue: true },
      { key: 'd', text: 'Dung lượng 1,5 GB lớn hơn 1000 MB.', isTrue: true },
    ],
    explanation:
      '1,5 GB = 1,5 × 1024 = 1536 MB (nên ý a Sai vì không bằng đúng 1500 MB, ý d Đúng vì 1536 > 1000). Vì 1,5 GB < 2 GB nên 1 tệp chứa vừa thẻ 2 GB (ý b Đúng), còn 2 tệp = 3 GB > 2 GB nên không chứa vừa (ý c Đúng).',
  },
  {
    id: 's1_q5',
    stageId: 1,
    lessonNumber: 2,
    lessonTitle: 'Vai trò của thiết bị thông minh và tin học đối với xã hội',
    difficulty: 'Vận dụng',
    type: 'mcq',
    prompt:
      'Hệ thống tưới cây tự đo độ ẩm đất và tự động bật vòi phun khi đất khô là ví dụ tiêu biểu của:',
    options: [
      'Hoạt động hoàn toàn thủ công',
      'Thiết bị thông minh, tự động hoá dựa trên dữ liệu cảm biến',
      'Thiết bị in ấn ngoại vi',
      'Một hệ điều hành máy tính',
    ],
    correctIndex: 1,
    explanation:
      'Cảm biến độ ẩm thu thập dữ liệu từ môi trường (đất khô), bộ xử lí phân tích dữ liệu rồi kích hoạt vòi phun tự động — đây chính là đặc trưng cốt lõi của thiết bị thông minh và tự động hoá IoT.',
  },
  {
    id: 's1_q6',
    stageId: 1,
    lessonNumber: 7,
    lessonTitle: 'Thực hành sử dụng thiết bị số thông dụng',
    difficulty: 'Vận dụng',
    type: 'mcq',
    prompt:
      'Em định cắm điện thoại vào cổng USB công cộng lạ để sạc pin. Rủi ro và cách phòng tránh đúng nhất là gì?',
    options: [
      'Không có rủi ro nào vì cổng USB chỉ truyền điện',
      'Chỉ làm chai pin điện thoại nhanh hơn',
      'Có thể bị đánh cắp dữ liệu hoặc cài mã độc; nên dùng sạc, cáp riêng hoặc chế độ chỉ sạc',
      'Chỉ làm chậm kết nối mạng Wi-Fi',
    ],
    correctIndex: 2,
    explanation:
      'Cổng USB vừa truyền điện vừa truyền dữ liệu nên cổng công cộng lạ tiềm ẩn nguy cơ bị đánh cắp dữ liệu hoặc nhiễm mã độc (juice jacking). Hãy dùng củ sạc/pin dự phòng cá nhân và từ chối quyền truy cập dữ liệu với máy lạ.',
  },
  {
    id: 's1_q7',
    stageId: 1,
    lessonNumber: 7,
    lessonTitle: 'Thực hành sử dụng thiết bị số thông dụng',
    difficulty: 'Biết',
    type: 'matching',
    prompt: 'Ghép mỗi khái niệm / thiết bị số ở cột trái với mô tả chính xác ở cột phải:',
    pairs: [
      { id: 'p1', left: 'IoT (Internet of Things)', right: 'Mạng lưới Internet vạn vật kết nối các thiết bị thông minh' },
      { id: 'p2', left: 'Máy quét (Scanner)', right: 'Chuyển tài liệu, hình ảnh trên giấy thành dữ liệu số' },
      { id: 'p3', left: 'Bluetooth', right: 'Kết nối không dây tầm ngắn giữa điện thoại và tai nghe' },
      { id: 'p4', left: 'Sao lưu dữ liệu', right: 'Tạo bản sao ở nơi khác để khôi phục khi mất dữ liệu' },
    ],
    explanation:
      'IoT là Internet vạn vật (Bài 2); Máy quét số hoá tài liệu giấy, Bluetooth kết nối không dây tầm ngắn và Sao lưu dữ liệu giúp bảo vệ thông tin trước rủi ro hỏng/mất thiết bị (Bài 7).',
  },
  {
    id: 's1_q8',
    stageId: 1,
    lessonNumber: 2,
    lessonTitle: 'Vai trò của thiết bị thông minh và tin học đối với xã hội',
    difficulty: 'Vận dụng',
    type: 'true_false',
    prompt: 'Xét các nhận định sau về xe ô tô tự lái (ứng dụng AI và thiết bị thông minh):',
    statements: [
      { key: 'a', text: 'Xe cần cảm biến và xử lí dữ liệu theo thời gian thực.', isTrue: true },
      { key: 'b', text: 'Công nghệ này có thể giúp giảm tai nạn do lỗi con người.', isTrue: true },
      { key: 'c', text: 'Xe không cần kết nối hay dữ liệu bản đồ.', isTrue: false },
      { key: 'd', text: 'Công nghệ này không đặt ra vấn đề an toàn, pháp lí hay đạo đức.', isTrue: false },
    ],
    explanation:
      'Xe tự lái phụ thuộc vào cảm biến, AI xử lí thời gian thực và dữ liệu bản đồ/định vị (a, b Đúng; c Sai). Tuy nhiên công nghệ mới vẫn đặt ra nhiều vấn đề quan trọng về an toàn giao thông, trách nhiệm pháp lí và đạo đức (d Sai).',
  },

  // =========================================================================
  // CHẶNG 2: BÀI 16, BÀI 17, BÀI 18 (8 câu hỏi đa dạng)
  // =========================================================================
  {
    id: 's2_q1',
    stageId: 2,
    lessonNumber: 16,
    lessonTitle: 'Ngôn ngữ lập trình bậc cao và Python',
    difficulty: 'Vận dụng',
    type: 'mcq',
    prompt: 'Khi chạy lần lượt hai lệnh print("Hello") và PRINT("Hello") trong Python, điều gì xảy ra?',
    options: [
      'Cả hai lệnh đều chạy bình thường và in ra Hello',
      'Cả hai lệnh đều báo lỗi cú pháp',
      'Chỉ lệnh print báo lỗi, còn PRINT chạy được',
      'print chạy được, còn PRINT báo lỗi NameError vì Python phân biệt chữ hoa – chữ thường',
    ],
    correctIndex: 3,
    explanation:
      'Python phân biệt nghiêm ngặt chữ hoa và chữ thường (case-sensitive). Hàm chuẩn là print() viết thường hoàn toàn, nên PRINT() sẽ bị báo lỗi NameError: name "PRINT" is not defined.',
  },
  {
    id: 's2_q2',
    stageId: 2,
    lessonNumber: 17,
    lessonTitle: 'Biến và lệnh gán',
    difficulty: 'Hiểu',
    type: 'mcq',
    prompt: 'Trong Python, giá trị của hai biểu thức 7 // 2 và 7 % 2 lần lượt là:',
    options: ['3.5 và 1', '3 và 1', '4 và 1', '3 và 0'],
    correctIndex: 1,
    explanation:
      'Toán tử // thực hiện phép chia lấy phần nguyên: 7 // 2 = 3. Toán tử % thực hiện phép chia lấy phần dư: 7 % 2 = 1 (vì 7 = 3 × 2 + 1).',
  },
  {
    id: 's2_q3',
    stageId: 2,
    lessonNumber: 17,
    lessonTitle: 'Biến và lệnh gán',
    difficulty: 'Vận dụng',
    type: 'mcq',
    prompt: 'Kết quả in ra màn hình của đoạn chương trình Python sau là gì?',
    code: 'a = 3\nb = 5\na, b = b, a\nprint(a, b)',
    options: ['5 3', '3 5', '5 5', '3 3'],
    correctIndex: 0,
    explanation:
      'Lệnh gán đồng thời a, b = b, a hoán đổi giá trị hai biến mà không cần biến trung gian: a nhận giá trị cũ của b (5), b nhận giá trị cũ của a (3). Do đó print(a, b) in ra 5 3.',
  },
  {
    id: 's2_q4',
    stageId: 2,
    lessonNumber: 17,
    lessonTitle: 'Biến và lệnh gán',
    difficulty: 'Vận dụng',
    type: 'fill_blank',
    prompt: 'Cho x = 2. Sau khi thực hiện lệnh y = x ** 3 + 1, giá trị của biến y bằng bao nhiêu?',
    code: 'x = 2\ny = x ** 3 + 1\nprint(y)',
    placeholder: 'Nhập giá trị của y...',
    acceptedAnswers: ['9'],
    displayAnswer: '9',
    explanation:
      'Trong Python, ** là phép luỹ thừa và có độ ưu tiên cao hơn phép cộng. Ta có x ** 3 = 2³ = 8, sau đó 8 + 1 = 9.',
    hint: 'Phép toán ** là phép luỹ thừa (mũ), thực hiện trước phép cộng.',
  },
  {
    id: 's2_q5',
    stageId: 2,
    lessonNumber: 18,
    lessonTitle: 'Các lệnh vào ra đơn giản',
    difficulty: 'Hiểu',
    type: 'mcq',
    prompt: 'Cho a = input() và người dùng gõ số 5 từ bàn phím rồi nhấn Enter. Lệnh print(a + 1) sẽ:',
    options: [
      'In ra số 6',
      'In ra chuỗi 51',
      'In ra số 5',
      'Báo lỗi TypeError vì a đang có kiểu xâu (str)',
    ],
    correctIndex: 3,
    explanation:
      'Hàm input() luôn trả về dữ liệu kiểu xâu kí tự (str), nên a có giá trị là "5". Python không cho phép cộng trực tiếp xâu "5" với số nguyên 1 nên phát sinh lỗi TypeError. Cần viết int(input()) nếu muốn nhập số nguyên.',
  },
  {
    id: 's2_q6',
    stageId: 2,
    lessonNumber: 17,
    lessonTitle: 'Biến và lệnh gán',
    difficulty: 'Vận dụng',
    type: 'true_false',
    prompt: 'Xét tính Đúng / Sai của các biểu thức chuyển đổi kiểu dữ liệu sau trong Python:',
    statements: [
      { key: 'a', text: 'int("7") + 1 cho kết quả bằng 8.', isTrue: true },
      { key: 'b', text: 'float(3) cho kết quả bằng 3.0.', isTrue: true },
      { key: 'c', text: 'int(3.9) cho kết quả bằng 4.', isTrue: false },
      { key: 'd', text: 'str(12) + 1 cho kết quả bằng 13.', isTrue: false },
    ],
    explanation:
      'a) Đúng: int("7") = 7, cộng 1 bằng 8. b) Đúng: float(3) = 3.0. c) Sai: int(3.9) cắt bỏ phần thập phân nên bằng 3 (không làm tròn lên 4). d) Sai: str(12) là xâu "12", cộng với số 1 gây lỗi TypeError.',
  },
  {
    id: 's2_q7',
    stageId: 2,
    lessonNumber: 18,
    lessonTitle: 'Các lệnh vào ra đơn giản',
    difficulty: 'Vận dụng',
    type: 'true_false',
    prompt: 'Cho dòng lệnh a, b = map(int, input().split()) và người dùng nhập vào 6 4:',
    statements: [
      { key: 'a', text: 'Biến a bằng 6 và biến b bằng 4.', isTrue: true },
      { key: 'b', text: 'a và b có kiểu dữ liệu xâu (str).', isTrue: false },
      { key: 'c', text: 'Lệnh print(a - b) in ra 2.', isTrue: true },
      { key: 'd', text: 'Nếu người dùng chỉ nhập một số 6 thì chương trình báo lỗi.', isTrue: true },
    ],
    explanation:
      'input().split() tách "6 4" thành ["6", "4"], hàm map(int, ...) chuyển cả hai sang kiểu số nguyên int (a = 6, b = 4 → a, c Đúng; b Sai). Nếu chỉ nhập 1 số thì thiếu giá trị gán cho b nên báo lỗi ValueError (d Đúng).',
  },
  {
    id: 's2_q8',
    stageId: 2,
    lessonNumber: 16,
    lessonTitle: 'Ngôn ngữ lập trình bậc cao và Python',
    difficulty: 'Biết',
    type: 'matching',
    prompt: 'Ghép mỗi thành phần trong Python (Bài 16–18) với đúng chức năng của nó:',
    pairs: [
      { id: 'p1', left: 'Kí hiệu #', right: 'Bắt đầu dòng chú thích (bị bỏ qua khi chạy)' },
      { id: 'p2', left: 'Dấu nhắc >>>', right: 'Python đang ở chế độ lệnh trực tiếp' },
      { id: 'p3', left: 'Hàm type()', right: 'Kiểm tra kiểu dữ liệu của một giá trị hoặc biến' },
      { id: 'p4', left: 'Tham số end=""', right: 'Giữ các lệnh print liên tiếp trên cùng một dòng' },
    ],
    explanation:
      'Chú thích dùng #, dấu nhắc >>> xuất hiện trong Shell chế độ tương tác, hàm type() kiểm tra kiểu dữ liệu (Bài 17) và end="" thay thế ký tự xuống dòng mặc định của print() (Bài 18).',
  },

  // =========================================================================
  // CHẶNG 3: BÀI 19, BÀI 20, BÀI 21 (8 câu hỏi đa dạng)
  // =========================================================================
  {
    id: 's3_q1',
    stageId: 3,
    lessonNumber: 19,
    lessonTitle: 'Câu lệnh rẽ nhánh if',
    difficulty: 'Vận dụng',
    type: 'mcq',
    prompt: 'Đoạn chương trình Python sau đây sẽ in ra màn hình kí tự nào?',
    code: 'n = 15\nif n % 3 == 0 and n % 5 == 0:\n    print("A")\nelif n % 3 == 0:\n    print("B")\nelse:\n    print("C")',
    options: ['B', 'A', 'C', 'AB'],
    correctIndex: 1,
    explanation:
      'Vì 15 vừa chia hết cho 3 vừa chia hết cho 5 nên điều kiện if đầu tiên đúng và in ra "A". Trong cấu trúc if – elif – else, khi một nhánh đã thực hiện thì toàn bộ các nhánh elif/else còn lại bị bỏ qua.',
  },
  {
    id: 's3_q2',
    stageId: 3,
    lessonNumber: 19,
    lessonTitle: 'Câu lệnh rẽ nhánh if',
    difficulty: 'Vận dụng',
    type: 'mcq',
    prompt: 'Khi chạy đoạn chương trình dưới đây, Python sẽ báo lỗi gì?',
    code: 'x = 5\nif x > 0:\nprint(x)',
    options: ['NameError', 'ZeroDivisionError', 'IndentationError', 'Không báo lỗi'],
    correctIndex: 2,
    explanation:
      'Python xác định khối lệnh thuộc if bằng cách thụt lề đầu dòng (thường là 4 dấu cách). Lệnh print(x) không được thụt lề sau dấu hai chấm (:) nên Python báo lỗi IndentationError.',
  },
  {
    id: 's3_q3',
    stageId: 3,
    lessonNumber: 20,
    lessonTitle: 'Câu lệnh lặp for',
    difficulty: 'Hiểu',
    type: 'mcq',
    prompt: 'Lệnh for i in range(5, 0, -1): print(i, end=" ") in ra dãy số nào?',
    options: ['0 1 2 3 4 5', '5 4 3 2 1', '5 4 3 2 1 0', '1 2 3 4 5'],
    correctIndex: 1,
    explanation:
      'range(start, stop, step) với start = 5, stop = 0, step = -1 sẽ đếm lùi từ 5 giảm dần 1 đơn vị và dừng lại ngay trước giá trị stop (không lấy 0). Kết quả: 5 4 3 2 1.',
  },
  {
    id: 's3_q4',
    stageId: 3,
    lessonNumber: 20,
    lessonTitle: 'Câu lệnh lặp for',
    difficulty: 'Vận dụng',
    type: 'fill_blank',
    prompt: 'Đoạn chương trình tính tổng bình phương sau đây in ra giá trị bao nhiêu?',
    code: 's = 0\nfor i in range(1, 6):\n    s += i * i\nprint(s)',
    placeholder: 'Nhập kết quả in ra...',
    acceptedAnswers: ['55'],
    displayAnswer: '55',
    explanation:
      'range(1, 6) sinh ra các giá trị i lần lượt là 1, 2, 3, 4, 5. Tổng s = 1² + 2² + 3² + 4² + 5² = 1 + 4 + 9 + 16 + 25 = 55.',
    hint: 'Tính tổng 1² + 2² + 3² + 4² + 5².',
  },
  {
    id: 's3_q5',
    stageId: 3,
    lessonNumber: 21,
    lessonTitle: 'Câu lệnh lặp while',
    difficulty: 'Vận dụng',
    type: 'mcq',
    prompt: 'Đoạn chương trình sử dụng vòng lặp while sau in ra giá trị nào của i?',
    code: 's = 0\ni = 1\nwhile s < 10:\n    s += i\n    i += 1\nprint(i)',
    options: ['4', '5', '10', '6'],
    correctIndex: 1,
    explanation:
      'Theo dõi từng vòng lặp: (1) s=0<10 → s=1, i=2; (2) s=1<10 → s=3, i=3; (3) s=3<10 → s=6, i=4; (4) s=6<10 → s=10, i=5. Lúc này s=10 không còn nhỏ hơn 10 nên vòng lặp dừng và in ra i = 5.',
    hint: 'Chạy tay từng bước và nhớ rằng i vẫn tăng thêm 1 ở lần lặp cuối cùng khi s chạm mốc 10.',
  },
  {
    id: 's3_q6',
    stageId: 3,
    lessonNumber: 20,
    lessonTitle: 'Câu lệnh lặp for',
    difficulty: 'Vận dụng',
    type: 'true_false',
    prompt: 'Cho đoạn chương trình sau. Xét tính Đúng / Sai của 4 nhận định:',
    code: 'for i in range(1, 11):\n    if i % 3 == 0:\n        print(i, end=" ")',
    statements: [
      { key: 'a', text: 'Chương trình in ra 3 6 9.', isTrue: true },
      { key: 'b', text: 'Có đúng 3 số được in ra.', isTrue: true },
      { key: 'c', text: 'Số 12 cũng được in ra.', isTrue: false },
      { key: 'd', text: 'Nếu đổi thành range(1, 12) thì kết quả vẫn là 3 6 9.', isTrue: true },
    ],
    explanation:
      'range(1, 11) gồm các số từ 1 đến 10; các số chia hết cho 3 là 3, 6, 9 (a, b Đúng; c Sai). Nếu đổi thành range(1, 12) thì chỉ thêm số 11 (không chia hết cho 3) nên kết quả vẫn là 3 6 9 (d Đúng).',
  },
  {
    id: 's3_q7',
    stageId: 3,
    lessonNumber: 21,
    lessonTitle: 'Câu lệnh lặp while',
    difficulty: 'Vận dụng',
    type: 'true_false',
    prompt: 'Cho đoạn chương trình vòng lặp while dưới đây. Đánh giá từng nhận định:',
    code: 'x = 100\nwhile x > 10:\n    x //= 2',
    statements: [
      { key: 'a', text: 'Sau vòng lặp, giá trị x bằng 6.', isTrue: true },
      { key: 'b', text: 'Thân vòng lặp được thực hiện đúng 4 lần.', isTrue: true },
      { key: 'c', text: 'Đây là một vòng lặp vô hạn.', isTrue: false },
      { key: 'd', text: 'Sau vòng lặp, x nhỏ hơn hoặc bằng 10.', isTrue: true },
    ],
    explanation:
      'Theo dõi giá trị x: 100 → (lần 1) 50 → (lần 2) 25 → (lần 3) 12 → (lần 4) 6. Vì 6 ≤ 10 nên vòng lặp dừng lại sau 4 lần thực hiện. Do đó a, b, d Đúng; c Sai.',
  },
  {
    id: 's3_q8',
    stageId: 3,
    lessonNumber: 19,
    lessonTitle: 'Câu lệnh rẽ nhánh if',
    difficulty: 'Biết',
    type: 'matching',
    prompt: 'Ghép mỗi từ khoá / cấu trúc điều khiển ở cột trái với ý nghĩa đúng ở cột phải:',
    pairs: [
      { id: 'p1', left: 'elif', right: 'Kiểm tra thêm điều kiện nhánh phụ khi if trước đó sai' },
      { id: 'p2', left: 'range(1, 10, 3)', right: 'Sinh ra dãy giá trị 1, 4, 7' },
      { id: 'p3', left: 'break', right: 'Thoát ngay lập tức khỏi vòng lặp đang chạy' },
      { id: 'p4', left: 'Vòng lặp while', right: 'Phù hợp khi chưa biết trước số lần lặp, lặp theo điều kiện' },
    ],
    explanation:
      'elif dùng cho rẽ nhiều nhánh (Bài 19), range(1, 10, 3) bước nhảy 3 tạo ra 1, 4, 7 (Bài 20), break dùng để dừng sớm vòng lặp và while lặp khi điều kiện còn đúng (Bài 21).',
  },

  // =========================================================================
  // CHẶNG 4: BÀI 22, BÀI 23 (8 câu hỏi đa dạng)
  // =========================================================================
  {
    id: 's4_q1',
    stageId: 4,
    lessonNumber: 22,
    lessonTitle: 'Kiểu dữ liệu danh sách',
    difficulty: 'Hiểu',
    type: 'mcq',
    prompt: 'Cho danh sách a = [1, 2, 3, 4, 5]. Giá trị của phép cắt lát a[1:4] là:',
    options: ['[1, 2, 3, 4]', '[2, 3, 4]', '[2, 3, 4, 5]', '[1, 2, 3]'],
    correctIndex: 1,
    explanation:
      'Phép cắt lát a[1:4] lấy các phần tử có chỉ số từ 1 đến 3 (không bao gồm chỉ số 4): a[1]=2, a[2]=3, a[3]=4 → kết quả là [2, 3, 4].',
  },
  {
    id: 's4_q2',
    stageId: 4,
    lessonNumber: 22,
    lessonTitle: 'Kiểu dữ liệu danh sách',
    difficulty: 'Vận dụng',
    type: 'mcq',
    prompt: 'Với a = [2, 5, 7], lệnh print(5 in a, 6 in a) in ra kết quả nào?',
    options: ['True False', 'False True', 'True True', 'False False'],
    correctIndex: 0,
    explanation:
      'Toán tử in kiểm tra sự tồn tại của phần tử trong danh sách: 5 có mặt trong a nên 5 in a là True; 6 không có trong a nên 6 in a là False.',
  },
  {
    id: 's4_q3',
    stageId: 4,
    lessonNumber: 23,
    lessonTitle: 'Một số lệnh làm việc với dữ liệu danh sách',
    difficulty: 'Vận dụng',
    type: 'mcq',
    prompt: 'Đoạn chương trình thao tác với danh sách dưới đây in ra kết quả nào?',
    code: 'a = [10, 20, 30]\nx = a.pop()\nprint(x, a)',
    options: ['10 [20, 30]', '30 [10, 20, 30]', '20 [10, 30]', '30 [10, 20]'],
    correctIndex: 3,
    explanation:
      'Phương thức a.pop() không truyền tham số sẽ xoá phần tử cuối cùng (30) khỏi danh sách a đồng thời trả về giá trị đó cho biến x. Vì vậy x = 30 và a còn lại [10, 20].',
  },
  {
    id: 's4_q4',
    stageId: 4,
    lessonNumber: 23,
    lessonTitle: 'Một số lệnh làm việc với dữ liệu danh sách',
    difficulty: 'Vận dụng',
    type: 'mcq',
    prompt: 'Với a = [3, 1, 2], lệnh print(max(a), min(a), sum(a)) in ra:',
    options: ['3 1 6', '1 3 6', '3 1 3', '6 1 3'],
    correctIndex: 0,
    explanation:
      'max(a) trả về giá trị lớn nhất là 3, min(a) trả về giá trị nhỏ nhất là 1, và sum(a) trả về tổng các phần tử 3 + 1 + 2 = 6. Kết quả: 3 1 6.',
  },
  {
    id: 's4_q5',
    stageId: 4,
    lessonNumber: 23,
    lessonTitle: 'Một số lệnh làm việc với dữ liệu danh sách',
    difficulty: 'Vận dụng',
    type: 'fill_blank',
    prompt: 'Cho danh sách a = [7, 8, 9]. Giá trị trả về của biểu thức a.index(9) là bao nhiêu?',
    code: 'a = [7, 8, 9]\nprint(a.index(9))',
    placeholder: 'Nhập chỉ số...',
    acceptedAnswers: ['2'],
    displayAnswer: '2',
    explanation:
      'Chỉ số trong danh sách bắt đầu từ 0: a[0]=7, a[1]=8, a[2]=9. Phương thức index(9) trả về vị trí đầu tiên tìm thấy giá trị 9, tức là 2.',
    hint: 'Đếm chỉ số bắt đầu từ 0 (phần tử 7 ở chỉ số 0).',
  },
  {
    id: 's4_q6',
    stageId: 4,
    lessonNumber: 22,
    lessonTitle: 'Kiểu dữ liệu danh sách',
    difficulty: 'Vận dụng',
    type: 'true_false',
    prompt: 'Cho danh sách a = [10, 20, 30, 40]. Xét tính Đúng / Sai của các nhận định sau:',
    statements: [
      { key: 'a', text: 'a[4] có giá trị bằng 40.', isTrue: false },
      { key: 'b', text: 'a[-2] có giá trị bằng 30.', isTrue: true },
      { key: 'c', text: 'a[:2] cho kết quả là [10, 20].', isTrue: true },
      { key: 'd', text: 'len(a) bằng 3.', isTrue: false },
    ],
    explanation:
      'Danh sách a có 4 phần tử nên len(a) = 4 (d Sai) với chỉ số từ 0 đến 3 → a[4] gây lỗi IndexError (a Sai). Chỉ số âm -2 trỏ vào phần tử thứ 2 từ cuối là 30 (b Đúng), và a[:2] lấy chỉ số 0, 1 là [10, 20] (c Đúng).',
  },
  {
    id: 's4_q7',
    stageId: 4,
    lessonNumber: 23,
    lessonTitle: 'Một số lệnh làm việc với dữ liệu danh sách',
    difficulty: 'Vận dụng',
    type: 'true_false',
    prompt: 'Cho a = [5, 2, 9], sau đó thực hiện lần lượt a.append(4) và a.remove(2):',
    statements: [
      { key: 'a', text: 'Danh sách a lúc này là [5, 9, 4].', isTrue: true },
      { key: 'b', text: 'Độ dài len(a) bằng 3.', isTrue: true },
      { key: 'c', text: 'Sau lệnh a.sort() thì a trở thành [4, 5, 9].', isTrue: true },
      { key: 'd', text: 'Sau lệnh a.sort() thì a[0] bằng 9.', isTrue: false },
    ],
    explanation:
      'a.append(4) → [5, 2, 9, 4]; a.remove(2) xoá phần tử có giá trị 2 → [5, 9, 4] có độ dài 3 (a, b Đúng). Lệnh a.sort() sắp xếp tăng dần thành [4, 5, 9] nên a[0] = 4, không phải 9 (c Đúng, d Sai).',
  },
  {
    id: 's4_q8',
    stageId: 4,
    lessonNumber: 23,
    lessonTitle: 'Một số lệnh làm việc với dữ liệu danh sách',
    difficulty: 'Hiểu',
    type: 'matching',
    prompt: 'Ghép mỗi phương thức danh sách ở cột trái với kết quả / công dụng chính xác:',
    pairs: [
      { id: 'p1', left: 'a.append(3)', right: 'Thêm phần tử 3 vào cuối danh sách a' },
      { id: 'p2', left: 'a.insert(1, 9)', right: 'Chèn giá trị 9 vào vị trí chỉ số 1 của a' },
      { id: 'p3', left: 'a.count(4)', right: 'Đếm số lần xuất hiện của giá trị 4 trong a' },
      { id: 'p4', left: 'sorted(a)', right: 'Trả về danh sách mới đã sắp xếp, không làm đổi a' },
    ],
    explanation:
      'Phân biệt quan trọng (Bài 23): a.sort() sắp xếp trực tiếp lên danh sách gốc a, trong khi sorted(a) tạo ra danh sách mới mà giữ nguyên a. append() thêm cuối, insert(vị_trí, giá_trị) chèn đúng vị trí.',
  },

  // =========================================================================
  // CHẶNG 5: BÀI 24, BÀI 25 (8 câu hỏi đa dạng)
  // =========================================================================
  {
    id: 's5_q1',
    stageId: 5,
    lessonNumber: 24,
    lessonTitle: 'Xâu kí tự',
    difficulty: 'Hiểu',
    type: 'mcq',
    prompt: 'Phát biểu nào sau đây là ĐÚNG về kiểu dữ liệu xâu kí tự (str) trong Python?',
    options: [
      'Không thể gán lại từng kí tự (lệnh s[0] = "h" sẽ gây lỗi)',
      'Có thể gán s[0] = "h" để sửa kí tự đầu bình thường như danh sách',
      'Xâu kí tự chỉ được chứa các chữ số',
      'Xâu kí tự không có khái niệm độ dài',
    ],
    correctIndex: 0,
    explanation:
      'Xâu kí tự trong Python là kiểu dữ liệu bất biến (immutable). Ta có thể truy cập từng kí tự qua chỉ số s[i] nhưng không thể thay đổi trực tiếp bằng phép gán s[0] = "h" (sẽ báo lỗi TypeError).',
  },
  {
    id: 's5_q2',
    stageId: 5,
    lessonNumber: 24,
    lessonTitle: 'Xâu kí tự',
    difficulty: 'Vận dụng',
    type: 'mcq',
    prompt: 'Với s = "Tin hoc", giá trị của len(s) là bao nhiêu?',
    options: ['6', '7', '8', '5'],
    correctIndex: 1,
    explanation:
      'Dấu cách (khoảng trắng) cũng được tính là một kí tự! Xâu "Tin hoc" gồm: T (1), i (2), n (3), dấu cách (4), h (5), o (6), c (7) → len(s) = 7.',
  },
  {
    id: 's5_q3',
    stageId: 5,
    lessonNumber: 25,
    lessonTitle: 'Một số lệnh làm việc với xâu kí tự',
    difficulty: 'Hiểu',
    type: 'mcq',
    prompt: 'Giá trị trả về của biểu thức "a b c".split() là:',
    options: ['"abc"', '["a b c"]', '["a", "b", "c"]', '["abc"]'],
    correctIndex: 2,
    explanation:
      'Phương thức split() không truyền đối số sẽ tách xâu dựa trên khoảng trắng và trả về một danh sách (list) gồm các từ con: ["a", "b", "c"].',
  },
  {
    id: 's5_q4',
    stageId: 5,
    lessonNumber: 25,
    lessonTitle: 'Một số lệnh làm việc với xâu kí tự',
    difficulty: 'Vận dụng',
    type: 'mcq',
    prompt: 'Giá trị của len("Nguyen Van An".split()) bằng bao nhiêu?',
    options: ['13', '2', '4', '3'],
    correctIndex: 3,
    explanation:
      '"Nguyen Van An".split() tạo thành danh sách 3 từ: ["Nguyen", "Van", "An"]. Hàm len() đo số phần tử của danh sách này nên trả về 3.',
  },
  {
    id: 's5_q5',
    stageId: 5,
    lessonNumber: 25,
    lessonTitle: 'Một số lệnh làm việc với xâu kí tự',
    difficulty: 'Hiểu',
    type: 'fill_blank',
    prompt: 'Giá trị trả về của biểu thức "banana".find("na") là số nguyên nào?',
    code: 's = "banana"\nprint(s.find("na"))',
    placeholder: 'Nhập chỉ số tìm thấy...',
    acceptedAnswers: ['2'],
    displayAnswer: '2',
    explanation:
      'Các chỉ số của "banana": b(0), a(1), n(2), a(3), n(4), a(5). Phương thức find("na") trả về vị trí xuất hiện ĐẦU TIÊN của xâu con "na", tức là chỉ số 2 (nếu không tìm thấy mới trả về -1).',
    hint: 'Tìm vị trí bắt đầu đầu tiên của "na" khi đếm từ chỉ số 0.',
  },
  {
    id: 's5_q6',
    stageId: 5,
    lessonNumber: 24,
    lessonTitle: 'Xâu kí tự',
    difficulty: 'Vận dụng',
    type: 'true_false',
    prompt: 'Cho xâu s = "Python". Xét tính Đúng / Sai của từng nhận định:',
    statements: [
      { key: 'a', text: 's[0] có giá trị là "P".', isTrue: true },
      { key: 'b', text: 's[2:4] có giá trị là "th".', isTrue: true },
      { key: 'c', text: 's[6] có giá trị là "n".', isTrue: false },
      { key: 'd', text: 's + "3" cho kết quả là "Python3".', isTrue: true },
    ],
    explanation:
      'Xâu "Python" dài 6 kí tự có chỉ số từ 0 đến 5: P(0), y(1), t(2), h(3), o(4), n(5). Vì vậy s[0]="P" (a Đúng), s[2:4]="th" (b Đúng), s[6] vượt ngoài phạm vi gây lỗi IndexError (c Sai), phép + nối xâu tạo "Python3" (d Đúng).',
  },
  {
    id: 's5_q7',
    stageId: 5,
    lessonNumber: 25,
    lessonTitle: 'Một số lệnh làm việc với xâu kí tự',
    difficulty: 'Vận dụng',
    type: 'true_false',
    prompt: 'Cho xâu s = "Tin Hoc 10". Xét tính Đúng / Sai của 4 phát biểu sau:',
    statements: [
      { key: 'a', text: 's.lower() cho kết quả là "tin hoc 10".', isTrue: true },
      { key: 'b', text: 's.split() trả về danh sách có 2 phần tử.', isTrue: false },
      { key: 'c', text: 's.count("c") bằng 1.', isTrue: true },
      { key: 'd', text: 's.replace("10", "11") cho kết quả là "Tin Hoc 11".', isTrue: true },
    ],
    explanation:
      's.lower() chuyển toàn bộ thành chữ thường "tin hoc 10" (a Đúng). s.split() tách thành ["Tin", "Hoc", "10"] gồm 3 phần tử nên ý b Sai. Kí tự "c" xuất hiện đúng 1 lần trong "Hoc" (c Đúng), và replace thay "10" bằng "11" tạo xâu mới "Tin Hoc 11" (d Đúng).',
  },
  {
    id: 's5_q8',
    stageId: 5,
    lessonNumber: 25,
    lessonTitle: 'Một số lệnh làm việc với xâu kí tự',
    difficulty: 'Biết',
    type: 'matching',
    prompt: 'Ghép mỗi biểu thức xử lí xâu ở cột trái với kết quả đúng ở cột phải:',
    pairs: [
      { id: 'p1', left: '"Hello".upper()', right: '"HELLO"' },
      { id: 'p2', left: '" hi ".strip()', right: '"hi"' },
      { id: 'p3', left: '"I like Java".replace("Java", "Python")', right: '"I like Python"' },
      { id: 'p4', left: '"Py" * 2 + "!"', right: '"PyPy!"' },
    ],
    explanation:
      'upper() đổi sang chữ in hoa, strip() loại bỏ khoảng trắng thừa ở hai đầu xâu, replace(a, b) thay thế xâu con a bằng b, còn toán tử * lặp lại xâu và + nối hai xâu với nhau.',
  },
];

export const LESSON_REVIEW_NOTES: Record<number, LessonReviewNote> = {
  1: {
    lessonNumber: 1,
    title: 'Bài 1. Thông tin và xử lí thông tin',
    keyTakeaways: [
      'Đơn vị đo nhỏ nhất là bit; 1 byte = 8 bit; 1 KB = 1024 B; 1 MB = 1024 KB; 1 GB = 1024 MB.',
      'Máy tính chỉ xử lí dữ liệu đã mã hoá thành dãy bit (0 và 1).',
      '4 bước xử lí thông tin: Thu nhận → Lưu trữ → Xử lí → Xuất (truyền/đưa ra kết quả).',
    ],
  },
  2: {
    lessonNumber: 2,
    title: 'Bài 2. Vai trò của thiết bị thông minh và tin học đối với xã hội',
    keyTakeaways: [
      'Thiết bị thông minh có khả năng kết nối mạng, thu thập dữ liệu qua cảm biến, xử lí và hoạt động tự động/bán tự động.',
      'IoT là Internet vạn vật; AI là Trí tuệ nhân tạo giúp máy nhận dạng, học và ra quyết định.',
      'Cần nhận diện thách thức đi kèm: lộ dữ liệu cá nhân, phụ thuộc thiết bị, vấn đề pháp lí & đạo đức.',
    ],
  },
  7: {
    lessonNumber: 7,
    title: 'Bài 7. Thực hành sử dụng thiết bị số thông dụng',
    keyTakeaways: [
      'Luôn sao lưu dữ liệu quan trọng sang máy tính/đám mây và dùng lệnh Eject trước khi rút thẻ nhớ.',
      'Cảnh giác với cổng USB công cộng lạ; chỉ cấp quyền truy cập dữ liệu cho máy tính tin cậy.',
      'Dùng Bluetooth kết nối tầm ngắn, máy quét/ứng dụng scan để số hoá tài liệu giấy sang PDF.',
    ],
  },
  16: {
    lessonNumber: 16,
    title: 'Bài 16. Ngôn ngữ lập trình bậc cao và Python',
    keyTakeaways: [
      'Python là ngôn ngữ bậc cao dùng trình thông dịch, phân biệt chữ hoa – chữ thường, tệp lưu đuôi .py.',
      'Chế độ trực tiếp có dấu nhắc >>>; chế độ soạn thảo (script) trong IDLE nhấn F5 để chạy.',
      'Chú thích bắt đầu bằng dấu # và không được thực thi.',
    ],
  },
  17: {
    lessonNumber: 17,
    title: 'Bài 17. Biến và lệnh gán',
    keyTakeaways: [
      'Tên biến không được bắt đầu bằng chữ số, không chứa dấu cách/kí tự đặc biệt và không trùng từ khoá.',
      'Phép chia / luôn trả về float; // chia lấy nguyên; % chia lấy dư; ** là luỹ thừa.',
      'int(3.9) cắt phần thập phân thành 3; không cộng trực tiếp str với int; hỗ trợ gán đồng thời a, b = b, a.',
    ],
  },
  18: {
    lessonNumber: 18,
    title: 'Bài 18. Các lệnh vào ra đơn giản',
    keyTakeaways: [
      'input() luôn trả về kiểu str; muốn nhập số phải ép kiểu int(input()) hoặc float(input()).',
      'Nhập nhiều số trên cùng một dòng: a, b = map(int, input().split()).',
      'Trong print(): tham số sep quy định kí tự phân cách, end quy định kí tự kết thúc (mặc định xuống dòng).',
    ],
  },
  19: {
    lessonNumber: 19,
    title: 'Bài 19. Câu lệnh rẽ nhánh if',
    keyTakeaways: [
      'Cuối dòng if / elif / else bắt buộc có dấu hai chấm (:) và các lệnh bên trong phải thụt lề đều nhau.',
      'So sánh bằng dùng ==, khác dùng !=; phép toán logic là and, or, not.',
      'Trong cấu trúc if – elif – else, tối đa chỉ một nhánh đầu tiên thoả mãn được thực thi.',
    ],
  },
  20: {
    lessonNumber: 20,
    title: 'Bài 20. Câu lệnh lặp for',
    keyTakeaways: [
      'Dùng for khi biết trước số lần lặp; range(n) sinh từ 0 đến n-1 (không gồm n).',
      'range(start, stop, step) hỗ trợ bước nhảy âm để lặp ngược (ví dụ range(5, 0, -1) → 5 4 3 2 1).',
      'Tính tổng 1..n cần dùng range(1, n + 1).',
    ],
  },
  21: {
    lessonNumber: 21,
    title: 'Bài 21. Câu lệnh lặp while',
    keyTakeaways: [
      'Dùng while khi lặp theo điều kiện (chưa biết trước số lần lặp); điều kiện sai ngay từ đầu sẽ lặp 0 lần.',
      'Nhớ khởi tạo biến trước vòng lặp và cập nhật biến trong thân vòng lặp để tránh vòng lặp vô hạn.',
      'Dùng break để thoát ngay khỏi vòng lặp khi cần.',
    ],
  },
  22: {
    lessonNumber: 22,
    title: 'Bài 22. Kiểu dữ liệu danh sách',
    keyTakeaways: [
      'Danh sách viết trong dấu [ ], chỉ số phần tử đầu là 0, cuối là -1 (hoặc len(a) - 1).',
      'Cắt lát a[m:n] lấy từ chỉ số m đến n - 1; toán tử + nối danh sách, * lặp danh sách, in kiểm tra tồn tại.',
      'Phần tử của danh sách có thể thay đổi trực tiếp bằng phép gán a[i] = giá_trị.',
    ],
  },
  23: {
    lessonNumber: 23,
    title: 'Bài 23. Một số lệnh làm việc với dữ liệu danh sách',
    keyTakeaways: [
      'append(x) thêm cuối; insert(i, x) chèn tại vị trí i; remove(x) xoá theo giá trị x; pop() xoá và trả về phần tử cuối.',
      'a.sort() thay đổi trực tiếp danh sách gốc a; sorted(a) tạo danh sách mới và giữ nguyên a.',
      'Các hàm tổng hợp thường dùng: len(a), sum(a), max(a), min(a), a.count(x), a.index(x).',
    ],
  },
  24: {
    lessonNumber: 24,
    title: 'Bài 24. Xâu kí tự',
    keyTakeaways: [
      'Xâu kí tự đặt trong nháy đơn hoặc nháy kép; dấu cách cũng được tính vào độ dài len(s).',
      'Xâu là kiểu bất biến (immutable): không thể gán s[0] = "A".',
      'Truy cập kí tự bằng s[i], cắt lát s[m:n], duyệt từng kí tự bằng for c in s:.',
    ],
  },
  25: {
    lessonNumber: 25,
    title: 'Bài 25. Một số lệnh làm việc với xâu kí tự',
    keyTakeaways: [
      'Mọi phương thức biến đổi xâu (upper, lower, replace, strip) đều trả về xâu mới, không sửa xâu gốc.',
      'split() tách xâu thành danh sách các từ (list); find(sub) trả về vị trí đầu tiên hoặc -1 nếu không có.',
      'count(sub) đếm số lần xuất hiện của xâu con; strip() bỏ khoảng trắng thừa hai đầu.',
    ],
  },
};

export function getQuestionsByStage(stageId: number): GameQuestion[] {
  return QUESTIONS.filter((q) => q.stageId === stageId);
}

export function getExplorerTitle(accuracyPercent: number, totalStars: number): {
  title: string;
  subtitle: string;
  tier: string;
} {
  if (accuracyPercent >= 90 && totalStars >= 13) {
    return {
      title: 'Huyền Thoại Tin Học 10',
      subtitle: 'Tư duy thuật toán sắc bén và nắm trọn 100% trọng tâm đề cương học kì I.',
      tier: 'Hạng Vàng Xuất Sắc',
    };
  }
  if (accuracyPercent >= 75 && totalStars >= 10) {
    return {
      title: 'Nhà Thám Hiểm Python Giỏi',
      subtitle: 'Nền tảng vững vàng từ kiến thức số đến lập trình Python, sẵn sàng bứt phá điểm cao.',
      tier: 'Hạng Bạc Ưu Tú',
    };
  }
  if (accuracyPercent >= 55) {
    return {
      title: 'Chiến Binh Thuật Toán',
      subtitle: 'Bạn đã vượt qua hành trình 5 chặng! Ôn kỹ các mục gợi ý bên dưới để đạt điểm tuyệt đối.',
      tier: 'Hạng Đồng Kiên Trì',
    };
  }
  return {
    title: 'Tân Binh Chinh Phục Tri Thức',
    subtitle: 'Khởi đầu đáng khen! Hãy xem lại bảng tổng hợp kiến thức và thử sức lại từng chặng nhé.',
    tier: 'Hạng Khởi Hành',
  };
}
