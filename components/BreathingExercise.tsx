import React, { useState, useEffect } from 'react';
import { Play, Pause, RefreshCw } from 'lucide-react';

const BreathingExercise: React.FC = () => {
  const [isActive, setIsActive] = useState(false);
  const [text, setText] = useState('Sẵn sàng?');
  const [scale, setScale] = useState(1);
  const [cycle, setCycle] = useState(0); // 0: inhale, 1: hold, 2: exhale

  useEffect(() => {
    let interval: any;

    if (isActive) {
      const runCycle = () => {
        // Inhale (4s)
        setCycle(0);
        setText('Hít vào...');
        setScale(1.5);
        
        setTimeout(() => {
          if (!isActive) return;
          // Hold (4s)
          setCycle(1);
          setText('Giữ hơi...');
          setScale(1.5);
          
          setTimeout(() => {
            if (!isActive) return;
            // Exhale (4s)
            setCycle(2);
            setText('Thở ra...');
            setScale(1);
          }, 4000);
        }, 4000);
      };

      runCycle();
      interval = setInterval(runCycle, 12000); // Total cycle 12s
    } else {
      setText('Sẵn sàng?');
      setScale(1);
      setCycle(0);
      clearInterval(interval);
    }

    return () => clearInterval(interval);
  }, [isActive]);

  const toggleExercise = () => {
    setIsActive(!isActive);
  };

  return (
    <div className="flex flex-col items-center justify-center h-full p-6 bg-white rounded-2xl shadow-sm border border-emerald-100 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-teal-300 to-emerald-300"></div>

      <h2 className="text-2xl font-bold text-teal-800 mb-6">Thư giãn cùng hơi thở</h2>
      <p className="text-slate-500 mb-10 text-center max-w-md">
        Hít thở sâu giúp giảm nhịp tim và làm dịu hệ thần kinh ngay lập tức. Hãy thử bài tập 4-4-4 nhé.
      </p>

      <div className="relative flex items-center justify-center w-64 h-64 mb-10">
        {/* Outer Circle Animation */}
        <div 
          className={`absolute w-40 h-40 bg-teal-200 rounded-full opacity-30 transition-all duration-[4000ms] ease-in-out blur-xl`}
          style={{ transform: `scale(${isActive ? scale * 1.6 : 1})` }}
        ></div>
         <div 
          className={`absolute w-40 h-40 bg-emerald-200 rounded-full opacity-40 transition-all duration-[4000ms] ease-in-out`}
          style={{ transform: `scale(${isActive ? scale * 1.4 : 1})` }}
        ></div>
        
        {/* Inner Circle */}
        <div 
          className={`relative z-10 w-44 h-44 bg-gradient-to-br from-teal-400 to-emerald-500 rounded-full flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-teal-200 transition-all duration-[4000ms] ease-in-out`}
          style={{ transform: `scale(${isActive ? scale : 1})` }}
        >
          {text}
        </div>
      </div>

      <button
        onClick={toggleExercise}
        className={`flex items-center gap-2 px-8 py-3 rounded-full font-bold shadow-md transition-all ${
          isActive 
            ? 'bg-amber-100 text-amber-700 hover:bg-amber-200 border border-amber-200' 
            : 'bg-teal-600 text-white hover:bg-teal-700 hover:shadow-lg'
        }`}
      >
        {isActive ? <><Pause size={20} /> Tạm dừng</> : <><Play size={20} /> Bắt đầu</>}
      </button>
    </div>
  );
};

export default BreathingExercise;