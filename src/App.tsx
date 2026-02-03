import { useEffect } from 'react';
import Hero from './sections/Hero';
import Timeline from './sections/Timeline';
import LoveMap from './sections/LoveMap';
import Diary from './sections/Diary';
import Footer from './sections/Footer';
import FallingPetals from './components/FallingPetals';
import './App.css';

function App() {
  useEffect(() => {
    // 添加平滑滚动
    document.documentElement.style.scrollBehavior = 'smooth';
    
    return () => {
      document.documentElement.style.scrollBehavior = 'auto';
    };
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-50 via-white to-pink-50/30">
      {/* 飘落花瓣效果 */}
      <FallingPetals />
      
      {/* 主内容 */}
      <main className="relative">
        <Hero />
        <Timeline />
        <LoveMap />
        <Diary />
        <Footer />
      </main>
    </div>
  );
}

export default App;
