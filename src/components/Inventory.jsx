import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { skills } from "../data/content";

// --- 🌑 TEXTURES & UTILS ---
const GrungeTexture = ({ opacity = 0.1 }) => (
    <div 
        className="absolute inset-0 pointer-events-none mix-blend-overlay"
        style={{ 
            backgroundImage: "url('https://www.transparenttextures.com/patterns/scratched-metal.png')", 
            opacity: opacity,
            filter: "invert(1)" 
        }}
    ></div>
);

// --- 🎒 BACKPACK COMPONENT ---
const BackpackModel = ({ isOpen, onClick }) => {
    const shakeVariant = {
        animate: {
            x: [0, -2, 2, -1, 1, 0],
            y: [0, 1, -1, 2, -2, 0],
            rotate: [0, -1, 1, -0.5, 0.5, 0],
            transition: {
                duration: 0.4,
                repeat: Infinity,
                repeatDelay: 2, 
                ease: "easeInOut"
            }
        }
    };

    return (
        <motion.div 
            onClick={onClick} 
            whileHover={{ scale: 1.05, transition: { duration: 0.2 } }} 
            whileTap={{ scale: 0.95 }} 
            variants={!isOpen ? shakeVariant : {}}
            animate={!isOpen ? "animate" : ""}
            className="w-[250px] h-[320px] md:w-[420px] md:h-[550px] relative cursor-pointer perspective-[1000px] group"
        >
            <div className="absolute bottom-0 left-0 right-0 h-[90%] bg-[#1a1512] rounded-[30px] md:rounded-[40px] shadow-[inset_0_0_60px_rgba(0,0,0,0.8),15px_25px_60px_rgba(0,0,0,0.6)] border-[3px] md:border-[4px] border-[#2e2620] overflow-hidden relative">
                <GrungeTexture opacity={0.3} />
                <div className="absolute bottom-[30px] md:bottom-[50px] left-1/2 -translate-x-1/2 w-[70%] h-[45%] bg-[#14100e] rounded-[20px] md:rounded-[30px] border-[2px] md:border-[3px] border-[#2e2620] shadow-[0_10px_25px_rgba(0,0,0,0.5)] overflow-hidden">
                      <div className="absolute top-[15px] md:top-[20px] left-[10%] right-[10%] h-[2px] md:h-[3px] bg-[#000] border-b-[1px] md:border-b-[2px] border-dashed border-[#444]"></div>
                </div>
            </div>
            <motion.div 
                animate={{ rotateX: isOpen ? 110 : 0, y: isOpen ? -30 : 0, filter: isOpen ? "brightness(0.5)" : "brightness(1)" }} 
                transition={{ type: "spring", stiffness: 80, damping: 15 }} 
                className="absolute top-0 left-0 right-0 h-[140px] md:h-[240px] bg-[#241d18] rounded-[30px_30px_15px_15px] md:rounded-[40px_40px_20px_20px] border-[3px] md:border-[4px] border-[#382e26] border-b-[4px] md:border-b-[6px] border-b-[#111] origin-top z-10 shadow-[0_20px_40px_rgba(0,0,0,0.7)] overflow-hidden"
            >
                <GrungeTexture opacity={0.3} />
                <div className="absolute -bottom-[20px] md:-bottom-[40px] left-[40px] md:left-[80px] w-[30px] md:w-[55px] h-[70px] md:h-[120px] bg-[#1a1512] rounded-[8px] z-[5] border-[2px] md:border-[3px] border-[#2e2620] shadow-sm"></div>
                <div className="absolute -bottom-[20px] md:-bottom-[40px] right-[40px] md:right-[80px] w-[30px] md:w-[55px] h-[70px] md:h-[120px] bg-[#1a1512] rounded-[8px] z-[5] border-[2px] md:border-[3px] border-[#2e2620] shadow-sm"></div>
            </motion.div>
        </motion.div>
    );
};

// --- 📺 MAIN COMPONENT ---
export const InventorySection = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [selectedSkill, setSelectedSkill] = useState(skills[0]);
    // เช็คขนาดจอเพื่อปรับพฤติกรรม Popup
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        const checkMobile = () => setIsMobile(window.innerWidth < 1024);
        checkMobile();
        window.addEventListener('resize', checkMobile);
        return () => window.removeEventListener('resize', checkMobile);
    }, []);

    const textShake = {
        animate: {
            x: [0, -1, 1, -1, 1, 0],
            transition: { duration: 0.5, repeat: Infinity, repeatType: "mirror" }
        }
    };

    return (
        <div className="w-full min-h-screen flex items-center justify-center relative py-10">
            <div className={`flex flex-col lg:flex-row items-center gap-10 lg:gap-16 w-full max-w-[1900px] px-[5vw] transition-all duration-700 ease-[cubic-bezier(0.25,0.1,0.25,1)] ${isOpen && !isMobile ? 'justify-start lg:gap-24' : 'justify-center'}`}>
                
                {/* 🎒 LEFT: BACKPACK */}
                <motion.div layout className="flex-none z-10 flex flex-col items-center relative">
                      {/* 👇 1. แก้คืนเป็น !isOpen เพื่อให้กดที่ตัวกระเป๋าเพื่อสลับเปิด-ปิดได้เหมือนเดิม */}
                      <BackpackModel isOpen={isOpen} onClick={() => setIsOpen(!isOpen)} />
                      
                      <motion.div 
                        animate={isOpen ? { opacity: 0, y: 20 } : { opacity: 1, y: 0 }}
                        className="text-center mt-8 md:mt-12 pointer-events-none relative"
                    >
                         <motion.div 
                            variants={textShake}
                            animate="animate"
                            className="flex flex-col items-center"
                         >
                            <h3 className="text-white/40 tracking-[6px] md:tracking-[10px] text-[1rem] md:text-[1.4rem] font-bold m-0 uppercase opacity-50">EVIDENCE BAG</h3>
                            <motion.p 
                                whileHover={{ scale: 1.1, color: "#fff" }}
                                className="text-white/60 text-[0.7rem] md:text-[0.9rem] mt-2 md:mt-3 tracking-[3px] md:tracking-[5px] font-bold uppercase transition-colors"
                            >
                                [ CLICK TO INSPECT ]
                            </motion.p>
                         </motion.div>
                      </motion.div>
                </motion.div>

                {/* 📺 RIGHT: UI SCREEN (ในมือถือจะเด้งซ้อนทับกระเป๋าเป็น Popup) */}
                {/* 👇 2. แก้โหมดเป็น "popLayout" เพื่อให้ตอนกดปิด พื้นที่มันถูกเคลียร์ทันที ทำให้กระเป๋าสไลด์กลับมาตรงกลางแบบสมูทๆ */}
                <AnimatePresence mode="popLayout">
                    {isOpen && (
                        <motion.div 
                            key="inventory-ui" 
                            initial={{ opacity: 0, scale: 0.9, y: isMobile ? 50 : 0, x: isMobile ? 0 : -50 }} 
                            animate={{ opacity: 1, scale: 1, y: 0, x: 0 }} 
                            exit={{ opacity: 0, scale: 0.9, y: isMobile ? 50 : 0, x: isMobile ? 0 : -50 }} 
                            transition={{ type: "spring", bounce: 0.1, duration: 0.5 }} 
                            className={`${isMobile ? 'absolute inset-x-4 top-10 bottom-10 z-50' : 'relative w-full lg:max-w-[1700px] min-h-[600px] lg:h-[800px] z-20'} bg-[#050505] border-[2px] md:border-[3px] border-[#333] rounded-[1.5rem] md:rounded-[2rem] shadow-[0_0_80px_rgba(0,0,0,0.9)] overflow-hidden flex flex-col`}
                        >
                            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/dark-matter.png')] opacity-20 pointer-events-none"></div>

                            <div className="w-full h-full flex flex-col relative z-10"> 
                                {/* Header */}
                                <div className="flex-none flex justify-between items-center bg-[#0a0a0a] px-4 md:px-8 py-3 md:py-5 border-b-[2px] border-[#222]">
                                    <div className="flex items-center gap-3 md:gap-6">
                                        <span className="w-2 h-2 md:w-3 md:h-3 bg-red-500 rounded-full animate-pulse shadow-[0_0_10px_red]"></span>
                                        <span className="text-white font-bold text-[0.8rem] md:text-[1.2rem] tracking-[2px] md:tracking-[6px] uppercase">Recovered Items</span>
                                    </div>
                                    <button onClick={(e) => { e.stopPropagation(); setIsOpen(false); }} className="text-red-400 hover:text-white border-[1px] md:border-[2px] border-red-900/50 hover:border-red-500 bg-red-950/20 rounded-md px-3 md:px-6 py-1 md:py-2 text-[0.7rem] md:text-[1rem] tracking-[2px] cursor-pointer transition-all uppercase font-bold">
                                        [ CLOSE ]
                                    </button>
                                </div>

                                {/* Content */}
                                <div className="flex flex-col lg:flex-row flex-1 overflow-hidden">
                                    {/* ซ้าย: ตารางไอเทม (ในมือถือจะอยู่บน และ Scroll ได้) */}
                                    <div className="flex-none lg:flex-1 p-4 md:p-8 bg-[#080808] border-b-[2px] lg:border-b-[0px] lg:border-r-[2px] border-[#222] overflow-y-auto h-[40%] lg:h-auto custom-scrollbar">
                                        <div className="grid grid-cols-4 md:grid-cols-3 lg:grid-cols-4 gap-2 md:gap-4">
                                            {skills.map((skill) => {
                                                const isSelected = selectedSkill.name === skill.name;
                                                return (
                                                    <motion.div 
                                                        key={skill.name} 
                                                        onClick={() => setSelectedSkill(skill)} 
                                                        className={`aspect-square border-[1px] md:border-[2px] rounded-lg flex flex-col items-center justify-center cursor-pointer relative p-2 md:p-4 transition-all group ${isSelected ? 'border-red-500 bg-[#1a0505] shadow-[inset_0_0_20px_rgba(255,0,0,0.2)] scale-105' : 'border-[#444] bg-[#111] hover:border-[#666] hover:bg-[#222]'}`}
                                                    >
                                                        <div className={`w-[50%] h-[50%] mb-1 md:mb-3 transition-all flex items-center justify-center ${isSelected ? 'drop-shadow-[0_0_10px_rgba(255,50,50,0.5)]' : 'opacity-80'}`}>
                                                            {skill.icon}
                                                        </div>
                                                        <span className={`text-[0.5rem] md:text-[0.8rem] font-bold text-center leading-none tracking-[1px] uppercase ${isSelected ? 'text-red-400' : 'text-gray-400'}`}>
                                                            {skill.name}
                                                        </span>
                                                    </motion.div>
                                                );
                                            })}
                                        </div>
                                    </div>

                                    {/* ขวา/ล่าง: รายละเอียดไอเทม */}
                                    <div className="flex-1 p-4 md:p-8 bg-[#050505] flex flex-col items-center justify-center text-center relative overflow-y-auto custom-scrollbar">
                                        <AnimatePresence mode="wait">
                                            <motion.div 
                                                key={selectedSkill.name} 
                                                initial={{ opacity: 0, scale: 0.9 }} 
                                                animate={{ opacity: 1, scale: 1 }} 
                                                exit={{ opacity: 0, scale: 0.9 }} 
                                                transition={{ duration: 0.2 }} 
                                                className="w-full flex flex-col items-center gap-3 md:gap-6 relative z-10"
                                            >
                                                <div className="flex-shrink-0 aspect-square w-[80px] md:w-[140px] bg-gradient-to-br from-[#1a0505] to-[#000] border-[2px] md:border-[3px] border-red-900/50 rounded-xl mx-auto flex items-center justify-center p-3 md:p-6 shadow-[0_10px_30px_rgba(255,0,0,0.1)] relative overflow-hidden">
                                                    <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none"></div>
                                                    <div className="w-full h-full text-red-500 flex items-center justify-center drop-shadow-[0_0_15px_rgba(255,0,0,0.4)]">
                                                        {selectedSkill.icon}
                                                    </div>
                                                </div>
                                                <div>
                                                    <h3 className="text-[1.5rem] md:text-[2.5rem] text-white m-0 font-bold uppercase tracking-[2px] md:tracking-[4px] leading-none">{selectedSkill.name}</h3>
                                                    <div className="text-red-500/70 text-[0.6rem] md:text-[0.8rem] tracking-[4px] md:tracking-[6px] font-bold mt-1 md:mt-2 uppercase">--- Data File ---</div>
                                                </div>
                                                <div className="w-[80%] md:w-[60%] h-[1px] md:h-[2px] bg-gradient-to-r from-transparent via-red-900/50 to-transparent"></div>
                                                <p className="text-gray-300 leading-relaxed text-[0.8rem] md:text-[1rem] text-center font-medium max-w-[500px]">
                                                    {selectedSkill.desc}
                                                </p>
                                            </motion.div>
                                        </AnimatePresence>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
};