/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, useScroll, useTransform, AnimatePresence } from "motion/react";
import { BrowserRouter, Routes, Route, Link, useLocation } from "react-router-dom";
import { 
  Home, 
  User, 
  Briefcase, 
  Code, 
  ArrowRight, 
  Mail,
  ExternalLink,
  ChevronRight,
  MessageCircle,
  Target, // 新增用于愿景图标
  Compass, // 新增用于愿景图标
  Rocket, // 新增用于愿景图标
  Lightbulb, // 新增用于HR理解图标
  Users, // HR页面图标
  LineChart, // HR页面图标
  BookOpen, // HR页面图标
  HeartHandshake, // HR页面图标
  BriefcaseBusiness, // HR页面图标
  Coffee, // 关于我页面图标
  Camera, // 关于我页面图标
  Quote, // 关于我页面图标
  Music, // 关于我页面图标
  Gamepad2, // 关于我页面图标
  Sparkles,
  Map,
  Film, // 胶片/影视图标
  Tv, // 影视/UP主图标
  Trophy, // 足球/体育图标
  PlayCircle, // 播放按钮图标
  Disc3, // 黑胶唱片图标
  PauseCircle // 暂停按钮图标
} from "lucide-react";
import { useRef, useState, useEffect } from "react";
import { Lock, Unlock } from "lucide-react";

const Navbar = () => {
  const location = useLocation();
  const isActive = (path: string) => location.pathname === path ? 'text-zinc-900 font-bold' : '';
  const isHome = location.pathname === '/';

  // 原本的代码里有这段，我刚才覆盖的时候把它去掉了，现在恢复回来：
  // 首页本来就不显示这个顶部导航栏！首页有自己的导航按钮
  if (isHome) return null;

  return (
    <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-6xl">
      <div className="bg-white/80 backdrop-blur-md border border-zinc-200 rounded-2xl px-6 py-4 flex items-center justify-between shadow-sm">
        <Link to="/" className="flex items-center gap-2 font-semibold text-xl tracking-tight cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <div className="w-8 h-8 bg-zinc-900 rounded-lg flex items-center justify-center text-white">
            <Home size={18} />
          </div>
          <span>Baogu</span>
        </Link>
        
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-zinc-600">
          <Link to="/" className={`hover:text-zinc-900 transition-colors ${isActive('/')}`}>首页</Link>
          <Link to="/mainline" className={`hover:text-zinc-900 transition-colors ${isActive('/mainline')}`}>主线</Link>
          <Link to="/vision" className={`hover:text-zinc-900 transition-colors ${isActive('/vision')}`}>愿景</Link>
          <Link to="/works" className={`hover:text-zinc-900 transition-colors ${isActive('/works')}`}>作品集</Link>
          <Link to="/about" className={`hover:text-zinc-900 transition-colors ${isActive('/about')}`}>关于我</Link>
        </div>

        <button onClick={() => document.getElementById('footer')?.scrollIntoView({ behavior: 'smooth' })} className="bg-zinc-900 text-white px-5 py-2 rounded-xl text-sm font-medium flex items-center gap-2 hover:bg-zinc-800 transition-all group">
          联系我
          <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
    </nav>
  );
};

const Character = () => {
  return (
    <div className="relative w-80 h-[550px] mx-auto flex flex-col items-center">
      {/* Character Shadow */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-56 h-12 bg-black/15 rounded-[100%] blur-md"></div>

      {/* Character Body */}
      <motion.div 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.8 }}
        className="relative w-full h-full flex flex-col items-center"
      >
        {/* Hair - Shaggy and covering face */}
        <div className="absolute top-0 w-44 h-48 z-20">
          <svg viewBox="0 0 100 100" className="w-full h-full">
            <path 
              d="M10,50 
                 C10,10 90,10 90,50 
                 C95,75 80,90 50,90 
                 C20,90 5,75 10,50" 
              fill="#000" 
            />
            {/* Strands on top */}
            <path d="M40,15 Q35,0 25,5" stroke="#000" strokeWidth="4" fill="none" strokeLinecap="round" />
            <path d="M50,15 Q55,0 65,5" stroke="#000" strokeWidth="4" fill="none" strokeLinecap="round" />
            <path d="M45,12 Q45,-5 50,5" stroke="#000" strokeWidth="3" fill="none" strokeLinecap="round" />
            
            {/* Bangs peek-a-boo */}
            <path d="M35,45 Q45,65 55,50" fill="#000" />
            <path d="M65,45 Q55,65 45,50" fill="#000" />
          </svg>
        </div>

        {/* Face - Partially hidden */}
        <div className="absolute top-16 w-18 h-22 bg-[#fceae0] rounded-full z-10">
          {/* Eye peeking through hair */}
          <div className="absolute top-12 left-5 w-3 h-3 bg-black/90 rounded-full"></div>
        </div>

        {/* Oversized White T-Shirt */}
        <div className="absolute top-36 w-64 h-72 bg-white rounded-t-[50px] rounded-b-[30px] z-0 shadow-sm">
          {/* Sleeves */}
          <div className="absolute top-0 -left-6 w-16 h-40 bg-white rounded-l-3xl rotate-[3deg]"></div>
          <div className="absolute top-0 -right-6 w-16 h-40 bg-white rounded-r-3xl -rotate-[3deg]"></div>
          
          {/* Hands peeking out */}
          <div className="absolute top-36 -left-8 w-8 h-8 bg-[#fceae0] rounded-full"></div>
          <div className="absolute top-36 -right-8 w-8 h-8 bg-[#fceae0] rounded-full"></div>
        </div>

        {/* Baggy Wide-Leg Pants */}
        <div className="absolute top-[400px] w-60 h-48 flex gap-1 z-[-1]">
          <div className="flex-1 bg-[#0f101a] rounded-t-2xl rounded-b-[50px] shadow-inner"></div>
          <div className="flex-1 bg-[#0f101a] rounded-t-2xl rounded-b-[50px] shadow-inner"></div>
        </div>
      </motion.div>
    </div>
  );
};

const Hero = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  // 这些是滚动时的视差效果变量，不再绑定到固定的标题上，避免冲突
  const parallaxY = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const parallaxOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  // 用于手动切换的图片和背景数据
  const heroData = [
    { image: "/hero.png.jpg", bgColor: "#81985f" }, // 第一张图片和原本的浅绿色
    { image: "/avatar2.jpg.jpg", bgColor: "#605646" }, // 第二张图片和棕色
  ];
  
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleNextImage = () => {
    setCurrentIndex((prev) => (prev + 1) % heroData.length);
  };

  const location = useLocation();
  const [showInterface, setShowInterface] = useState(false);

  // 每次进入首页重置状态
  useEffect(() => {
    setShowInterface(false);
  }, [location.key]);

  return (
    <motion.section 
      id="home" 
      ref={containerRef} 
      animate={{ backgroundColor: heroData[currentIndex].bgColor }}
      transition={{ duration: 1.5, ease: "easeInOut" }}
      className={`relative h-screen flex flex-col items-center justify-start overflow-hidden`}
    >
      <motion.div 
        key={`hero-title-${location.key}`} // 给标题也加上同样的 key 强制刷新动画
        className="relative z-20 text-center px-4 max-w-5xl mx-auto w-full"
        initial={{ y: "45vh" }} 
        animate={{ y: 32 }} 
        transition={{ duration: 1.5, delay: 5.0, ease: [0.16, 1, 0.3, 1] }}
        onAnimationComplete={() => setShowInterface(true)} // 动画完成后触发界面显示
      >
        <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl tracking-tighter leading-[1.1] text-white drop-shadow-md flex justify-center items-center">
          {/* 第1个字：你 */}
          <motion.span
            key={`hero-char1-${location.key}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          >
            你
          </motion.span>
          
          {/* 第2个字：好 */}
          <motion.span
            key={`hero-char2-${location.key}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.7 }}
          >
            好
          </motion.span>

          {/* 标点：！ */}
          <motion.span
            key={`hero-char3-${location.key}`}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 1.5, type: "spring", stiffness: 150 }}
            className="mr-2 md:mr-4"
          >
            ！
          </motion.span>

          {/* 第3个字：我 */}
          <motion.span
            key={`hero-char4-${location.key}`}
            initial={{ opacity: 0, filter: "blur(10px)", x: -10 }}
            animate={{ opacity: 1, filter: "blur(0px)", x: 0 }}
            transition={{ duration: 0.8, delay: 2.2, ease: "easeOut" }}
          >
            我
          </motion.span>

          {/* 第4个字：是 */}
          <motion.span
            key={`hero-char5-${location.key}`}
            initial={{ opacity: 0, filter: "blur(10px)", x: -10 }}
            animate={{ opacity: 1, filter: "blur(0px)", x: 0 }}
            transition={{ duration: 0.8, delay: 2.7, ease: "easeOut" }}
          >
            是
          </motion.span>

          {/* 名字：苞谷🌽 */}
          <motion.span
            key={`hero-name-${location.key}`} // 给名字也加上 key
            initial={{ opacity: 0, filter: "blur(15px)", scale: 1.1 }}
            animate={{ opacity: 1, filter: "blur(0px)", scale: 1 }}
            transition={{ duration: 1.2, delay: 3.4, ease: "easeOut" }}
            className="italic text-white drop-shadow-lg ml-1"
          >
            苞谷🌽
          </motion.span>
        </h1>
      </motion.div>

      <AnimatePresence>
        {showInterface && (
          <motion.div 
            key={`hero-bottom-${location.key}`}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2 }} // 移除 delay，因为现在由 onAnimationComplete 触发
            className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-2xl flex justify-between items-center pb-12 px-4 h-[65vh]"
            style={{ y: parallaxY, opacity: parallaxOpacity, zIndex: 10 }}
          >
        {/* Left Navigation Items */}
        <div className="flex flex-col gap-24 z-20 translate-x-8 -translate-y-12">
          <Link to="/mainline" className="text-2xl font-bold text-white hover:text-zinc-200 transition-colors drop-shadow-md">
            主线
          </Link>
          <Link to="/vision" className="text-2xl font-bold text-white hover:text-zinc-200 transition-colors drop-shadow-md">
            愿景
          </Link>
        </div>

        {/* Center Image with Navigation Button */}
        <div className="w-full max-w-md relative z-10 mx-auto self-end h-full flex items-end justify-center group">
          <AnimatePresence mode="popLayout">
            <motion.img 
              key={currentIndex}
              src={heroData[currentIndex].image} 
              alt={`Hero Character ${currentIndex + 1}`} 
              initial={{ opacity: 0, x: 50, filter: "blur(4px)" }}
              animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, x: -50, filter: "blur(4px)" }}
              transition={{ duration: 0.8, ease: "easeInOut" }}
              className="w-full h-auto max-h-[65vh] object-contain object-bottom absolute bottom-0 pointer-events-none" 
            />
          </AnimatePresence>
          
          {/* Next Button */}
          {heroData.length > 1 && (
            <button 
              onClick={handleNextImage}
              className="absolute right-0 top-1/3 -translate-y-1/2 translate-x-1/2 w-12 h-12 bg-white/20 hover:bg-white/40 backdrop-blur-md border border-white/30 rounded-full flex items-center justify-center text-white shadow-lg opacity-0 group-hover:opacity-100 transition-all duration-300 z-30 cursor-pointer"
              aria-label="Next image"
            >
              <ChevronRight size={24} />
            </button>
          )}
        </div>

        {/* Right Navigation Items */}
        <div className="flex flex-col gap-24 z-20 items-end -translate-x-8 -translate-y-12">
          <Link to="/works" className="text-2xl font-bold text-white hover:text-zinc-200 transition-colors drop-shadow-md">
            作品集
          </Link>
          <Link to="/about" className="text-2xl font-bold text-white hover:text-zinc-200 transition-colors drop-shadow-md">
            关于我
          </Link>
        </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  );
};

const About = () => {
  const [currentRecordIndex, setCurrentRecordIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // 中心图片的轮播状态
  const [currentCenterImageIndex, setCurrentCenterImageIndex] = useState(0);
  const centerImagesData = [
    {
      src: "/life-center-1.jpg",
      text: "B站影视飓风狂热粉丝"
    },
    {
      src: "/life-center-2.jpg",
      text: "同时爱着旅游博主Links"
    }
  ];

  // “我的生活”板块相册 1 的轮播状态
  const [lifeAlbum1Index, setLifeAlbum1Index] = useState(0);
  const [isAlbum1Transitioning, setIsAlbum1Transitioning] = useState(false);
  const lifeAlbum1Images = [
    "/album1-1.jpg",
    "/album1-2.jpg",
    "/album1-3.jpg",
    "/album1-4.jpg",
    "/album1-5.jpg",
    "/album1-6.jpg",
    "/album1-7.jpg",
    "/album1-8.jpg",
    "/album1-9.jpg",
    "/album1-10.jpg"
  ];

  // “我的生活”板块相册 2 的轮播状态
  const [lifeAlbum2Index, setLifeAlbum2Index] = useState(0);
  const [isAlbum2Transitioning, setIsAlbum2Transitioning] = useState(false);
  const lifeAlbum2Images = [
    "/album2-1.jpg.jpg",
    "/album2-2.jpg.jpg",
    "/album2-3.jpg.jpg",
    "/album2-4.jpg.jpg",
    "/album2-5.jpg.jpg",
    "/album2-6.jpg.jpg",
    "/album2-7.jpg.jpg",
    "/album2-8.jpg.jpg",
    "/album2-9.jpg.jpg",
    "/album2-10.jpg.jpg"
  ];

  // 日记本状态
  const [diaryIndex, setDiaryIndex] = useState(0);
  const diaryEntries = [
    {
      date: "写于某个微风沉醉的夜晚",
      content: (
        <div className="text-center">
          你好,<br />
          不知何时何地的我,<br />
          今天我们的心有区别了吗？
        </div>
      )
    },
    {
      date: "写于某个微风沉醉的夜晚",
      content: (
        <div className="text-left text-lg md:text-xl">
          成长的好处是，你试过了很多角色，单纯天真的少年，卑微谨慎的小阳，绝望无助的靶子，仗义勇敢的出头鸟，妥协软弱的逃兵，坚韧勇敢的硬咖，虚荣贪婪的大意人，有情有义的倔驴，掌控全局的老大，掏心掏肺的冤大头，欲语泪先流的委屈者，万箭穿心的微死人，巧舌如簧的诡辩者⋯
        </div>
      )
    },
    {
      date: "写于某个微风沉醉的夜晚",
      content: (
        <div className="text-left text-lg md:text-xl">
          或害怕恐惧，或飞扬自信，各种心境轮番走过，各种结局深度体会。<br /><br />
          或许还需要几年的历练，才可以不遗憾也不犹豫地大刀起落，留下那些你真正有感应，身心合一的角色，和不纠结的取舍以及你看穿了的诱惑。
        </div>
      )
    }
  ];

  // 模拟的唱片数据 (可以替换为你真实的音频链接和封面)
  const records = [
    { id: 1, color: "bg-red-800", title: "David Tao - 陶喆", audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3", coverUrl: "/record-1.jpg" },
    { id: 2, color: "bg-blue-800", title: "Blonde - Frank Ocean", audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3", coverUrl: "/record-2.jpg" },
    { id: 3, color: "bg-yellow-600", title: "署前街少年 - 赵雷", audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3", coverUrl: "/record-3.jpg" },
    { id: 4, color: "bg-purple-800", title: "Groupies 吉他手 - 陈绮贞", audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3", coverUrl: "/record-4.jpg" },
  ];

  const currentRecord = records[currentRecordIndex];

  const handleNextRecord = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentRecordIndex((prev) => (prev + 1) % records.length);
    setIsPlaying(false);
    if (audioRef.current) {
      audioRef.current.pause();
    }
  };

  const handleVinylClick = (url: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.src = url;
      audioRef.current.play();
      setIsPlaying(true);
    }
  };

  // 收起唱片（不再需要，因为现在只有一张）
  // 保持函数防止报错，或者直接删除并在jsx中移除调用
  const handleCloseRecord = () => {};

  return (
    <section id="about" className="min-h-screen pt-32 pb-20 bg-zinc-50">
      <div className="max-w-6xl mx-auto px-6">
        
        {/* 标题区 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-24"
        >
          <h2 className="font-serif text-5xl md:text-6xl tracking-tight mb-6">苞谷的小窝</h2>
          <p className="text-xl text-zinc-500 max-w-2xl mx-auto">
            大大的世界，要率真地感受
          </p>
        </motion.div>

        {/* 1. 我的喜欢 */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-32"
        >
          <div className="flex items-center gap-4 mb-10">
            <div className="w-12 h-12 bg-hero-green/10 text-hero-green rounded-full flex items-center justify-center">
              <Sparkles size={24} />
            </div>
            <h3 className="text-3xl font-bold font-serif text-zinc-900">我的喜欢</h3>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* 卡片 1: 音乐 (单唱片展示) - 占据左侧 5 列 */}
            <div className="lg:col-span-5 flex flex-col items-center justify-center relative min-h-[300px]">
              {/* 音频播放器 (隐藏) */}
              <audio ref={audioRef} onEnded={() => setIsPlaying(false)} />
              
              {/* 单个专辑展示 */}
              <div className="relative flex items-center justify-center scale-[1.15] z-50">
                {/* 侧滑出来的黑胶唱片 */}
                <div 
                  onClick={(e) => handleVinylClick(currentRecord.audioUrl, e)}
                  className={`absolute w-[100px] h-[100px] rounded-full border-[4px] border-[#111] bg-[#222] flex items-center justify-center shadow-2xl transition-all duration-700 ease-in-out cursor-pointer hover:scale-105 translate-x-[55px] opacity-100
                    ${isPlaying ? 'animate-spin' : ''}
                  `}
                  style={{ 
                    animationDuration: '4s',
                    animationTimingFunction: 'linear'
                  }}
                >
                  {/* 唱片纹理 */}
                  <div className="absolute inset-1 rounded-full border border-[#333] opacity-30 pointer-events-none"></div>
                  <div className="absolute inset-2 rounded-full border border-[#333] opacity-30 pointer-events-none"></div>
                  <div className="absolute inset-3 rounded-full border border-[#333] opacity-30 pointer-events-none"></div>
                  
                  {/* 唱片芯 */}
                  <div className={`w-10 h-10 rounded-full ${currentRecord.color} border border-[#111] flex items-center justify-center relative overflow-hidden bg-zinc-800`}>
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-[#111] border border-white/20 z-10"></div>
                    
                    {/* 播放状态图标 */}
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center z-20 backdrop-blur-[1px] opacity-0 hover:opacity-100 transition-opacity">
                      {isPlaying ? <PauseCircle size={16} className="text-white" /> : <PlayCircle size={16} className="text-white" />}
                    </div>
                  </div>
                </div>

                {/* 正方形专辑封面 */}
                <div 
                  className="relative w-[120px] h-[120px] bg-zinc-800 rounded-lg shadow-xl overflow-hidden z-10"
                >
                  {currentRecord.coverUrl ? (
                    <img src={currentRecord.coverUrl} alt={currentRecord.title} className="w-full h-full object-cover" />
                  ) : (
                    <div className={`w-full h-full flex flex-col items-center justify-center ${currentRecord.color} bg-opacity-50`}>
                      <Disc3 size={32} className="text-white/50 mb-2" />
                      <span className="text-xs font-bold text-white/70 text-center px-2 leading-tight">ALBUM<br/>COVER</span>
                    </div>
                  )}
                </div>
              </div>
              
              {/* 控制和状态区 */}
              <div className="mt-12 flex flex-col items-center gap-3">
                <p className="text-zinc-500 text-sm font-medium text-center">
                  {currentRecord.title}
                </p>
                <button 
                  onClick={handleNextRecord}
                  className="flex items-center gap-1 text-xs font-medium text-zinc-500 hover:text-zinc-900 bg-zinc-100 hover:bg-zinc-200 px-4 py-2 rounded-full transition-colors"
                >
                  <span>下一张</span>
                  <ChevronRight size={14} />
                </button>
              </div>
            </div>

            {/* 卡片 2: 中心和右侧的图片区域 - 占据剩余的 7 列 */}
            <div className="lg:col-span-7 flex flex-col gap-6 h-auto">
              <div className="flex gap-6 h-[280px]">
                {/* 中心图片 (带轮播功能) */}
                <div className="flex-1 flex flex-col group">
                  <div className="w-full h-full rounded-3xl overflow-hidden relative shadow-sm bg-zinc-100 flex items-center justify-center">
                    <img 
                      src={centerImagesData[currentCenterImageIndex].src} 
                      alt="中心图片" 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                    />
                    
                    {/* 切换按钮 */}
                    <button
                      onClick={() => setCurrentCenterImageIndex((prev) => (prev + 1) % centerImagesData.length)}
                      className="absolute bottom-4 right-4 bg-black/30 hover:bg-black/50 backdrop-blur-md text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 z-10"
                      title="切换下一张图片"
                    >
                      <ChevronRight size={18} />
                    </button>
                    
                    {/* 指示器 */}
                    <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
                      {centerImagesData.map((_, idx) => (
                        <div 
                          key={idx} 
                          className={`h-1.5 rounded-full transition-all duration-300 ${idx === currentCenterImageIndex ? 'w-4 bg-white' : 'w-1.5 bg-white/50'}`}
                        />
                      ))}
                    </div>
                  </div>
                  
                  {/* 图片下方的文案 */}
                  <div className="mt-4 text-center">
                    <p className="text-zinc-600 font-serif text-lg md:text-xl italic transition-all duration-300">
                      "{centerImagesData[currentCenterImageIndex].text}"
                    </p>
                  </div>
                </div>

                {/* 右侧图片 */}
                <div className="flex-1 flex flex-col group">
                  <div className="w-full h-full rounded-3xl overflow-hidden relative shadow-sm bg-zinc-100 flex items-center justify-center">
                    <img src="/life-right.jpg" alt="右侧图片" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                  </div>
                  
                  {/* 图片下方的文案 */}
                  <div className="mt-4 text-center">
                    <p className="text-zinc-600 font-serif text-lg md:text-xl italic transition-all duration-300">
                      "我是要看完海贼王的男人"
                    </p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </motion.div>

        {/* 2. 我的生活 (照片墙) */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-32"
        >
          <div className="flex items-center gap-4 mb-10">
            <div className="w-12 h-12 bg-blue-50 text-blue-500 rounded-full flex items-center justify-center">
              <Map size={24} />
            </div>
            <h3 className="text-3xl font-bold font-serif text-zinc-900">我的生活</h3>
          </div>

          {/* 我的生活：两组轮播相册 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            {/* 相册 1 */}
            <div className="w-full aspect-[3/2] rounded-3xl overflow-hidden relative group shadow-sm bg-zinc-100 flex items-center justify-center bg-black">
              {lifeAlbum1Images.map((src, idx) => (
                <img 
                  key={src}
                  src={src} 
                  alt={`生活相册 1 - ${idx + 1}`} 
                  className={`absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-all duration-700 ease-in-out
                    ${idx === lifeAlbum1Index ? 'opacity-100 z-10' : 'opacity-0 z-0'}
                  `} 
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = `https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&q=80&w=800`;
                  }}
                />
              ))}

              {/* 切换按钮 */}
              <button
                onClick={(e) => { 
                  e.stopPropagation(); 
                  setLifeAlbum1Index((prev) => (prev + 1) % lifeAlbum1Images.length); 
                }}
                className="absolute bottom-6 right-6 bg-black/30 hover:bg-black/50 backdrop-blur-md text-white p-3 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 shadow-lg hover:scale-110 z-20"
                title="切换下一张照片"
              >
                <ChevronRight size={20} />
              </button>
              
              {/* 指示器 */}
              <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20">
                {lifeAlbum1Images.map((_, idx) => (
                  <div 
                    key={idx} 
                    className={`h-2 rounded-full transition-all duration-300 shadow-sm ${idx === lifeAlbum1Index ? 'w-6 bg-white' : 'w-2 bg-white/60 hover:bg-white/80'}`}
                    onClick={(e) => { e.stopPropagation(); setLifeAlbum1Index(idx); }}
                    style={{ cursor: 'pointer' }}
                  />
                ))}
              </div>
            </div>

            {/* 相册 2 */}
            <div className="w-4/5 md:w-2/3 mx-auto aspect-[3/4] rounded-3xl overflow-hidden relative group shadow-sm bg-zinc-100 flex items-center justify-center bg-black">
              {lifeAlbum2Images.map((src, idx) => (
                <img 
                  key={src}
                  src={src} 
                  alt={`生活相册 2 - ${idx + 1}`} 
                  className={`absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-all duration-700 ease-in-out
                    ${idx === lifeAlbum2Index ? 'opacity-100 z-10' : 'opacity-0 z-0'}
                  `} 
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = `https://images.unsplash.com/photo-1499856871958-5b9627545d1a?auto=format&fit=crop&q=80&w=800`;
                  }}
                />
              ))}
              
              {/* 切换按钮 */}
              <button
                onClick={(e) => { 
                  e.stopPropagation(); 
                  setLifeAlbum2Index((prev) => (prev + 1) % lifeAlbum2Images.length); 
                }}
                className="absolute bottom-6 right-6 bg-black/30 hover:bg-black/50 backdrop-blur-md text-white p-3 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 shadow-lg hover:scale-110 z-20"
                title="切换下一张照片"
              >
                <ChevronRight size={20} />
              </button>
              
              {/* 指示器 */}
              <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20">
                {lifeAlbum2Images.map((_, idx) => (
                  <div 
                    key={idx} 
                    className={`h-2 rounded-full transition-all duration-300 shadow-sm ${idx === lifeAlbum2Index ? 'w-6 bg-white' : 'w-2 bg-white/60 hover:bg-white/80'}`}
                    onClick={(e) => { e.stopPropagation(); setLifeAlbum2Index(idx); }}
                    style={{ cursor: 'pointer' }}
                  />
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* 3. 内心独白 (极简棕色样式) */}
        <div className="flex justify-center mt-16 mb-24">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative bg-[#5c4028] text-[#f4ecd8] rounded-3xl p-8 md:p-10 overflow-hidden w-full max-w-2xl shadow-lg"
          >
            <div className="relative z-10">
              <div className="flex items-center justify-between mb-8">
                {/* 左上角文本 */}
                <h3 className="text-xl font-serif text-[#e8b98b] italic">Feeling</h3>
                
                {/* 翻页按钮 */}
                <div className="flex gap-2">
                  <button 
                    onClick={() => setDiaryIndex(prev => prev === 0 ? diaryEntries.length - 1 : prev - 1)}
                    className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-white/10 transition-colors text-[#f4ecd8]"
                    title="上一页"
                  >
                    <ChevronRight size={18} className="rotate-180" />
                  </button>
                  <button 
                    onClick={() => setDiaryIndex(prev => (prev + 1) % diaryEntries.length)}
                    className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-white/10 transition-colors text-[#f4ecd8]"
                    title="下一页"
                  >
                    <ChevronRight size={18} />
                  </button>
                </div>
              </div>
              
              {/* 独白内容 */}
              <div className="min-h-[120px] flex flex-col justify-center relative">
                <motion.div
                  key={diaryIndex}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5 }}
                >
                  <blockquote className="text-xl md:text-2xl font-handwriting font-normal leading-relaxed mb-8 text-white tracking-wider">
                    {diaryEntries[diaryIndex].content}
                  </blockquote>
                  
                  <div className="flex items-center gap-3 justify-end mt-4">
                    <div className="w-10 h-10 rounded-full overflow-hidden bg-[#3d2a1d]">
                      <img src="/avatar2.jpg.jpg" alt="Baogu" className="w-full h-full object-cover" />
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-base text-[#f4ecd8]">苞谷</p>
                      <p className="text-white/60 text-xs">{diaryEntries[diaryIndex].date}</p>
                    </div>
                  </div>
                </motion.div>
              </div>
              
              {/* 页码指示器 */}
              <div className="flex justify-center gap-2 mt-6">
                {diaryEntries.map((_, idx) => (
                  <div 
                    key={idx} 
                    className={`h-1 rounded-full transition-all duration-300 ${idx === diaryIndex ? 'w-5 bg-[#f4ecd8]' : 'w-1.5 bg-white/20 hover:bg-white/40'}`}
                    onClick={() => setDiaryIndex(idx)}
                    style={{ cursor: 'pointer' }}
                  />
                ))}
              </div>
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
};

const Works = () => {
  const projects = [
    {
      title: "Lumina Dashboard",
      category: "Web Application",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800",
      link: "#"
    },
    {
      title: "Ethereal Mobile",
      category: "Mobile App",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800",
      link: "#"
    },
    {
      title: "Nova Identity",
      category: "Branding",
      image: "https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&q=80&w=800",
      link: "#"
    },
    {
      title: "Apex Platform",
      category: "SaaS Product",
      image: "https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&q=80&w=800",
      link: "#"
    }
  ];

  return (
    <section id="works" className="min-h-screen pt-32 pb-20 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <h2 className="font-serif text-5xl md:text-6xl tracking-tight mb-4">精选作品</h2>
            <p className="text-zinc-500 max-w-md">这些项目定义了我的创意与技术之旅。</p>
          </div>
          <button className="text-zinc-900 font-semibold flex items-center gap-2 hover:gap-3 transition-all">
            查看所有项目 <ChevronRight size={20} />
          </button>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group cursor-pointer"
            >
              <div className="aspect-[16/10] rounded-3xl overflow-hidden mb-6 relative">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center text-zinc-900 shadow-xl">
                    <ExternalLink size={24} />
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-bold text-zinc-900 mb-1">{project.title}</h3>
                  <p className="text-sm text-zinc-500 font-medium uppercase tracking-wider">{project.category}</p>
                </div>
                <div className="w-10 h-10 rounded-full border border-zinc-200 flex items-center justify-center group-hover:bg-zinc-900 group-hover:text-white transition-colors">
                  <ArrowRight size={18} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// --- Vision Subpages ---
const HRUnderstandingPage = () => {
  return (
    <section className="min-h-screen pt-32 pb-20 bg-zinc-50 flex items-center justify-center">
      <div className="max-w-6xl mx-auto px-6 w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <div className="w-20 h-20 bg-hero-green/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <Lightbulb className="w-10 h-10 text-hero-green" />
          </div>
          <h1 className="font-serif text-4xl md:text-5xl tracking-tight mb-4">苞谷对HR的理解</h1>
          <p className="text-zinc-500 text-lg max-w-2xl mx-auto">
            在这里，我将通过文字与图表的形式，展现我对人力资源管理的核心思考、实战心得以及对未来的展望。
          </p>
        </motion.div>

        {/* 占位区 1：核心理念 (图文左右布局) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-24">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="order-2 lg:order-1"
          >
            <h2 className="text-3xl font-serif font-bold mb-6">核心理念区：从“管人”到“激发人”</h2>
            <div className="space-y-6 text-zinc-600">
              <p className="p-4 bg-white rounded-xl border border-zinc-100 shadow-sm">
                <span className="font-bold text-zinc-900 block mb-2">💡 理念一：业务导向的HRBP思维</span>
                [这里将填入您对该理念的具体阐述，说明HR不仅是后台支持，更是业务的战略伙伴。]
              </p>
              <p className="p-4 bg-white rounded-xl border border-zinc-100 shadow-sm">
                <span className="font-bold text-zinc-900 block mb-2">🌱 理念二：以人为本的组织发展</span>
                [这里将填入您对于人才留存、文化建设与组织温度的思考。]
              </p>
              <p className="p-4 bg-white rounded-xl border border-zinc-100 shadow-sm">
                <span className="font-bold text-zinc-900 block mb-2">🚀 理念三：数据驱动与敏捷响应</span>
                [探讨如何通过数据分析和敏捷管理来提升HR效能。]
              </p>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="order-1 lg:order-2 h-full min-h-[400px] bg-white rounded-3xl border border-zinc-200 shadow-xl flex flex-col items-center justify-center p-8 relative overflow-hidden"
          >
            {/* 图表占位符 */}
            <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:20px_20px] opacity-50"></div>
            <div className="relative z-10 text-center">
              <LineChart className="w-16 h-16 text-zinc-300 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-zinc-400 mb-2">[概念配图/图表展示区]</h3>
              <p className="text-zinc-400 text-sm max-w-xs">此处将根据您的理解，绘制核心能力模型雷达图、人才生命周期曲线或其他可视化图表。</p>
            </div>
          </motion.div>
        </div>

        {/* 占位区 2：HR三大支柱/模块思考 (Bento Grid 布局) */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mb-24"
        >
          <h2 className="text-3xl font-serif font-bold mb-10 text-center">我的实战焦点模块</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-8 rounded-3xl border border-zinc-100 shadow-sm hover:shadow-md transition-shadow">
              <Users className="w-10 h-10 text-hero-green mb-6" />
              <h3 className="text-xl font-bold mb-4">人才招募与配置</h3>
              <p className="text-zinc-500 text-sm leading-relaxed">
                [内容占位：如何精准锚定人才画像？如何在复杂的校招、社招中慧眼识珠？]
              </p>
            </div>
            <div className="bg-white p-8 rounded-3xl border border-zinc-100 shadow-sm hover:shadow-md transition-shadow">
              <BookOpen className="w-10 h-10 text-hero-green mb-6" />
              <h3 className="text-xl font-bold mb-4">培训与人才发展</h3>
              <p className="text-zinc-500 text-sm leading-relaxed">
                [内容占位：如何搭建培养体系？让“金种子”真正生根发芽、开花结果。]
              </p>
            </div>
            <div className="bg-white p-8 rounded-3xl border border-zinc-100 shadow-sm hover:shadow-md transition-shadow">
              <HeartHandshake className="w-10 h-10 text-hero-green mb-6" />
              <h3 className="text-xl font-bold mb-4">员工关系与文化</h3>
              <p className="text-zinc-500 text-sm leading-relaxed">
                [内容占位：如何平衡组织效率与人文关怀？如何打造有向心力的团队文化？]
              </p>
            </div>
          </div>
        </motion.div>

        {/* 返回按钮 */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="text-center"
        >
          <Link to="/vision" className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-white border border-zinc-200 rounded-full text-zinc-600 hover:text-zinc-900 hover:border-zinc-300 hover:shadow-sm transition-all">
            <ArrowRight size={16} className="rotate-180" />
            返回愿景页面
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

const InternshipGoalPage = () => {
  return (
    <section className="min-h-screen pt-32 pb-20 bg-zinc-50 flex items-center justify-center">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white p-12 rounded-3xl shadow-xl border border-zinc-100"
        >
          <div className="w-20 h-20 bg-hero-green/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <Target className="w-10 h-10 text-hero-green" />
          </div>
          <h1 className="font-serif text-4xl md:text-5xl tracking-tight mb-6">实习目标</h1>
          <p className="text-zinc-500 text-lg mb-8">（具体内容等待您来规划设计...）</p>
          <Link to="/vision" className="text-zinc-500 hover:text-zinc-900 font-medium transition-colors flex items-center justify-center gap-2">
            返回愿景页面
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

const CareerPlanPage = () => {
  return (
    <section className="min-h-screen pt-32 pb-20 bg-zinc-50 flex items-center justify-center">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white p-12 rounded-3xl shadow-xl border border-zinc-100"
        >
          <div className="w-20 h-20 bg-hero-green/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <Compass className="w-10 h-10 text-hero-green" />
          </div>
          <h1 className="font-serif text-4xl md:text-5xl tracking-tight mb-6">未来职业规划</h1>
          <p className="text-zinc-500 text-lg mb-8">（具体内容等待您来规划设计...）</p>
          <Link to="/vision" className="text-zinc-500 hover:text-zinc-900 font-medium transition-colors flex items-center justify-center gap-2">
            返回愿景页面
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

const Vision = () => {
  const [showContent, setShowContent] = useState(false);

  const visionData = [
    {
      title: "苞谷对HR的理解",
      icon: <Lightbulb className="w-8 h-8 text-hero-green" />,
      link: "/vision/hr-understanding",
      delay: 0.1
    },
    {
      title: "实习目标",
      icon: <Target className="w-8 h-8 text-hero-green" />,
      link: "/vision/internship-goal",
      delay: 0.2
    },
    {
      title: "未来职业规划",
      icon: <Compass className="w-8 h-8 text-hero-green" />,
      link: "/vision/career-plan",
      delay: 0.3
    }
  ];

  return (
    <section className="min-h-screen pt-32 pb-20 bg-zinc-50 flex flex-col items-center justify-center relative overflow-hidden">
      {/* 装饰性背景元素 */}
      <div className="absolute top-40 -left-20 w-72 h-72 bg-hero-green/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 -right-20 w-96 h-96 bg-hero-green/5 rounded-full blur-3xl"></div>

      <div className="max-w-6xl mx-auto px-6 w-full relative z-10">
        <div className="text-center mb-16 relative">
          {/* 火箭动画容器 */}
          <motion.div 
            initial={{ y: "60vh", scale: 2, opacity: 0 }}
            animate={{ y: 0, scale: 1, opacity: 1 }}
            transition={{ 
              duration: 1.5, 
              ease: [0.22, 1, 0.36, 1], // 缓动函数，实现快速上升后缓慢停下
              delay: 0.2
            }}
            onAnimationComplete={() => setShowContent(true)}
            className="w-20 h-20 bg-hero-green/10 rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm border border-hero-green/20 relative z-20"
          >
            <motion.div
              initial={{ y: 0 }}
              animate={{ y: [-2, 2, -2] }}
              transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
            >
              <Rocket className="w-10 h-10 text-hero-green" />
            </motion.div>
            
            {/* 模拟点火尾迹，仅在飞升阶段显示 */}
            {!showContent && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: [0, 1, 0], height: [0, 100, 0] }}
                transition={{ duration: 1.2, delay: 0.3 }}
                className="absolute top-full left-1/2 -translate-x-1/2 w-2 bg-gradient-to-b from-orange-500 via-yellow-400 to-transparent rounded-full blur-sm"
              />
            )}
          </motion.div>

          <AnimatePresence>
            {showContent && (
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <h1 className="font-serif text-4xl md:text-6xl tracking-tight mb-6 text-zinc-900">我的愿景</h1>
                <p className="text-zinc-500 text-lg max-w-2xl mx-auto leading-relaxed">
                  明确的方向是前行的动力。这里是我对未来实习与职业生涯的期许与规划。
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <AnimatePresence>
          {showContent && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex flex-col gap-6 max-w-3xl mx-auto w-full"
            >
              {visionData.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: item.delay, duration: 0.6, ease: "easeOut" }}
                >
              <Link 
                to={item.link}
                className="bg-white p-8 rounded-3xl shadow-md border border-zinc-100 hover:shadow-xl transition-all duration-300 group relative overflow-hidden flex items-center justify-between cursor-pointer"
              >
                {/* 卡片右侧装饰 */}
                <div className="absolute top-0 right-0 w-32 h-full bg-hero-green/5 -skew-x-12 translate-x-10 group-hover:translate-x-0 transition-transform duration-500 -z-10"></div>
                
                <div className="flex items-center gap-6">
                  <div className="w-16 h-16 bg-zinc-50 rounded-2xl flex items-center justify-center border border-zinc-100 shadow-sm group-hover:scale-110 group-hover:-rotate-3 transition-transform duration-300">
                    {item.icon}
                  </div>
                  <h2 className="text-2xl md:text-3xl font-bold text-zinc-900 tracking-tight">{item.title}</h2>
                </div>
                
                <div className="w-12 h-12 rounded-full bg-zinc-50 flex items-center justify-center text-zinc-400 group-hover:bg-hero-green group-hover:text-white transition-colors duration-300">
                  <ArrowRight size={24} className="group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
        )}
        </AnimatePresence>

        <AnimatePresence>
        {showContent && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.5 }}
          className="mt-16 text-center"
        >
          <Link to="/" className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-zinc-900 text-white rounded-full hover:bg-zinc-800 transition-all hover:scale-105 active:scale-95 font-medium shadow-lg">
            返回开始页面
          </Link>
        </motion.div>
        )}
        </AnimatePresence>
      </div>
    </section>
  );
};

const QQContactPage = () => {
  return (
    <section className="min-h-screen pt-32 pb-20 bg-zinc-50 flex items-center justify-center">
      <div className="max-w-md w-full mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white p-10 rounded-3xl shadow-xl border border-zinc-100"
        >
          <div className="w-20 h-20 bg-blue-50 text-blue-500 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 2C8.686 2 6 4.686 6 8c0 2.215.932 4.223 2.43 5.617C8.163 15.013 8 16.51 8 16.51c0 .825.675 1.49 1.5 1.49h1.528c1.378 2.054 3.738 2 3.738 2s2.36.054 3.738-2h1.528c.825 0 1.5-.665 1.5-1.49 0 0-.163-1.497-.43-2.893C17.068 12.223 18 10.215 18 8c0-3.314-2.686-6-6-6z"/>
              <path d="M10 11a1 1 0 1 0 0-2 1 1 0 0 0 0 2z"/>
              <path d="M14 11a1 1 0 1 0 0-2 1 1 0 0 0 0 2z"/>
              <path d="M9.5 14h5"/>
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-zinc-900 mb-2">我的 QQ 号码</h2>
          <p className="text-zinc-500 mb-8">恭喜你挖到宝了</p>
          
          <div className="bg-zinc-50 p-4 rounded-xl flex items-center justify-between mb-8 border border-zinc-200">
            <span className="text-2xl font-mono font-bold text-zinc-800 tracking-wider">2399175156</span>
            <button 
              onClick={() => {
                navigator.clipboard.writeText('2399175156');
                alert('QQ号码已复制！');
              }}
              className="text-sm bg-white border border-zinc-200 px-3 py-1.5 rounded-lg hover:bg-zinc-50 transition-colors text-zinc-600 font-medium"
            >
              复制
            </button>
          </div>

          <Link to="/" className="text-zinc-500 hover:text-zinc-900 font-medium transition-colors flex items-center justify-center gap-2">
            返回首页
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

const WeChatContactPage = () => {
  return (
    <section className="min-h-screen pt-32 pb-20 bg-zinc-50 flex items-center justify-center">
      <div className="max-w-md w-full mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white p-10 rounded-3xl shadow-xl border border-zinc-100"
        >
          <div className="w-20 h-20 bg-green-50 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M8.5 15.5c-3.59 0-6.5-2.46-6.5-5.5S4.91 4.5 8.5 4.5c3.59 0 6.5 2.46 6.5 5.5s-2.91 5.5-6.5 5.5Z"/>
              <path d="M8.5 15.5c-.39 0-.77-.03-1.14-.1-.58.55-1.37.9-2.36.9-.19 0-.38-.01-.56-.04.22-.38.4-.82.52-1.32C3.82 13.9 3 12.52 3 11c0-.28.04-.55.1-.81"/>
              <path d="M16 20.5c-2.76 0-5-1.89-5-4.23s2.24-4.23 5-4.23 5 1.89 5 4.23-2.24 4.23-5 4.23Z"/>
              <path d="M16 20.5c-.3 0-.59-.02-.88-.08-.44.42-1.05.69-1.81.69-.15 0-.29-.01-.43-.03.17-.29.31-.63.4-1.01-.88-.8-1.51-1.86-1.51-3.01"/>
              <circle cx="6.5" cy="8.5" r="1"/>
              <circle cx="10.5" cy="8.5" r="1"/>
              <circle cx="14.5" cy="14.5" r=".5"/>
              <circle cx="17.5" cy="14.5" r=".5"/>
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-zinc-900 mb-2">我的微信号码</h2>
          <p className="text-zinc-500 mb-8">恭喜你挖到宝了</p>
          
          <div className="bg-zinc-50 p-4 rounded-xl flex items-center justify-between mb-8 border border-zinc-200">
            <span className="text-2xl font-mono font-bold text-zinc-800 tracking-wider">Corn_0131</span>
            <button 
              onClick={() => {
                navigator.clipboard.writeText('Corn_0131');
                alert('微信号码已复制！');
              }}
              className="text-sm bg-white border border-zinc-200 px-3 py-1.5 rounded-lg hover:bg-zinc-50 transition-colors text-zinc-600 font-medium"
            >
              复制
            </button>
          </div>

          <Link to="/" className="text-zinc-500 hover:text-zinc-900 font-medium transition-colors flex items-center justify-center gap-2">
            返回首页
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer id="footer" className="py-20 bg-zinc-900 text-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col items-center justify-center text-center mb-20 gap-6">
          <div>
            <h2 className="font-serif text-3xl md:text-5xl mb-4 tracking-tight text-water-flow inline-block whitespace-nowrap">流水一样清脆的足音~</h2>
            <p className="text-zinc-400 text-base md:text-lg max-w-2xl mx-auto">有一个想法？我很想听听你的见解。让我们一起创造一些了不起的东西。</p>
          </div>
          <div className="flex flex-col gap-4 items-center mt-4">
            <a href="mailto:Baogu0131@163.com" className="text-xl md:text-3xl font-bold hover:text-zinc-400 transition-colors underline underline-offset-8">
              Baogu0131@163.com
            </a>
            <div className="flex items-center gap-6 mt-2">
              <span className="text-white font-medium flex items-center gap-2">
                请联系我吧！
                <ArrowRight size={18} className="animate-pulse" />
              </span>
              {/* QQ Icon Custom SVG */}
              <Link to="/qq" className="hover:text-zinc-400 transition-colors flex items-center justify-center" title="查看QQ号码">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 2C8.686 2 6 4.686 6 8c0 2.215.932 4.223 2.43 5.617C8.163 15.013 8 16.51 8 16.51c0 .825.675 1.49 1.5 1.49h1.528c1.378 2.054 3.738 2 3.738 2s2.36.054 3.738-2h1.528c.825 0 1.5-.665 1.5-1.49 0 0-.163-1.497-.43-2.893C17.068 12.223 18 10.215 18 8c0-3.314-2.686-6-6-6z"/>
                  <path d="M10 11a1 1 0 1 0 0-2 1 1 0 0 0 0 2z"/>
                  <path d="M14 11a1 1 0 1 0 0-2 1 1 0 0 0 0 2z"/>
                  <path d="M9.5 14h5"/>
                </svg>
              </Link>
              {/* WeChat Icon Custom SVG */}
              <Link to="/wechat" className="hover:text-zinc-400 transition-colors flex items-center justify-center" title="查看微信号码">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M8.5 15.5c-3.59 0-6.5-2.46-6.5-5.5S4.91 4.5 8.5 4.5c3.59 0 6.5 2.46 6.5 5.5s-2.91 5.5-6.5 5.5Z"/>
                  <path d="M8.5 15.5c-.39 0-.77-.03-1.14-.1-.58.55-1.37.9-2.36.9-.19 0-.38-.01-.56-.04.22-.38.4-.82.52-1.32C3.82 13.9 3 12.52 3 11c0-.28.04-.55.1-.81"/>
                  <path d="M16 20.5c-2.76 0-5-1.89-5-4.23s2.24-4.23 5-4.23 5 1.89 5 4.23-2.24 4.23-5 4.23Z"/>
                  <path d="M16 20.5c-.3 0-.59-.02-.88-.08-.44.42-1.05.69-1.81.69-.15 0-.29-.01-.43-.03.17-.29.31-.63.4-1.01-.88-.8-1.51-1.86-1.51-3.01"/>
                  <circle cx="6.5" cy="8.5" r="1"/>
                  <circle cx="10.5" cy="8.5" r="1"/>
                  <circle cx="14.5" cy="14.5" r=".5"/>
                  <circle cx="17.5" cy="14.5" r=".5"/>
                </svg>
              </Link>
            </div>
          </div>
        </div>
        
        <div className="pt-12 border-t border-zinc-800 flex flex-col md:flex-row justify-center items-center gap-6 text-sm text-zinc-500">
          <p>© 2026 苞谷的个人网站. 保留所有权利。</p>
        </div>
      </div>
    </footer>
  );
};

// 新增一个专门处理多图轮播的内部组件
const TimelineImageGallery = ({ images, alt }: { images: string[], alt: string }) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation(); // 阻止事件冒泡
    setCurrentImageIndex((prev) => (prev + 1) % images.length);
  };

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <div className="relative w-full aspect-video rounded-2xl overflow-hidden shadow-xl border border-zinc-100 group mt-8">
      <AnimatePresence mode="wait">
        <motion.img 
          key={currentImageIndex}
          src={images[currentImageIndex]} 
          alt={`${alt} - ${currentImageIndex + 1}`} 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full h-full object-cover"
        />
      </AnimatePresence>

      {/* 只有多张图片时才显示切换按钮 */}
      {images.length > 1 && (
        <>
          {/* 左侧按钮 */}
          <button 
            onClick={handlePrev}
            className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-black/30 hover:bg-black/50 backdrop-blur-sm rounded-full flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-all duration-300 z-10"
            aria-label="Previous image"
          >
            <ChevronRight size={16} className="rotate-180" />
          </button>
          
          {/* 右侧按钮 */}
          <button 
            onClick={handleNext}
            className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-black/30 hover:bg-black/50 backdrop-blur-sm rounded-full flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-all duration-300 z-10"
            aria-label="Next image"
          >
            <ChevronRight size={16} />
          </button>

          {/* 底部指示器 (小圆点) */}
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5 z-10">
            {images.map((_, idx) => (
              <div 
                key={idx} 
                className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
                  idx === currentImageIndex ? 'bg-white scale-125' : 'bg-white/50'
                }`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
};

const Mainline = () => {
  const [isOpen, setIsOpen] = useState(false);
  const timelineEndRef = useRef<HTMLDivElement>(null); // 引用可以保留或删除，当前代码中不再需要
  
  // 当时间线打开时，自动滚动到底部
  useEffect(() => {
    if (isOpen && timelineEndRef.current) {
      // 这里的逻辑是：等DOM完全渲染后，将最底部的那条经历滚动到屏幕中间
      requestAnimationFrame(() => {
        setTimeout(() => {
          timelineEndRef.current?.scrollIntoView({ behavior: 'auto', block: 'center' });
        }, 50);
      });
    }
  }, [isOpen]);

  const timelineData = [
    {
      year: "2025年 10月",
      title: "入选HR金种子公益计划",
      description: "经过严格的面试筛选，成功入选致力于培养未来人力资源精英的“HR金种子公益计划”。在这里，我接受了系统的教练式培养，与一群自带内驱力、死磕专业的小伙伴共同成长。这段经历极大地拓宽了我的专业视野，帮助我完成了从理论到实战思维的跨越，为未来深耕人力资源领域打下了坚实的专业基础与人脉圈层。",
      side: "right"
    },
    {
      year: "2025年 8月",
      title: "中日韩国际商赛中国区 HR",
      description: "加入中日韩国际大学生商业竞赛中国区组委会，担任HR核心成员。面对高标准的国际赛事需求，我主导了关键岗位的招募工作。在筛选的100+份优秀简历中，通过结构化面试与层层把关，最终与团队共同录取了24名精英，组建起了一支极具战斗力的专业化赛事团队。作为HR部门骨干，我全程参与了2025年北京春季赛及2026年首尔冬季赛的筹备与现场组织。这段经历不仅验证了我在复杂项目中的招聘眼光，更锻炼了跨文化团队协作与大型活动的人力资源保障能力。",
      side: "left"
    },
    {
      year: "2025年 5月",
      title: "星瀚启泰 达人BD实习",
      description: "跨界电商领域担任达人BD。这段经历极大地强化了我的沟通谈判与人才留存能力。在3个月内，我通过精准的人才寻访与高效的沟通策略，成功促成20+位优质达人签约。同时，我负责跟踪他们完整的生命周期，从破冰建联、签约谈判，到后续的日常维护与激励跟进，保证了合作的稳定性。最终在我的维护下，合作达人累计贡献了30w+的GMV。这段经历让我深刻体会到，优秀的HR不仅要能‘招到人’，更要懂得如何‘留住人’并激发其潜能。",
      side: "right"
    },
    {
      year: "2024年 10月",
      title: "大创项目负责人：从0到1",
      description: "担任大学生创新创业项目负责人。在此期间，我将重心放在了“找对人”和“用好人”上。面对项目初期的空白，我精准锚定所需人才画像，主导了全流程的招募工作，成功从零搭建起一支多元互补的核心团队。在日常管理中，我负责统筹分工与进度把控，将不同专业背景的成员凝聚在一起。同时，我不仅主导了产品的核心设计，还带领团队与外部工程公司进行高频对接，确保了项目从概念到落地的顺利推进。这段经历极大地打磨了我的团队组建与领导能力。",
      side: "left"
    },
    {
      year: "2024年 9月",
      title: "加入心理学部学生会",
      description: "成功加入心理学部学生会！在这里不仅结识了一群优秀的同路人，更主导了部门招募与团队管理工作。通过组织多轮面试与人员筛选，实打实地锻炼了识人、用人和团队统筹的能力。",
      side: "right"
    },
    {
      year: "2024年 9月",
      title: "金榜题名，西南大学！",
      description: "区区高考，轻松拿下！成功考入重庆211双一流学府——西南大学，主修心理学专业。这是人生的新阶段，带着对人类心智的好奇，开启探索内心世界的奇妙旅程。",
      side: "left"
    }
  ];

  return (
    <section className="min-h-screen pt-32 pb-32 bg-zinc-50 relative overflow-hidden flex flex-col items-center justify-start">
      <AnimatePresence mode="wait">
        {!isOpen ? (
          <motion.div
            key="lock-screen"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.1, filter: "blur(10px)" }}
            transition={{ duration: 0.5 }}
            className="flex-grow flex flex-col items-center justify-center w-full max-w-md px-6 text-center z-20 mt-20"
          >
            <div className="bg-white p-12 rounded-3xl shadow-2xl border border-zinc-100 flex flex-col items-center">
              <div className="w-20 h-20 bg-hero-green/10 text-hero-green rounded-full flex items-center justify-center mb-6">
                <Lock size={32} />
              </div>
              <h2 className="font-serif text-3xl font-bold text-zinc-900 mb-4">苞谷的成长主线</h2>
              <p className="text-zinc-500 mb-8 leading-relaxed">
                这里记录了我从大学启航到步入职场的每一步足迹。准备好开始探索了吗？
              </p>
              <button
                onClick={() => setIsOpen(true)}
                className="group relative px-8 py-4 bg-zinc-900 text-white rounded-full font-medium overflow-hidden transition-transform hover:scale-105 active:scale-95 flex items-center gap-3"
              >
                <span className="relative z-10">开启主线</span>
                <Unlock size={18} className="relative z-10 group-hover:animate-bounce" />
                <div className="absolute inset-0 bg-hero-green translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-in-out"></div>
              </button>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="timeline-content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }} // 加快透明度动画，让页面更快显示出来
            className="w-full relative z-10"
            onAnimationComplete={() => {
              // 动画完成时再做一次滚动保障，确保最后一条经历在屏幕中央
              timelineEndRef.current?.scrollIntoView({ behavior: 'auto', block: 'center' });
            }}
          >
            <div className="max-w-6xl mx-auto px-6">
              <div className="text-center mb-24">
                <motion.h1 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="font-serif text-5xl md:text-6xl tracking-tight mb-6 text-zinc-900"
                >
                  主线剧情
                </motion.h1>
                <motion.p 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  className="text-zinc-500 text-lg max-w-2xl mx-auto"
                >
                  这是属于我的成长轨迹，每一步都算数。
                </motion.p>
              </div>

              <div className="relative max-w-4xl mx-auto">
                {/* 中间的向上的箭头/主轴线 */}
                <div className="absolute left-1/2 -translate-x-1/2 h-full w-1 bg-zinc-200 flex flex-col justify-start items-center">
                  {/* 顶部箭头头部 */}
                  <div className="w-0 h-0 border-l-[8px] border-l-transparent border-r-[8px] border-r-transparent border-b-[12px] border-b-hero-green absolute -top-2 z-20"></div>
                  {/* 静态的绿色线条，从底部开始延伸 */}
                  <div className="w-full bg-hero-green absolute bottom-0" style={{ height: '100%' }}></div>
                </div>

                <div className="space-y-24 pb-64">
                    {timelineData.map((item, index) => (
                      <div 
                        key={index} 
                        ref={index === timelineData.length - 1 ? timelineEndRef : null} 
                        className="relative flex items-center w-full min-h-[150px]"
                      >
                      {/* 中心圆点 */}
                      <motion.div 
                        initial={{ scale: 0, opacity: 0 }}
                        whileInView={{ scale: 1, opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3, duration: 0.4 }}
                        className="absolute left-1/2 -translate-x-1/2 w-4 h-4 bg-white border-4 border-hero-green rounded-full z-10"
                      />

                      {/* 左侧内容区 (文字或图片) */}
                      <div className={`w-1/2 pr-16 ${item.side === 'left' ? 'text-right' : 'text-left'}`}>
                        {item.side === 'left' ? (
                          <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, ease: "easeOut" }}
                            className="inline-block text-left w-full"
                          >
                            <span className="text-hero-green font-bold text-lg tracking-wider block mb-2 text-right">{item.year}</span>
                            <h3 className="text-2xl font-bold text-zinc-900 mb-3 text-right">{item.title}</h3>
                            <p className="text-zinc-600 leading-relaxed text-justify">{item.description}</p>
                          </motion.div>
                        ) : (
                          // 当文字在右侧时，左侧显示图片 (支持单图或多图)
                          <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
                          >
                            {item.images ? (
                              <TimelineImageGallery images={item.images} alt={item.title} />
                            ) : item.image ? (
                              <div className="w-full aspect-video rounded-2xl overflow-hidden shadow-xl border border-zinc-100 group mt-8">
                                <img 
                                  src={item.image} 
                                  alt={item.title} 
                                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                />
                              </div>
                            ) : null}
                          </motion.div>
                        )}
                      </div>

                      {/* 右侧内容区 (文字或图片) */}
                      <div className={`w-1/2 pl-16 ${item.side === 'right' ? 'text-left' : 'text-right'}`}>
                        {item.side === 'right' ? (
                          <motion.div
                            initial={{ opacity: 0, x: 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, ease: "easeOut" }}
                            className="w-full"
                          >
                            <span className="text-hero-green font-bold text-lg tracking-wider block mb-2">{item.year}</span>
                            <h3 className="text-2xl font-bold text-zinc-900 mb-3">{item.title}</h3>
                            <p className="text-zinc-600 leading-relaxed text-justify">{item.description}</p>
                          </motion.div>
                        ) : (
                          // 当文字在左侧时，右侧显示图片 (支持单图或多图)
                          <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
                          >
                            {item.images ? (
                              <TimelineImageGallery images={item.images} alt={item.title} />
                            ) : item.image ? (
                              <div className="w-full aspect-video rounded-2xl overflow-hidden shadow-xl border border-zinc-100 group mt-8">
                                <img 
                                  src={item.image} 
                                  alt={item.title} 
                                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                />
                              </div>
                            ) : null}
                          </motion.div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

const Layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="min-h-screen selection:bg-zinc-900 selection:text-white flex flex-col">
      <Navbar />
      <main className="flex-grow">
        {children}
      </main>
      <Footer />
    </div>
  );
};

export default function App() {
  return (
    <BrowserRouter>
      {/* 使用 Routes 和 location key 来强制页面切换时重新渲染组件 */}
      <AppRoutes />
    </BrowserRouter>
  );
}

// 提取一个内部组件以便使用 useLocation
const AppRoutes = () => {
  const location = useLocation();
  return (
    <Routes location={location} key={location.pathname}>
      <Route path="/" element={<Layout><Hero /></Layout>} />
      <Route path="/mainline" element={<Layout><Mainline /></Layout>} />
      <Route path="/about" element={<Layout><About /></Layout>} />
      <Route path="/works" element={<Layout><Works /></Layout>} />
      <Route path="/vision" element={<Layout><Vision /></Layout>} />
      <Route path="/vision/hr-understanding" element={<Layout><HRUnderstandingPage /></Layout>} />
      <Route path="/vision/internship-goal" element={<Layout><InternshipGoalPage /></Layout>} />
      <Route path="/vision/career-plan" element={<Layout><CareerPlanPage /></Layout>} />
      <Route path="/qq" element={<Layout><QQContactPage /></Layout>} />
      <Route path="/wechat" element={<Layout><WeChatContactPage /></Layout>} />
    </Routes>
  );
};
