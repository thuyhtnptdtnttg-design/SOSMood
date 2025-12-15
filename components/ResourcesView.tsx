import React from 'react';
import { EMERGENCY_CONTACTS, WELLNESS_TIPS } from '../constants';
import { 
  Phone, BookOpen, ShieldAlert, Calculator, FlaskConical, Globe, 
  BookOpenCheck, History, Scale, PenTool, BrainCircuit, Dna, 
  GraduationCap, Target, Clock, Timer, Zap, Calendar, FileText, 
  Leaf, Eye, WifiOff, Moon, Activity, Heart, Music, Sun 
} from 'lucide-react';

const ResourcesView: React.FC = () => {
  
  const getIcon = (iconName: string, size: number = 24, className: string = "") => {
    switch (iconName) {
      case 'eye': return <Eye size={size} className={className} />;
      case 'book': return <BookOpen size={size} className={className} />;
      case 'wifi-off': return <WifiOff size={size} className={className} />;
      case 'moon': return <Moon size={size} className={className} />;
      case 'activity': return <Activity size={size} className={className} />;
      case 'heart': return <Heart size={size} className={className} />;
      case 'clock': return <Clock size={size} className={className} />;
      default: return <Leaf size={size} className={className} />;
    }
  };

  const getCardStyle = (index: number) => {
    const styles = [
      { bg: 'bg-sky-50', border: 'border-sky-100', iconBg: 'bg-sky-400', text: 'text-sky-700', hover: 'hover:border-sky-300' },
      { bg: 'bg-amber-50', border: 'border-amber-100', iconBg: 'bg-amber-400', text: 'text-amber-700', hover: 'hover:border-amber-300' },
      { bg: 'bg-rose-50', border: 'border-rose-100', iconBg: 'bg-rose-400', text: 'text-rose-700', hover: 'hover:border-rose-300' },
      { bg: 'bg-indigo-50', border: 'border-indigo-100', iconBg: 'bg-indigo-400', text: 'text-indigo-700', hover: 'hover:border-indigo-300' },
      { bg: 'bg-emerald-50', border: 'border-emerald-100', iconBg: 'bg-emerald-400', text: 'text-emerald-700', hover: 'hover:border-emerald-300' },
      { bg: 'bg-pink-50', border: 'border-pink-100', iconBg: 'bg-pink-400', text: 'text-pink-700', hover: 'hover:border-pink-300' },
    ];
    return styles[index % styles.length];
  };

  return (
    <div className="h-full overflow-y-auto p-6 bg-white md:rounded-2xl border border-emerald-100 shadow-sm">
      <h2 className="text-2xl font-extrabold text-slate-800 mb-8 flex items-center gap-3">
        <div className="bg-emerald-100 p-2 rounded-lg text-emerald-600">
           <BookOpen size={24} />
        </div>
        Tài liệu & Hỗ trợ
      </h2>

      {/* Wellness Tips Section */}
      <section className="mb-10">
        <h3 className="text-lg font-bold text-indigo-700 mb-5 flex items-center gap-2">
           <Leaf size={20} className="fill-indigo-200 text-indigo-600"/>
           Mẹo tâm lý & Cân bằng
        </h3>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 mb-6">
          {WELLNESS_TIPS.map((tip, idx) => {
            const style = getCardStyle(idx);
            return (
              <div 
                key={idx} 
                className={`${style.bg} ${style.border} p-5 rounded-2xl border transition-all duration-300 hover:-translate-y-1 hover:shadow-lg group`}
              >
                 <div className="flex items-start justify-between mb-4">
                    <div className={`${style.iconBg} w-12 h-12 rounded-2xl flex items-center justify-center text-white shadow-sm transform group-hover:scale-110 transition-transform duration-300`}>
                      {getIcon(tip.icon, 24)}
                    </div>
                    <div className="opacity-10 group-hover:opacity-30 transition-opacity">
                      {getIcon(tip.icon, 48, style.text)}
                    </div>
                 </div>
                 <h4 className={`font-bold text-lg mb-2 ${style.text}`}>{tip.title}</h4>
                 <p className="text-slate-600 text-sm leading-relaxed font-medium opacity-90">{tip.content}</p>
              </div>
            );
          })}
        </div>

        {/* Highlighted Advice Box */}
        <div className="bg-gradient-to-r from-violet-500 to-fuchsia-500 rounded-2xl p-6 text-white shadow-lg relative overflow-hidden">
            <div className="absolute top-0 right-0 opacity-10 transform translate-x-10 -translate-y-10">
               <Sun size={120} />
            </div>
            <h4 className="font-bold text-xl mb-4 flex items-center gap-2 relative z-10">
              <Heart size={24} className="fill-white/30" />
              Lời nhắn gửi từ SOS Mood
            </h4>
            <div className="grid md:grid-cols-2 gap-4 relative z-10">
               <div className="bg-white/10 backdrop-blur-sm p-3 rounded-xl border border-white/20">
                 <p className="font-semibold">🌿 Đừng giữ trong lòng</p>
                 <p className="text-sm opacity-90">Một nỗi buồn được chia sẻ là một nỗi buồn vơi đi một nửa.</p>
               </div>
               <div className="bg-white/10 backdrop-blur-sm p-3 rounded-xl border border-white/20">
                 <p className="font-semibold">💤 Ngủ đủ giấc</p>
                 <p className="text-sm opacity-90">Giấc ngủ là liều thuốc tốt nhất để não bộ chữa lành tổn thương.</p>
               </div>
               <div className="bg-white/10 backdrop-blur-sm p-3 rounded-xl border border-white/20">
                 <p className="font-semibold">🏃 Vận động</p>
                 <p className="text-sm opacity-90">Đi dạo, chạy bộ hay nhảy múa để đánh bay hormone căng thẳng.</p>
               </div>
               <div className="bg-white/10 backdrop-blur-sm p-3 rounded-xl border border-white/20">
                 <p className="font-semibold">💖 Bạn luôn có giá trị</p>
                 <p className="text-sm opacity-90">Điểm số hay thất bại nhất thời không định nghĩa con người bạn.</p>
               </div>
            </div>
        </div>
      </section>

      {/* Emergency Section */}
      <section className="mb-10">
        <h3 className="text-lg font-bold text-red-600 mb-4 flex items-center gap-2 border-b border-red-100 pb-2">
          <ShieldAlert size={20} className="fill-red-100" />
          Đường dây nóng (Khẩn cấp)
        </h3>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {EMERGENCY_CONTACTS.map((contact, idx) => (
            <div key={idx} className="bg-white p-4 rounded-xl border border-red-100 hover:shadow-md hover:border-red-300 transition-all relative overflow-hidden group">
              <div className="absolute right-0 top-0 w-24 h-24 bg-red-50 rounded-full -mr-10 -mt-10 group-hover:scale-125 transition-transform duration-500"></div>
              <h4 className="font-bold text-slate-800 relative z-10">{contact.name}</h4>
              <p className="text-sm text-slate-600 mt-1 mb-4 relative z-10 min-h-[40px]">{contact.description}</p>
              <a 
                href={`tel:${contact.number.replace(/\s/g, '')}`}
                className="inline-flex items-center gap-2 bg-red-50 text-red-600 px-4 py-2 rounded-lg font-bold text-sm group-hover:bg-red-600 group-hover:text-white transition-colors relative z-10 w-full justify-center"
              >
                <Phone size={16} />
                {contact.number}
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* School Skills Corner Section - Moved to bottom as requested? Or kept. I'll keep it but refine style slightly */}
      <section className="mb-8">
        <h3 className="text-lg font-bold text-emerald-700 mb-4 border-b border-emerald-100 pb-2 flex items-center gap-2">
          <GraduationCap size={20} className="text-emerald-500" />
          Góc kỹ năng học đường
        </h3>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {/* Concentration */}
          <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm hover:border-emerald-300 hover:shadow-md transition-all group">
            <h4 className="font-bold text-slate-800 flex items-center gap-2 mb-2 group-hover:text-emerald-700">
              <div className="bg-emerald-100 p-1.5 rounded-lg text-emerald-600">
                <Target className="w-4 h-4" />
              </div>
              Kỹ năng tập trung
            </h4>
            <p className="text-sm text-slate-600">
              Tắt thông báo điện thoại, dọn dẹp bàn học gọn gàng. Thực hành "Single-tasking" (đơn nhiệm) - chỉ làm một việc tại một thời điểm.
            </p>
          </div>

          {/* Time Management */}
          <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm hover:border-amber-300 hover:shadow-md transition-all group">
            <h4 className="font-bold text-slate-800 flex items-center gap-2 mb-2 group-hover:text-amber-700">
              <div className="bg-amber-100 p-1.5 rounded-lg text-amber-600">
                 <Clock className="w-4 h-4" />
              </div>
              Quản lý thời gian
            </h4>
            <p className="text-sm text-slate-600">
              Sử dụng <strong>Ma trận Eisenhower</strong>: Phân loại việc thành Quan trọng/Khẩn cấp. Ưu tiên giải quyết việc khó nhất vào lúc bạn tỉnh táo nhất.
            </p>
          </div>

          {/* Pomodoro */}
          <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm hover:border-rose-300 hover:shadow-md transition-all group">
            <h4 className="font-bold text-slate-800 flex items-center gap-2 mb-2 group-hover:text-rose-700">
              <div className="bg-rose-100 p-1.5 rounded-lg text-rose-600">
                 <Timer className="w-4 h-4" />
              </div>
              Pomodoro
            </h4>
            <p className="text-sm text-slate-600">
              Đặt đồng hồ 25 phút học tập trung cao độ, sau đó nghỉ ngắn 5 phút. Giúp não bộ không bị quá tải.
            </p>
          </div>

          {/* Quick Memory */}
          <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm hover:border-purple-300 hover:shadow-md transition-all group">
            <h4 className="font-bold text-slate-800 flex items-center gap-2 mb-2 group-hover:text-purple-700">
              <div className="bg-purple-100 p-1.5 rounded-lg text-purple-600">
                <Zap className="w-4 h-4" />
              </div>
              Ghi nhớ nhanh
            </h4>
            <p className="text-sm text-slate-600">
              Sử dụng <strong>Lặp lại ngắt quãng</strong> (Spaced Repetition). Liên kết kiến thức mới với hình ảnh sinh động.
            </p>
          </div>

          {/* Effective Note-taking */}
          <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm hover:border-blue-300 hover:shadow-md transition-all group">
            <h4 className="font-bold text-slate-800 flex items-center gap-2 mb-2 group-hover:text-blue-700">
              <div className="bg-blue-100 p-1.5 rounded-lg text-blue-600">
                 <FileText className="w-4 h-4" />
              </div>
              Ghi chú Cornell
            </h4>
            <p className="text-sm text-slate-600">
              Chia trang giấy làm 3 phần (Ghi chép chính, Từ khóa gợi nhớ, Tóm tắt). Hệ thống hóa kiến thức logic.
            </p>
          </div>

          {/* Weekly Planning */}
          <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm hover:border-teal-300 hover:shadow-md transition-all group">
            <h4 className="font-bold text-slate-800 flex items-center gap-2 mb-2 group-hover:text-teal-700">
              <div className="bg-teal-100 p-1.5 rounded-lg text-teal-600">
                 <Calendar className="w-4 h-4" />
              </div>
              Lập kế hoạch
            </h4>
            <p className="text-sm text-slate-600">
              Dành chiều Chủ nhật để lên lịch cho tuần mới. Ghi rõ "Block time" cho việc học, nghỉ ngơi và giải trí.
            </p>
          </div>
        </div>
      </section>

      {/* Exam Tips Section */}
      <section>
        <h3 className="text-lg font-bold text-teal-700 mb-4 border-b border-teal-100 pb-2 flex items-center gap-2">
          <BrainCircuit size={20} />
          Mẹo làm bài thi
        </h3>
        
        <div className="grid lg:grid-cols-2 gap-6">
          {/* Natural Sciences Column */}
          <div className="space-y-4">
            <h4 className="font-bold text-blue-700 flex items-center gap-2 bg-blue-50 p-3 rounded-lg border border-blue-100">
              <FlaskConical className="w-5 h-5" />
              I. KHỐI TỰ NHIÊN
            </h4>
            
            {/* Math */}
            <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm hover:border-blue-200 transition-colors">
              <h5 className="font-bold text-slate-800 flex items-center gap-2 mb-2">
                <Calculator className="w-4 h-4 text-blue-500" /> Môn Toán
              </h5>
              <ul className="text-sm text-slate-600 list-disc list-inside space-y-1">
                <li>Đọc nhanh toàn đề, đánh dấu câu dễ – trung bình – khó. Làm câu dễ trước.</li>
                <li>Tách bài toán dài thành bước nhỏ.</li>
                <li><strong>Trắc nghiệm:</strong> Thử đáp án, kiểm tra tính hợp lý.</li>
              </ul>
            </div>

            {/* Physics */}
            <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm hover:border-blue-200 transition-colors">
              <h5 className="font-bold text-slate-800 flex items-center gap-2 mb-2">
                <BrainCircuit className="w-4 h-4 text-blue-500" /> Môn Vật Lý
              </h5>
              <ul className="text-sm text-slate-600 list-disc list-inside space-y-1">
                <li>Viết nhanh công thức trước khi tính. Chú ý <strong>đơn vị</strong>!</li>
                <li>Trắc nghiệm: Loại đáp án vô lý (giá trị quá lớn/nhỏ).</li>
              </ul>
            </div>

             {/* Chemistry */}
             <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm hover:border-blue-200 transition-colors">
              <h5 className="font-bold text-slate-800 flex items-center gap-2 mb-2">
                <FlaskConical className="w-4 h-4 text-blue-500" /> Môn Hóa Học
              </h5>
              <ul className="text-sm text-slate-600 list-disc list-inside space-y-1">
                <li>Tính toán: Viết PTHH → Tỉ lệ mol → Tính theo chất giới hạn.</li>
                <li>Hữu cơ: Nhận dạng chuỗi phản ứng, tính số liên kết π.</li>
              </ul>
            </div>
          </div>

          {/* Social Sciences Column */}
          <div className="space-y-4">
            <h4 className="font-bold text-amber-700 flex items-center gap-2 bg-amber-50 p-3 rounded-lg border border-amber-100">
              <BookOpenCheck className="w-5 h-5" />
              II. KHỐI XÃ HỘI
            </h4>

            {/* Literature */}
            <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm hover:border-amber-200 transition-colors">
              <h5 className="font-bold text-slate-800 flex items-center gap-2 mb-2">
                <PenTool className="w-4 h-4 text-amber-600" /> Môn Ngữ Văn
              </h5>
              <ul className="text-sm text-slate-600 list-disc list-inside space-y-1">
                <li><strong>NLXH:</strong> Viết 5 ý (Giải thích, Phân tích, Chứng minh, Phản biện, Bài học).</li>
                <li><strong>NLVH:</strong> Nhớ 3 phần vàng (Hoàn cảnh, Ý nghĩa, Thông điệp).</li>
              </ul>
            </div>

            {/* History */}
            <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm hover:border-amber-200 transition-colors">
              <h5 className="font-bold text-slate-800 flex items-center gap-2 mb-2">
                <History className="w-4 h-4 text-amber-600" /> Môn Lịch Sử
              </h5>
              <ul className="text-sm text-slate-600 list-disc list-inside space-y-1">
                <li>Dùng <strong>Timeline</strong> để nhớ mốc sự kiện.</li>
                <li>Tư duy: Nguyên nhân → Diễn biến → Kết quả.</li>
              </ul>
            </div>

            {/* Geography */}
            <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm hover:border-amber-200 transition-colors">
              <h5 className="font-bold text-slate-800 flex items-center gap-2 mb-2">
                <Globe className="w-4 h-4 text-amber-600" /> Môn Địa Lý
              </h5>
              <ul className="text-sm text-slate-600 list-disc list-inside space-y-1">
                <li>Atlat: Chú ý bảng chú giải, tỉ lệ bản đồ.</li>
                <li>Biểu đồ: Cột (so sánh), Đường (xu hướng), Tròn (cơ cấu).</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ResourcesView;