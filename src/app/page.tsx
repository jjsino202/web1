'use client';

import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { useEffect, useState, useRef } from 'react';

// Start Game Component
const StartGame = ({ onStart }: { onStart: () => void }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900">
      {/* Pixel-style background pattern */}
      <div className="absolute inset-0 opacity-20">
        <div className="grid grid-cols-20 grid-rows-20 h-full w-full">
          {[...Array(400)].map((_, i) => (
            <div
              key={i}
              className={`border border-white/10 ${i % 5 === 0 ? 'bg-white/5' : ''}`}
            />
          ))}
        </div>
      </div>
      
      {/* Main content */}
      <motion.div
        className="text-center z-10 px-8"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        {/* Pixel-style title */}
        <motion.h1
          className="text-6xl md:text-8xl font-bold mb-8 text-white pixel-font"
          style={{
            fontFamily: 'monospace',
            textShadow: '4px 4px 0px #000, 8px 8px 0px rgba(0,0,0,0.3)',
            imageRendering: 'pixelated'
          }}
          animate={{
            textShadow: [
              '4px 4px 0px #000, 8px 8px 0px rgba(0,0,0,0.3)',
              '4px 4px 0px #ff0080, 8px 8px 0px rgba(255,0,128,0.3)',
              '4px 4px 0px #00ff80, 8px 8px 0px rgba(0,255,128,0.3)',
              '4px 4px 0px #000, 8px 8px 0px rgba(0,0,0,0.3)'
            ]
          }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          Jay Cao
        </motion.h1>
        
        <motion.h2
          className="text-2xl md:text-4xl font-bold mb-12 text-cyan-300 pixel-font"
          style={{
            fontFamily: 'monospace',
            textShadow: '2px 2px 0px #000'
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
        >
          ADVENTURE
        </motion.h2>
        
        {/* Pixel character preview */}
        <motion.div
          className="mb-12 flex justify-center"
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="w-24 h-24 relative" style={{ imageRendering: 'pixelated' }}>
            {/* Simplified pixel Mario */}
            <div className="absolute top-0 left-6 w-12 h-6 bg-red-600 rounded-t-full border-2 border-red-800"></div>
            <div className="absolute top-4 left-4 w-16 h-12 bg-yellow-200 rounded-lg border-2 border-yellow-400">
              <div className="absolute top-2 left-3 w-2 h-2 bg-black rounded-full"></div>
              <div className="absolute top-2 right-3 w-2 h-2 bg-black rounded-full"></div>
              <div className="absolute top-6 left-1/2 transform -translate-x-1/2 w-6 h-2 bg-amber-800 rounded-full"></div>
            </div>
            <div className="absolute top-14 left-6 w-12 h-6 bg-blue-600 rounded border-2 border-blue-800"></div>
            <div className="absolute top-18 left-7 w-10 h-4 bg-amber-800 rounded"></div>
          </div>
        </motion.div>
        
        {/* Start button */}
        <motion.button
          onClick={onStart}
          className="bg-gradient-to-r from-green-500 to-green-600 text-white text-xl font-bold py-4 px-12 rounded-lg border-4 border-green-700 shadow-lg pixel-font"
          style={{
            fontFamily: 'monospace',
            textShadow: '2px 2px 0px #000',
            boxShadow: '0 8px 0 #166534, 0 12px 20px rgba(0,0,0,0.3)'
          }}
          whileHover={{
            scale: 1.05,
            boxShadow: '0 10px 0 #166534, 0 15px 25px rgba(0,0,0,0.4)'
          }}
          whileTap={{
            scale: 0.95,
            boxShadow: '0 4px 0 #166534, 0 6px 15px rgba(0,0,0,0.3)'
          }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.5 }}
        >
          START GAME
        </motion.button>
        
        {/* Instructions */}
        <motion.div
          className="mt-8 text-white/80 text-sm pixel-font"
          style={{ fontFamily: 'monospace' }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 0.5 }}
        >
          <p>使用 ← → 键或滑动浏览关卡</p>
          <p>探索 Jay Cao 的职业冒险之旅</p>
        </motion.div>
      </motion.div>
      
      {/* Floating pixels */}
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 bg-white/30"
          style={{
            left: `${(i * 37 + 13) % 100}%`,
            top: `${(i * 23 + 7) % 100}%`,
            imageRendering: 'pixelated'
          }}
          animate={{
            y: [0, -20, 0],
            opacity: [0.3, 0.8, 0.3]
          }}
          transition={{
            duration: 2 + (i % 3),
            repeat: Infinity,
            delay: (i % 5) * 0.4
          }}
        />
      ))}
    </div>
  );
};

// Pipe Component
const Pipe = () => {
  return (
    <div className="absolute bottom-0 left-0 w-full h-16 z-20">
      {/* Main pipe body */}
      <div className="w-full h-12 bg-gradient-to-b from-green-600 to-green-800 border-t-4 border-green-500">
        {/* Pipe segments */}
        <div className="flex h-full">
          {[...Array(50)].map((_, i) => (
            <div
              key={i}
              className="flex-1 border-r border-green-700/50 relative"
              style={{ imageRendering: 'pixelated' }}
            >
              {/* Pipe rivets */}
              {i % 3 === 0 && (
                <div className="absolute top-1 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-green-400 rounded-full"></div>
              )}
              {i % 3 === 0 && (
                <div className="absolute bottom-1 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-green-400 rounded-full"></div>
              )}
            </div>
          ))}
        </div>
      </div>
      {/* Pipe shadow */}
      <div className="w-full h-4 bg-gradient-to-b from-green-900 to-black/20"></div>
    </div>
  );
};

const GameLevel = ({ title, content, position, isActive, screenWidth, backgroundColor }: {
  title: string;
  content: React.ReactNode;
  position: number;
  isActive: boolean;
  screenWidth: number;
  backgroundColor: string;
}) => {
  return (
    <motion.div
      className={`absolute top-0 flex items-center justify-center min-h-screen w-screen ${
        isActive ? 'z-10' : 'z-0'
      }`}
      style={{ backgroundColor }}
      initial={{ x: position * screenWidth }}
      animate={{ 
        x: position * screenWidth,
        opacity: isActive ? 1 : 0.6,
        scale: isActive ? 1 : 0.95
      }}
      transition={{ 
        type: "spring",
        stiffness: 300,
        damping: 30,
        duration: 0.6
      }}
    >
      {/* Background transition effect */}
      <motion.div
        className="absolute inset-0"
        initial={{ opacity: 0 }}
        animate={{ opacity: isActive ? 1 : 0.8 }}
        transition={{ duration: 0.5 }}
        style={{
          background: `linear-gradient(135deg, ${backgroundColor}00, ${backgroundColor}40)`
        }}
      />
      
      <div 
        className="bg-white/95 backdrop-blur-xl rounded-3xl p-10 max-w-3xl mx-4 shadow-2xl border border-white/20 relative z-10" 
        style={{
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25), 0 0 0 1px rgba(255, 255, 255, 0.1)',
          transform: 'scale(1.2)', // 放大20%
          fontFamily: '"Microsoft YaHei", "PingFang SC", sans-serif' // 微软雅黑字体
        }}
      >
        <h2 className="text-4xl font-bold text-center mb-8 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">{title}</h2>
        {content}
      </div>
      
      {/* Pipe at bottom */}
      <Pipe />
    </motion.div>
  );
};

const Character = ({ x }: { x: number }) => {
  const [isWalking, setIsWalking] = useState(false);
  const prevX = useRef(x);

  useEffect(() => {
    if (Math.abs(x - prevX.current) > 0.1) {
      setIsWalking(true);
      const timer = setTimeout(() => setIsWalking(false), 300);
      prevX.current = x;
      return () => clearTimeout(timer);
    }
  }, [x]);

  return (
    <motion.div
      className="fixed bottom-20 z-20 w-16 h-16 flex items-center justify-center shadow-lg"
      style={{ left: `${Math.min(Math.max(x, 50), typeof window !== 'undefined' ? window.innerWidth - 100 : 1000)}px` }}
      animate={{
        scale: isWalking ? [1, 1.1, 1] : 1,
        y: isWalking ? [0, -5, 0] : 0
      }}
      transition={{ duration: 0.3 }}
    >
      <div className={`relative w-16 h-16 ${isWalking ? 'animate-bounce' : ''}`} style={{
         imageRendering: 'pixelated'
       }}>
         {/* Mario Hat */}
         <div className="absolute top-0 left-2 w-12 h-6 bg-red-600 rounded-t-full border-2 border-red-800 shadow-sm"></div>
         <div className="absolute top-1 left-4 w-8 h-4 bg-red-500 rounded-full"></div>
         
         {/* Mario Face */}
         <div className="absolute top-4 left-1 w-14 h-10 bg-yellow-200 rounded-lg border-2 border-yellow-400 shadow-sm">
           {/* Eyes */}
           <div className={`absolute top-1 left-2 w-2 h-2 bg-black rounded-full transition-all duration-200 ${isWalking ? 'animate-pulse' : ''}`}></div>
           <div className={`absolute top-1 right-2 w-2 h-2 bg-black rounded-full transition-all duration-200 ${isWalking ? 'animate-pulse' : ''}`}></div>
           
           {/* Nose */}
           <div className="absolute top-3 left-1/2 transform -translate-x-1/2 w-2 h-2 bg-yellow-300 rounded-full"></div>
           
           {/* Mustache */}
           <div className="absolute top-4 left-1/2 transform -translate-x-1/2 w-6 h-2 bg-amber-800 rounded-full"></div>
         </div>
         
         {/* Mario Body */}
         <div className="absolute top-12 left-3 w-10 h-4 bg-blue-600 rounded border-2 border-blue-800 shadow-sm">
           {/* Buttons */}
           <div className="absolute top-1 left-1 w-1 h-1 bg-yellow-400 rounded-full"></div>
           <div className="absolute top-1 right-1 w-1 h-1 bg-yellow-400 rounded-full"></div>
         </div>
         
         {/* Mario Legs - animated when walking */}
         <div className="absolute top-15 left-4 w-8 h-2">
           <div className={`absolute left-0 w-3 h-2 bg-amber-800 rounded transition-all duration-150 ${isWalking ? 'animate-pulse' : ''}`}></div>
           <div className={`absolute right-0 w-3 h-2 bg-amber-800 rounded transition-all duration-150 ${isWalking ? 'animate-pulse' : ''}`} style={{
             animationDelay: '75ms'
           }}></div>
         </div>
       </div>
    </motion.div>
  );
};

const ProgressBar = ({ progress }: { progress: number }) => {
  return (
    <div className="fixed top-6 left-6 right-6 z-30">
      <div className="bg-white/20 backdrop-blur-xl rounded-full p-1 border border-white/30" style={{
        boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1), inset 0 1px 0 rgba(255, 255, 255, 0.2)'
      }}>
        <div className="bg-white/10 rounded-full h-2 relative overflow-hidden">
          <motion.div
            className="bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 h-full rounded-full relative"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ type: "spring", stiffness: 200, damping: 20 }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent animate-pulse" />
          </motion.div>
        </div>
      </div>
    </div>
  );
};

const ContactModal = ({ isOpen, onClose, type, contactInfo }: {
  isOpen: boolean;
  onClose: () => void;
  type: 'email' | 'wechat';
  contactInfo: string;
}) => {
  if (!isOpen) return null;

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(contactInfo);
      // iOS风格的成功提示
      const toast = document.createElement('div');
      toast.className = 'fixed top-20 left-1/2 transform -translate-x-1/2 bg-black/80 text-white px-4 py-2 rounded-full text-sm z-[60] backdrop-blur-sm';
      toast.textContent = '已复制到剪贴板';
      document.body.appendChild(toast);
      setTimeout(() => document.body.removeChild(toast), 2000);
    } catch (err) {
      console.error('复制失败:', err);
    }
  };

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-md"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        className="bg-white/95 backdrop-blur-xl rounded-3xl p-8 max-w-sm mx-4 border border-white/20"
        style={{
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25), 0 0 0 1px rgba(255, 255, 255, 0.1)'
        }}
        initial={{ scale: 0.8, opacity: 0, y: 50 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.8, opacity: 0, y: 50 }}
        transition={{ type: "spring", stiffness: 300, damping: 25 }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="text-center">
          <div className="text-5xl mb-6">
            {type === 'email' ? '📧' : '💬'}
          </div>
          <h3 className="text-2xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            {type === 'email' ? '邮箱联系方式' : '微信联系方式'}
          </h3>
          <div className="bg-gray-50/80 backdrop-blur-sm rounded-2xl p-4 mb-6 border border-gray-200/50">
            <p className="text-lg font-mono text-gray-800 select-all">{contactInfo}</p>
          </div>
          <div className="space-y-3">
            <button
              onClick={copyToClipboard}
              className="w-full bg-gradient-to-r from-blue-500 to-blue-600 text-white py-3 px-6 rounded-2xl hover:from-blue-600 hover:to-blue-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 font-semibold"
            >
              📋 复制到剪贴板
            </button>
            {type === 'email' && (
              <a
                href={`mailto:${contactInfo}`}
                className="block w-full bg-gradient-to-r from-green-500 to-green-600 text-white py-3 px-6 rounded-2xl hover:from-green-600 hover:to-green-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 text-center font-semibold"
              >
                📧 打开邮件客户端
              </a>
            )}
            <button
              onClick={onClose}
              className="w-full bg-gray-100 text-gray-700 py-3 px-6 rounded-2xl hover:bg-gray-200 transition-all duration-300 font-semibold"
            >
              关闭
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

const NavigationHint = () => {
  return (
    <div className="fixed bottom-6 left-6 z-30">
      <motion.div 
        className="bg-white/20 backdrop-blur-xl rounded-2xl p-4 border border-white/30"
        style={{
          boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1), inset 0 1px 0 rgba(255, 255, 255, 0.2)'
        }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 0.6 }}
      >
        <p className="text-sm text-white/90 font-medium flex items-center">
          <span className="mr-2">⌨️</span>
          使用 ← → 键或滚轮浏览
        </p>
      </motion.div>
    </div>
  );
};

export default function InteractiveResume() {
  const [showStartGame, setShowStartGame] = useState(true);
  const [currentLevel, setCurrentLevel] = useState(0);
  const [characterX, setCharacterX] = useState(100);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalType, setModalType] = useState<'email' | 'wechat'>('email');
  const [contactInfo, setContactInfo] = useState('');
  const [orbs, setOrbs] = useState<Array<{width: number, height: number, left: number, top: number, animationDuration: number, animationDelay: number, moveX: number}>>([]);
  const [isClient, setIsClient] = useState(false);
  const [screenWidth, setScreenWidth] = useState(1200);

  const startGame = () => {
    setShowStartGame(false);
  };

  // Initialize orbs and screen width on client side only
  useEffect(() => {
    setIsClient(true);
    setScreenWidth(window.innerWidth);
    const newOrbs = [...Array(15)].map((_, i) => ({
      width: 20 + (i * 7 % 40),
      height: 20 + (i * 11 % 40),
      left: (i * 31 + 17) % 100,
      top: (i * 19 + 23) % 100,
      animationDuration: 4 + (i % 3),
      animationDelay: (i % 4) * 0.5,
      moveX: (i % 20) - 10
    }));
    setOrbs(newOrbs);

    const handleResize = () => setScreenWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const openModal = (type: 'email' | 'wechat') => {
    setModalType(type);
    setContactInfo(type === 'email' ? 'sinocj02@163.com' : 'CJCJ-02');
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
  };
  
  const levels = [
     {
       title: "",
       backgroundColor: "#E3F2FD", // 浅蓝色
       content: (
         <div className="text-center">
           <motion.h1
             className="text-6xl font-bold mb-8 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"
             style={{
               textShadow: '4px 4px 8px rgba(0,0,0,0.3)',
               transform: 'perspective(1000px) rotateX(15deg)'
             }}
             animate={{
               y: [0, -5, 0],
               textShadow: [
                 '4px 4px 8px rgba(0,0,0,0.3)',
                 '6px 6px 12px rgba(0,0,0,0.4)',
                 '4px 4px 8px rgba(0,0,0,0.3)'
               ]
             }}
             transition={{
               duration: 3,
               repeat: Infinity,
               ease: "easeInOut"
             }}
           >
             Hello, I am Jay Cao
           </motion.h1>
         </div>
       )
     },
    {
       title: "",
       backgroundColor: "#E8F5E8", // 浅绿色
       content: (
         <div className="text-center">
           <motion.div 
             className="relative w-40 h-40 mx-auto mb-6 rounded-full overflow-hidden border-4 border-gradient-to-r from-blue-400 to-purple-500 shadow-xl"
             animate={{
               y: [0, -8, 0],
               boxShadow: [
                 '0 10px 30px rgba(0,0,0,0.2)',
                 '0 20px 40px rgba(0,0,0,0.3)',
                 '0 10px 30px rgba(0,0,0,0.2)'
               ]
             }}
             transition={{
               duration: 4,
               repeat: Infinity,
               ease: "easeInOut"
             }}
           >
             <Image
               src="/images/touxiang.jpg"
               alt="个人形象"
               fill
               className="object-cover"
               priority
             />
             <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
           </motion.div>
           <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Jay Cao</h1>
           <motion.p 
             className="text-xl text-gray-700 mb-6 font-medium italic"
             animate={{
               opacity: [0.8, 1, 0.8]
             }}
             transition={{
               duration: 2,
               repeat: Infinity,
               ease: "easeInOut"
             }}
           >
             &ldquo;不要温和地走进那个良夜&rdquo;
           </motion.p>
         </div>
       )
     },
     {
       title: "个人技能",
       backgroundColor: "#FCE4EC", // 浅粉色
       content: (
         <div>
           <div className="grid grid-cols-2 gap-6">
             <div className="space-y-4">
               <div className="bg-gradient-to-r from-blue-50 to-blue-100 p-5 rounded-lg h-48">
                 <h3 className="font-bold text-lg mb-3 text-blue-700 flex items-center">
                   <span className="mr-2">📊</span>数据分析
                 </h3>
                 <div className="space-y-2 overflow-y-auto h-32">
                   {[
                     { name: 'SQL', level: 95 },
                     { name: 'Python', level: 90 },
                     { name: 'Tableau', level: 85 }
                   ].map((skill) => (
                     <div key={skill.name} className="">
                       <div className="flex justify-between text-sm mb-1">
                         <span className="font-medium">{skill.name}</span>
                         <span className="text-blue-600">{skill.level}%</span>
                       </div>
                       <div className="w-full bg-gray-200 rounded-full h-2">
                         <div 
                           className="bg-gradient-to-r from-blue-500 to-blue-600 h-2 rounded-full transition-all duration-1000"
                           style={{ width: `${skill.level}%` }}
                         ></div>
                       </div>
                     </div>
                   ))}
                 </div>
               </div>
               
               <div className="bg-gradient-to-r from-purple-50 to-purple-100 p-5 rounded-lg h-48">
                 <h3 className="font-bold text-lg mb-3 text-purple-700 flex items-center">
                   <span className="mr-2">🎨</span>产品设计
                 </h3>
                 <div className="space-y-3 overflow-y-auto h-32">
                   {['Figma', 'Axure', '产品思维'].map((skill) => (
                     <div key={skill} className="flex items-center">
                       <div className="w-3 h-3 bg-purple-500 rounded-full mr-2"></div>
                       <span className="text-sm">{skill}</span>
                     </div>
                   ))}
                 </div>
               </div>
             </div>
             
             <div className="space-y-4">
                <div className="bg-gradient-to-r from-orange-50 to-orange-100 p-5 rounded-lg h-48">
                  <h3 className="font-bold text-lg mb-3 text-orange-700 flex items-center">
                    <span className="mr-2">🤖</span>AI工具
                  </h3>
                  <div className="space-y-3 overflow-y-auto h-32">
                    {['Cursor', 'Trae', 'CodeBuddy', 'Claude Code'].map((skill) => (
                      <div key={skill} className="flex items-center">
                        <div className="w-3 h-3 bg-orange-500 rounded-full mr-2"></div>
                        <span className="text-sm">{skill}</span>
                      </div>
                    ))}
                  </div>
                </div>
                
                <div className="bg-gradient-to-r from-teal-50 to-teal-100 p-5 rounded-lg h-48">
                  <h3 className="font-bold text-lg mb-3 text-teal-700 flex items-center">
                    <span className="mr-2">🌍</span>语言能力
                  </h3>
                  <div className="space-y-2 overflow-y-auto h-32">
                    {[
                      { name: '中文', level: 100 },
                      { name: '英文', level: 80 },
                      { name: '日语', level: 60 }
                    ].map((lang) => (
                      <div key={lang.name} className="">
                        <div className="flex justify-between text-sm mb-1">
                          <span className="font-medium">{lang.name}</span>
                          <span className="text-teal-600">{lang.level}%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div 
                            className="bg-gradient-to-r from-teal-500 to-teal-600 h-2 rounded-full transition-all duration-1000"
                            style={{ width: `${lang.level}%` }}
                          ></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
           </div>
         </div>
       )
     },
      {
        title: "🎓 教育背景",
        backgroundColor: "#F3E5F5", // 浅紫色
        content: (
           <div>
             <div className="bg-gradient-to-r from-indigo-50 to-blue-50 p-6 rounded-xl mb-4 border-l-4 border-indigo-400">
               <div className="flex items-center mb-3">
                 <Image
                   src="/images/中南财经政法大学.png"
                   alt="中南财经政法大学"
                   width={56}
                   height={56}
                   className="object-contain mr-4"
                 />
                 <div>
                   <h3 className="font-bold text-indigo-800 text-lg">中南财经政法大学（211工程）</h3>
                   <p className="text-sm text-indigo-600 font-medium">经济学院 | 国际商务专业 | 统招全日制本硕</p>
                 </div>
               </div>
               <p className="text-gray-700 mb-4 leading-relaxed">理论与实践紧密结合，自主学习能力出色，培养了跨学科的综合能力，立志做一个对国家社会有益的中南大人。</p>
             </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gradient-to-r from-purple-50 to-purple-100 p-4 rounded-lg border border-purple-200">
                <div className="flex items-center mb-3">
                  <span className="text-2xl mr-2">🎯</span>
                  <div>
                    <h4 className="font-bold text-purple-800">硕士研究生</h4>
                    <p className="text-xs text-purple-600">2024.9 - 2026.6</p>
                  </div>
                </div>
                <div className="space-y-1 text-sm text-gray-600">
                  <p>• 经济学分析与应用</p>
                  <p>• 计量经济学应用</p>
                  <p>• 商务英语</p>
                  <p>• R语言数据分析</p>
                </div>
              </div>
              
              <div className="bg-gradient-to-r from-blue-50 to-blue-100 p-4 rounded-lg border border-blue-200">
                <div className="flex items-center mb-3">
                  <span className="text-2xl mr-2">📚</span>
                  <div>
                    <h4 className="font-bold text-blue-800">本科学士</h4>
                    <p className="text-xs text-blue-600">2020.9 - 2024.6</p>
                  </div>
                </div>
                <div className="space-y-1 text-sm text-gray-600">
                  <p>• 计量经济学</p>
                  <p>• 统计学 & 高等数学</p>
                  <p>• Stata数据分析</p>
                  <p>• Python基础 & 数据库</p>
                </div>
              </div>
            </div>
            
            <div className="mt-4 bg-gradient-to-r from-yellow-50 to-orange-50 p-4 rounded-lg border border-yellow-200">
              <div className="flex items-center justify-center">
                <span className="text-lg mr-2">🌟</span>
                <h4 className="font-bold text-orange-800">学术特色</h4>
              </div>
              <div className="grid grid-cols-3 gap-2 mt-3 text-center">
                <span className="bg-yellow-100 text-yellow-800 px-2 py-1 rounded text-xs font-semibold">经济学思维</span>
                <span className="bg-orange-100 text-orange-800 px-2 py-1 rounded text-xs font-semibold">数据分析</span>
                <span className="bg-red-100 text-red-800 px-2 py-1 rounded text-xs font-semibold">国际视野</span>
              </div>
            </div>
          </div>
        )
      },
      {
        title: "得物实习经历",
        backgroundColor: "#FFF9C4", // 浅黄色
        content: (
          <div>
            <div className="bg-gradient-to-r from-red-50 to-pink-50 p-6 rounded-xl mb-4 border-l-4 border-red-400">
              <div className="flex items-center mb-3">
                <Image
                  src="/images/得物.png"
                  alt="得物"
                  width={56}
                  height={56}
                  className="object-contain mr-4"
                />
                <div>
                  <h3 className="font-bold text-red-800 text-lg">上海得物信息集团 | 技术部</h3>
                  <p className="text-sm text-red-600 font-medium">2025.03 - 2025.08</p>
                </div>
              </div>
              <p className="text-gray-700 mb-4 leading-relaxed">参与工单治理全流程，优化数据处理，用 Excel 搭建半自动流程，提升效率与准确率；建知识库和 SQL 模板库，提高自处理率；推动数据看板上线，提升团队效率。</p>
            </div>
           
           <div className="grid grid-cols-2 gap-4">
             <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
               <div className="flex items-center mb-2">
                 <span className="text-2xl mr-2">⚡</span>
                 <h4 className="font-bold text-blue-800">工作提效</h4>
               </div>
               <p className="text-sm text-gray-600 mb-2">Excel自动化流程设计</p>
               <div className="bg-blue-100 px-2 py-1 rounded text-xs text-blue-700 font-semibold">减少70%重复操作</div>
             </div>
             
             <div className="bg-green-50 p-4 rounded-lg border border-green-200">
               <div className="flex items-center mb-2">
                 <span className="text-2xl mr-2">📚</span>
                 <h4 className="font-bold text-green-800">知识库建设</h4>
               </div>
               <p className="text-sm text-gray-600 mb-2">从0到1搭建TS知识库</p>
               <div className="bg-green-100 px-2 py-1 rounded text-xs text-green-700 font-semibold">自处理率提升27%</div>
             </div>
             
             <div className="bg-purple-50 p-4 rounded-lg border border-purple-200">
               <div className="flex items-center mb-2">
                 <span className="text-2xl mr-2">📊</span>
                 <h4 className="font-bold text-purple-800">数据看板</h4>
               </div>
               <p className="text-sm text-gray-600 mb-2">运营大盘需求设计</p>
               <div className="bg-purple-100 px-2 py-1 rounded text-xs text-purple-700 font-semibold">协同开发上线</div>
             </div>
             
             <div className="bg-orange-50 p-4 rounded-lg border border-orange-200">
               <div className="flex items-center mb-2">
                 <span className="text-2xl mr-2">🎯</span>
                 <h4 className="font-bold text-orange-800">业务价值</h4>
               </div>
               <p className="text-sm text-gray-600 mb-2">释放研发资源</p>
               <div className="bg-orange-100 px-2 py-1 rounded text-xs text-orange-700 font-semibold">Q2效率显著提升</div>
             </div>
           </div>
         </div>
       )
     },
    {
       title: "长江证券实习经历",
       backgroundColor: "#F5F5F5", // 浅灰色
       content: (
         <div>
           <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-xl mb-4 border-l-4 border-blue-400">
             <div className="flex items-center mb-3">
               <Image
                 src="/images/长江证券.png"
                 alt="长江证券"
                 width={56}
                 height={56}
                 className="object-contain mr-4"
               />
               <div>
                 <h3 className="font-bold text-blue-800 text-lg">长江证券股份有限公司 | 运营管理中心</h3>
                 <p className="text-sm text-blue-600 font-medium">2025.03 - 2025.08</p>
               </div>
             </div>
             <p className="text-gray-700 mb-4 leading-relaxed">深度参与金融创新，券商私募监测体系，提升数据处理时效；参与智能投顾设计，完成大模型测试；设计运营大盘，实现数字化运营。</p>
           </div>
           
           <div className="space-y-3">
             <div className="bg-gradient-to-r from-yellow-50 to-yellow-100 p-4 rounded-lg border border-yellow-200">
               <div className="flex items-center justify-between mb-2">
                 <div className="flex items-center">
                   <span className="text-2xl mr-2">🔍</span>
                   <h4 className="font-bold text-yellow-800">数据监控体系</h4>
                 </div>
                 <span className="bg-yellow-200 px-2 py-1 rounded text-xs text-yellow-800 font-semibold">Python自动化</span>
               </div>
               <p className="text-sm text-gray-600">构建轻量化数据管道，监控100+款竞品，时效提升100%</p>
             </div>
             
             <div className="bg-gradient-to-r from-purple-50 to-purple-100 p-4 rounded-lg border border-purple-200">
               <div className="flex items-center justify-between mb-2">
                 <div className="flex items-center">
                   <span className="text-2xl mr-2">🤖</span>
                   <h4 className="font-bold text-purple-800">AI产品设计</h4>
                 </div>
                 <span className="bg-purple-200 px-2 py-1 rounded text-xs text-purple-800 font-semibold">大模型测试</span>
               </div>
               <p className="text-sm text-gray-600">参与智能投顾设计，完成5款大模型金融场景适配测试</p>
             </div>
             
             <div className="bg-gradient-to-r from-green-50 to-green-100 p-4 rounded-lg border border-green-200">
               <div className="flex items-center justify-between mb-2">
                 <div className="flex items-center">
                   <span className="text-2xl mr-2">📊</span>
                   <h4 className="font-bold text-green-800">数字化运营</h4>
                 </div>
                 <span className="bg-green-200 px-2 py-1 rounded text-xs text-green-800 font-semibold">BI可视化</span>
               </div>
               <p className="text-sm text-gray-600">设计6大模块运营大盘，配置15+指标自动化看板</p>
             </div>
           </div>
         </div>
       )
     },
    {
       title: "项目展示",
       backgroundColor: "#E8F5E8", // 浅绿色
       content: (
         <div>
           <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-6 rounded-xl mb-4 border-l-4 border-green-400">
             <div className="flex items-center mb-3">
               <Image
                 src="/images/微信小程序.png"
                 alt="微信小程序"
                 width={56}
                 height={56}
                 className="object-contain mr-4"
               />
               <div>
                 <h3 className="font-bold text-green-800 text-lg">微信小程序《海龟汤大全》| 个人开发者</h3>
                 <p className="text-sm text-green-600 font-medium">2025.01 - 2025.08</p>
               </div>
             </div>
             <p className="text-gray-700 mb-4 leading-relaxed">从0到1独立开发微信小程序，集推理游戏、社交互动、数据分析于一体，实现用户增长和商业变现。</p>
           </div>
           
           <div className="grid grid-cols-3 gap-3 mb-4">
             <div className="bg-blue-50 p-3 rounded-lg text-center border border-blue-200">
               <div className="text-2xl font-bold text-blue-600 mb-1">400+</div>
               <div className="text-xs text-gray-600">DAU峰值</div>
             </div>
             <div className="bg-purple-50 p-3 rounded-lg text-center border border-purple-200">
               <div className="text-2xl font-bold text-purple-600 mb-1">15%</div>
               <div className="text-xs text-gray-600">次日留存</div>
             </div>
             <div className="bg-orange-50 p-3 rounded-lg text-center border border-orange-200">
               <div className="text-2xl font-bold text-orange-600 mb-1">AI</div>
               <div className="text-xs text-gray-600">智能解谜</div>
             </div>
           </div>
           
           <div className="grid grid-cols-2 gap-3">
             <div className="bg-indigo-50 p-3 rounded-lg border border-indigo-200">
               <div className="flex items-center mb-2">
                 <span className="text-lg mr-2">🚀</span>
                 <h4 className="font-bold text-indigo-800 text-sm">全链路产品</h4>
               </div>
               <p className="text-xs text-gray-600">PRD撰写 + 架构设计 + 全栈开发</p>
             </div>
             
             <div className="bg-pink-50 p-3 rounded-lg border border-pink-200">
               <div className="flex items-center mb-2">
                 <span className="text-lg mr-2">🌟</span>
                 <h4 className="font-bold text-pink-800 text-sm">社区生态</h4>
               </div>
               <p className="text-xs text-gray-600">UGC系统 + 内容审核 + 用户激励</p>
             </div>
             
             <div className="bg-teal-50 p-3 rounded-lg border border-teal-200">
               <div className="flex items-center mb-2">
                 <span className="text-lg mr-2">📱</span>
                 <h4 className="font-bold text-teal-800 text-sm">流量运营</h4>
               </div>
               <p className="text-xs text-gray-600">公众号矩阵 + 内容运营 + 精准引流</p>
             </div>
             
             <div className="bg-amber-50 p-3 rounded-lg border border-amber-200">
               <div className="flex items-center mb-2">
                 <span className="text-lg mr-2">🤖</span>
                 <h4 className="font-bold text-amber-800 text-sm">AI创新</h4>
               </div>
               <p className="text-xs text-gray-600">DeepSeek-V3 + 实时交互 + 智能解谜</p>
             </div>
           </div>
         </div>
       )
     },
    {
        title: "联系方式",
        backgroundColor: "#FFE0E6", // 浅粉色
        content: (
         <div className="text-center">
           <div className="relative mb-6">
             <div className="text-6xl mb-2">🎯</div>
             <div className="absolute -top-2 -right-2 w-4 h-4 bg-green-400 rounded-full animate-ping"></div>
           </div>
           <h3 className="text-3xl font-bold mb-2 bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">恭喜通关！</h3>
           <p className="text-lg text-gray-600 mb-2">感谢您探索我的数字化简历之旅</p>
           <p className="text-sm text-gray-500 mb-6">期待与您开启下一段精彩的合作故事</p>
           
           <div className="bg-gradient-to-r from-gray-50 to-blue-50 p-4 rounded-xl mb-6">
             <h4 className="font-bold text-gray-800 mb-3">🌟 核心竞争力</h4>
             <div className="grid grid-cols-2 gap-2 text-sm">
               <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded">跨界融合</span>
               <span className="bg-green-100 text-green-800 px-2 py-1 rounded">数据驱动</span>
               <span className="bg-purple-100 text-purple-800 px-2 py-1 rounded">AI应用</span>
               <span className="bg-orange-100 text-orange-800 px-2 py-1 rounded">业务思维</span>
             </div>
           </div>
           
           <div className="space-y-3">
             <button 
               onClick={() => openModal('email')}
               className="block w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white py-3 px-6 rounded-xl hover:from-blue-700 hover:to-blue-800 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1 text-center"
             >
                <span className="flex items-center justify-center">
                  <span className="mr-2">📧</span>
                  <span>发送邮件合作</span>
                </span>
              </button>
              <button 
                onClick={() => openModal('wechat')}
                className="w-full bg-gradient-to-r from-green-600 to-green-700 text-white py-3 px-6 rounded-xl hover:from-green-700 hover:to-green-800 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1 text-center cursor-pointer"
              >
                <span className="flex items-center justify-center">
                  <span className="mr-2">💬</span>
                  <span>微信深度交流</span>
                </span>
              </button>
              <a href="/docs/曹霁-本硕中南财经政法大学-两周内可到岗-可实习6个月以上.pdf" download className="block w-full bg-gradient-to-r from-gray-600 to-gray-700 text-white py-3 px-6 rounded-xl hover:from-gray-700 hover:to-gray-800 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1 text-center">
                <span className="flex items-center justify-center">
                  <span className="mr-2">📄</span>
                  <span>下载完整简历</span>
                </span>
              </a>
           </div>
           
           <div className="mt-6 text-xs text-gray-400">
             <p>&ldquo;数据驱动决策，技术创造价值，AI赋能未来&rdquo;</p>
           </div>
         </div>
       )
     }
  ];

  const progress = ((currentLevel + 1) / levels.length) * 100;

  useEffect(() => {
    let startX = 0;
    let startY = 0;
    let isScrolling = false;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' && currentLevel < levels.length - 1) {
        setCurrentLevel(prev => prev + 1);
        setCharacterX(prev => prev + 200);
      } else if (e.key === 'ArrowLeft' && currentLevel > 0) {
        setCurrentLevel(prev => prev - 1);
        setCharacterX(prev => prev - 200);
      }
    };

    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();
      if (e.deltaY > 0 && currentLevel < levels.length - 1) {
        setCurrentLevel(prev => prev + 1);
        setCharacterX(prev => prev + 200);
      } else if (e.deltaY < 0 && currentLevel > 0) {
        setCurrentLevel(prev => prev - 1);
        setCharacterX(prev => prev - 200);
      }
    };

    // Touch events for iOS-style swiping
    const handleTouchStart = (e: TouchEvent) => {
      startX = e.touches[0].clientX;
      startY = e.touches[0].clientY;
      isScrolling = false;
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (!startX || !startY) return;
      
      const currentX = e.touches[0].clientX;
      const currentY = e.touches[0].clientY;
      const diffX = startX - currentX;
      const diffY = startY - currentY;

      // Determine if this is a horizontal swipe
      if (Math.abs(diffX) > Math.abs(diffY) && Math.abs(diffX) > 10) {
        isScrolling = true;
        e.preventDefault();
      }
    };

    const handleTouchEnd = (e: TouchEvent) => {
      if (!startX || !isScrolling) return;
      
      const endX = e.changedTouches[0].clientX;
      const diffX = startX - endX;
      const threshold = 50; // Minimum swipe distance

      if (Math.abs(diffX) > threshold) {
        if (diffX > 0 && currentLevel < levels.length - 1) {
          // Swipe left - go to next level
          setCurrentLevel(prev => prev + 1);
          setCharacterX(prev => prev + 200);
        } else if (diffX < 0 && currentLevel > 0) {
          // Swipe right - go to previous level
          setCurrentLevel(prev => prev - 1);
          setCharacterX(prev => prev - 200);
        }
      }
      
      startX = 0;
      startY = 0;
      isScrolling = false;
    };

    if (typeof window !== 'undefined') {
      window.addEventListener('keydown', handleKeyDown);
      window.addEventListener('wheel', handleWheel, { passive: false });
      window.addEventListener('touchstart', handleTouchStart, { passive: true });
      window.addEventListener('touchmove', handleTouchMove, { passive: false });
      window.addEventListener('touchend', handleTouchEnd, { passive: true });
    }

    return () => {
      if (typeof window !== 'undefined') {
        window.removeEventListener('keydown', handleKeyDown);
        window.removeEventListener('wheel', handleWheel);
        window.removeEventListener('touchstart', handleTouchStart);
        window.removeEventListener('touchmove', handleTouchMove);
        window.removeEventListener('touchend', handleTouchEnd);
      }
    };
  }, [currentLevel, levels.length]);

  return (
    <div className="relative h-screen overflow-hidden">
      {showStartGame ? (
        <StartGame onStart={startGame} />
      ) : (
        <div className="relative h-screen overflow-hidden bg-gradient-to-br from-blue-400 via-purple-500 to-pink-500">
          {/* iOS-style Animated Background */}
          <div className="absolute inset-0">
            {/* Floating orbs */}
            {isClient && orbs.map((orb, i) => (
              <motion.div
                key={i}
                className="absolute rounded-full bg-white/10 backdrop-blur-sm"
                style={{
                  width: `${orb.width}px`,
                  height: `${orb.height}px`,
                  left: `${orb.left}%`,
                  top: `${orb.top}%`,
                }}
                animate={{
                  y: [0, -30, 0],
                  x: [0, orb.moveX, 0],
                  opacity: [0.1, 0.3, 0.1],
                  scale: [1, 1.1, 1],
                }}
                transition={{
                  duration: orb.animationDuration,
                  repeat: Infinity,
                  delay: orb.animationDelay,
                  ease: "easeInOut"
                }}
              />
            ))}
            {/* Gradient overlay for depth */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/5 via-transparent to-white/5" />
          </div>

          {/* Progress Bar */}
          <ProgressBar progress={progress} />

          {/* Game Levels */}
          <div className="relative h-full">
            {levels.map((level, index) => (
              <GameLevel
                key={index}
                title={level.title}
                content={level.content}
                position={index - currentLevel}
                isActive={index === currentLevel}
                screenWidth={screenWidth}
                backgroundColor={level.backgroundColor || '#FFFFFF'}
              />
            ))}
          </div>

          {/* Character */}
          <Character x={characterX} />

          {/* Contact Modal */}
          <AnimatePresence>
            <ContactModal 
              isOpen={modalOpen}
              onClose={closeModal}
              type={modalType}
              contactInfo={contactInfo}
            />
          </AnimatePresence>

          {/* Level Indicators */}
          <div className="fixed bottom-6 right-6 z-30">
            <div className="bg-white/20 backdrop-blur-xl rounded-2xl p-3 border border-white/30 flex space-x-2" style={{
              boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1), inset 0 1px 0 rgba(255, 255, 255, 0.2)'
            }}>
              {levels.map((_, index) => (
                <motion.button
                  key={index}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === currentLevel ? 'bg-white shadow-lg' : 'bg-white/40 hover:bg-white/60'
                  }`}
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => {
                    setCurrentLevel(index);
                    setCharacterX(100 + index * 200);
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
