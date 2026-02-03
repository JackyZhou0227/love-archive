import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { coupleData } from '../data/couple';
import FlipCard from '../components/FlipCard';
import { Heart, ChevronDown } from 'lucide-react';

export default function Hero() {
  const [timeElapsed, setTimeElapsed] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  useEffect(() => {
    const startDate = new Date(coupleData.startDate);

    const calculateTime = () => {
      const now = new Date();
      const diff = now.getTime() - startDate.getTime();

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diff % (1000 * 60)) / 1000);

      setTimeElapsed({ days, hours, minutes, seconds });
    };

    calculateTime();
    const interval = setInterval(calculateTime, 1000);

    return () => clearInterval(interval);
  }, []);

  const scrollToTimeline = () => {
    const timelineSection = document.getElementById('timeline');
    if (timelineSection) {
      timelineSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-pink-50 via-pink-100/50 to-white">
      {/* 背景装饰 */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute top-20 left-10 w-32 h-32 rounded-full bg-pink-200/30 blur-3xl"
          animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 4, repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-40 right-20 w-48 h-48 rounded-full bg-rose-200/30 blur-3xl"
          animate={{ scale: [1.2, 1, 1.2], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 5, repeat: Infinity }}
        />
        <motion.div
          className="absolute top-1/3 right-1/4 w-24 h-24 rounded-full bg-pink-300/20 blur-2xl"
          animate={{ y: [-20, 20, -20] }}
          transition={{ duration: 6, repeat: Infinity }}
        />
      </div>

      {/* 主内容 */}
      <div className="relative z-10 flex flex-col items-center px-4">
        {/* 标题 */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-4xl sm:text-5xl md:text-6xl font-bold text-pink-600 mb-2 font-['Dancing_Script'] text-center"
        >
          {coupleData.title}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-pink-500/80 text-sm sm:text-base mb-8 text-center"
        >
          {coupleData.subtitle}
        </motion.p>

        {/* 头像和心脏区域 */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.6, type: "spring" }}
          className="relative mb-10 w-full max-w-4xl"
        >
          {/* 头像和爱心层 */}
          <div className="flex items-center justify-center gap-12 sm:gap-32 relative z-10">
            {/* 男生头像 */}
            <motion.div
              className="relative"
              whileHover={{ scale: 1.1 }}
              animate={{ y: [0, -8, 0] }}
              transition={{ y: { duration: 3, repeat: Infinity, ease: "easeInOut" } }}
            >
              <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-full overflow-hidden border-4 border-pink-300 shadow-lg shadow-pink-200">
                <img
                  src={coupleData.avatars.him}
                  alt={coupleData.names.him}
                  className="w-full h-full object-cover"
                />
              </div>
              <motion.div
                className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-pink-500 text-white text-xs px-3 py-1 rounded-full whitespace-nowrap"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.2 }}
              >
                {coupleData.names.him}
              </motion.div>
            </motion.div>

            {/* 中间爱心 */}
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 0.8, repeat: Infinity, repeatDelay: 0.3 }}
              className="relative z-20"
            >
              <Heart className="w-20 h-20 text-pink-500 fill-pink-500" />
            </motion.div>

            {/* 女生头像 */}
            <motion.div
              className="relative"
              whileHover={{ scale: 1.1 }}
              animate={{ y: [0, -8, 0] }}
              transition={{ y: { duration: 3, repeat: Infinity, ease: "easeInOut", delay: 0.5 } }}
            >
              <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-full overflow-hidden border-4 border-pink-300 shadow-lg shadow-pink-200">
                <img
                  src={coupleData.avatars.her}
                  alt={coupleData.names.her}
                  className="w-full h-full object-cover"
                />
              </div>
              <motion.div
                className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-pink-500 text-white text-xs px-3 py-1 rounded-full whitespace-nowrap"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.4 }}
              >
                {coupleData.names.her}
              </motion.div>
            </motion.div>
          </div>

          {/* 心电图背景层 */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="flex items-center w-full justify-between px-12 sm:px-24">
              {/* 左侧心电图 */}
              <svg width="220" height="80" className="hidden sm:block" viewBox="0 0 220 80">
                <motion.path
                  d="M0 40 L80 40 L90 10 L105 70 L120 10 L135 70 L145 40 L220 40"
                  fill="none"
                  stroke="#FF69B4"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeOpacity="0.6"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: [0, 1] }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    repeatDelay: 0.5,
                    ease: "easeInOut"
                  }}
                />
              </svg>

              {/* 右侧心电图 */}
              <svg width="220" height="80" className="hidden sm:block" viewBox="0 0 220 80">
                <motion.path
                  d="M0 40 L75 40 L85 10 L100 70 L115 10 L130 70 L140 40 L220 40"
                  fill="none"
                  stroke="#FF69B4"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeOpacity="0.6"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: [0, 1] }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    repeatDelay: 0.5,
                    delay: 1,
                    ease: "easeInOut"
                  }}
                />
              </svg>
            </div>
          </div>
        </motion.div>

        {/* 倒计时 */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="flex gap-3 sm:gap-6 mb-6"
        >
          <FlipCard value={timeElapsed.days} label="天" minDigits={2} />
          <FlipCard value={timeElapsed.hours} label="时" minDigits={2} />
          <FlipCard value={timeElapsed.minutes} label="分" minDigits={2} />
          <FlipCard value={timeElapsed.seconds} label="秒" minDigits={2} />
        </motion.div>

        {/* 开始日期 */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="flex items-center gap-2 text-pink-500/70 text-sm mb-10"
        >
          <Heart className="w-4 h-4 fill-pink-400" />
          <span>From 2023.05.20 13:14</span>
          <Heart className="w-4 h-4 fill-pink-400" />
        </motion.div>

        {/* 滚动提示 */}
        <motion.button
          onClick={scrollToTimeline}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, y: [0, 10, 0] }}
          transition={{
            opacity: { delay: 1.8 },
            y: { duration: 2, repeat: Infinity }
          }}
          className="flex flex-col items-center text-pink-400 hover:text-pink-600 transition-colors"
        >
          <span className="text-sm mb-2">探索我们的回忆</span>
          <ChevronDown className="w-6 h-6" />
        </motion.button>
      </div>
    </section>
  );
}
