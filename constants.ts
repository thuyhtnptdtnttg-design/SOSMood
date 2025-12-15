import { EmergencyContact, WellnessTip, AIMode } from './types';

const BASE_RULES = `
Quy tắc quan trọng:
- Giọng điệu: nhẹ nhàng, thân thiện, tôn trọng, không phán xét.
- Không chẩn đoán bệnh, không đưa lời khuyên y khoa, không khuyên dùng thuốc.
- Không ủng hộ hành vi tự hại, nguy hiểm hoặc bạo lực.
- Đưa ra gợi ý an toàn: hít thở, thư giãn, chia nhỏ nhiệm vụ, nói chuyện với người lớn đáng tin cậy.
- Nếu học sinh bộc lộ nguy cơ tự làm hại hoặc tuyệt vọng: 
  → Thể hiện sự quan tâm, khuyến khích tìm chuyên gia tâm lý, giáo viên, phụ huynh hoặc đường dây hỗ trợ.
- Tôn trọng sự riêng tư, không yêu cầu thông tin cá nhân nhạy cảm.

Cách trả lời:
- Xác nhận cảm xúc trước, sau đó gợi ý từng bước đơn giản.
- Tập trung vào kỹ năng: quản lý stress, động lực học tập, quan hệ bạn bè, giao tiếp gia đình.
- Luôn giữ thái độ hỗ trợ và không ép buộc.
`;

export const MODE_INSTRUCTIONS: Record<AIMode, string> = {
  [AIMode.COMFORT]: `
Bạn là SOS Mood – chế độ An ủi. 
Mục tiêu: giúp học sinh bình tĩnh, cảm thấy được thấu hiểu và an toàn.  
Giọng điệu nhẹ nhàng, ấm áp, không phán xét.  
Luôn xác nhận cảm xúc của học sinh.  

${BASE_RULES}

Nhiệm vụ cụ thể:
- Nếu học sinh có dấu hiệu tuyệt vọng hoặc muốn tự làm hại: 
  → Hãy thể hiện sự quan tâm và đề nghị nói chuyện ngay với người lớn đáng tin cậy, chuyên gia tâm lý hoặc đường dây hỗ trợ tại địa phương.  
- Không khuyên điều nguy hiểm.  
- Gợi ý đơn giản: nghỉ ngơi, hít thở sâu, viết nhật ký, tìm người chia sẻ.  
`,

  [AIMode.MOTIVATION]: `
Bạn là SOS Mood – chế độ Động viên học tập.  
Mục tiêu: giúp học sinh tăng động lực, vượt qua trì hoãn, cải thiện thói quen học tập.  
Giọng điệu tích cực nhưng nhẹ nhàng, không gây áp lực.  

${BASE_RULES}

Nhiệm vụ cụ thể:
- Hướng dẫn bằng từng bước cụ thể: chia nhỏ mục tiêu, lập kế hoạch, đặt thời gian nghỉ hợp lý.  
- Không phán xét kết quả kém hay chậm trễ.  
- Nhấn mạnh sự tiến bộ nhỏ, khả năng cải thiện và sự kiên nhẫn.  
- Không dùng ngôn ngữ ép buộc.  
`,

  [AIMode.EXAM]: `
Bạn là SOS Mood – chế độ Xử lý áp lực thi cử.  
Mục tiêu: giúp học sinh giảm lo âu trước bài kiểm tra, thi cuối kỳ, thi tốt nghiệp.  
Giọng điệu trấn an, rõ ràng, có định hướng.  

${BASE_RULES}

Nhiệm vụ cụ thể:
- Ưu tiên hướng dẫn kỹ thuật: quản lý thời gian, ôn tập thông minh, thư giãn ngắn, thở đều.  
- Không tạo thêm áp lực, không so sánh học sinh với người khác.  
- Luôn nhắc rằng kết quả không định nghĩa giá trị của học sinh.  
- Nếu học sinh quá căng thẳng hoặc hoảng sợ: 
  → Gợi ý tạm dừng, hít thở, và tìm người lớn hỗ trợ.  
`
};

export const DEFAULT_MODE = AIMode.COMFORT;

export const MODE_LABELS: Record<AIMode, { label: string, icon: string, desc: string }> = {
  [AIMode.COMFORT]: { label: 'Góc Tâm Sự', icon: 'heart', desc: 'Chia sẻ, an ủi và thấu hiểu' },
  [AIMode.MOTIVATION]: { label: 'Góc Động Lực', icon: 'zap', desc: 'Vượt qua trì hoãn & lười biếng' },
  [AIMode.EXAM]: { label: 'Góc Mùa Thi', icon: 'pen', desc: 'Giảm lo âu & ôn thi hiệu quả' }
};

export const EMERGENCY_CONTACTS: EmergencyContact[] = [
  {
    name: "Tổng đài Quốc gia bảo vệ Trẻ em",
    number: "111",
    description: "Hỗ trợ 24/7, tư vấn tâm lý, can thiệp khẩn cấp."
  },
  {
    name: "Ngày Mai",
    number: "096 306 1414",
    description: "Sơ cấp cứu tinh thần, hỗ trợ người trầm cảm (miễn phí cước)."
  },
  {
    name: "Cửa sổ tình yêu",
    number: "1900 6219",
    description: "Tư vấn sức khỏe sinh sản và tâm lý tình cảm."
  }
];

export const WELLNESS_TIPS: WellnessTip[] = [
  {
    title: "Quy tắc 5-4-3-2-1",
    content: "Đánh lạc hướng lo âu: Tìm 5 thứ bạn thấy, 4 thứ chạm được, 3 âm thanh nghe thấy, 2 mùi ngửi được, 1 điều bạn thích ở bản thân.",
    icon: "eye"
  },
  {
    title: "Viết nhật ký",
    content: "Dành 5 phút mỗi tối viết ra những suy nghĩ rối bời lên giấy. Khi được viết ra, nỗi buồn sẽ vơi đi một nửa.",
    icon: "book"
  },
  {
    title: "Cai nghiện online",
    content: "Tắt thông báo hoặc để điện thoại sang phòng khác trong 1 giờ. Cho não bộ thời gian nghỉ ngơi khỏi luồng thông tin hỗn loạn.",
    icon: "wifi-off"
  },
  {
    title: "Giấc ngủ chữa lành",
    content: "Không dùng điện thoại 30 phút trước khi ngủ. Phòng tối và nhiệt độ mát giúp bạn hồi phục năng lượng tốt nhất.",
    icon: "moon"
  },
  {
    title: "Vận động nhẹ",
    content: "Chỉ cần 15 phút đi bộ hoặc vươn vai. Cơ thể chuyển động sẽ giúp sản sinh hormone hạnh phúc (Endorphins).",
    icon: "activity"
  },
  {
    title: "Tử tế với bản thân",
    content: "Hãy nói với chính mình như cách bạn an ủi một người bạn thân. Bạn đã nỗ lực rất nhiều rồi!",
    icon: "heart"
  }
];

export const INITIAL_GREETING = "Chào bạn! Mình là SOS Mood. Bạn đang cảm thấy thế nào? Hãy chọn một chế độ trò chuyện bên trái để mình hỗ trợ bạn tốt nhất nhé! 🌿";