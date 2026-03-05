// ไฟล์: src/components/Inventory.jsx

import { useState } from "react";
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
    // ✅ อนิเมชั่นสั่นแบบไม่สมมาตร (กระตุกๆ)
    const shakeVariant = {
        animate: {
            x: [0, -2, 2, -1, 1, 0],
            y: [0, 1, -1, 2, -2, 0],
            rotate: [0, -1, 1, -0.5, 0.5, 0],
            transition: {
                duration: 0.4,
                repeat: Infinity,
                repeatDelay: 2, // สั่นเป็นพักๆ เหมือนมีอะไรดิ้นอยู่ข้างใน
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
            className="w-[300px] h-[380px] md:w-[420px] md:h-[550px] relative cursor-pointer perspective-[1000px] group"
        >
            <div className="absolute bottom-0 left-0 right-0 h-[90%] bg-[#1a1512] rounded-[40px] shadow-[inset_0_0_60px_rgba(0,0,0,0.8),15px_25px_60px_rgba(0,0,0,0.6)] border-[4px] border-[#2e2620] overflow-hidden relative">
                <GrungeTexture opacity={0.3} />
                <div className="absolute bottom-[50px] left-1/2 -translate-x-1/2 w-[70%] h-[45%] bg-[#14100e] rounded-[30px] border-[3px] border-[#2e2620] shadow-[0_10px_25px_rgba(0,0,0,0.5)] overflow-hidden">
                      <div className="absolute top-[20px] left-[10%] right-[10%] h-[3px] bg-[#000] border-b-[2px] border-dashed border-[#444]"></div>
                </div>
            </div>
            <motion.div 
                animate={{ rotateX: isOpen ? 110 : 0, y: isOpen ? -40 : 0, filter: isOpen ? "brightness(0.5)" : "brightness(1)" }} 
                transition={{ type: "spring", stiffness: 80, damping: 15 }} 
                className="absolute top-0 left-0 right-0 h-[180px] md:h-[240px] bg-[#241d18] rounded-[40px_40px_20px_20px] border-[4px] border-[#382e26] border-b-[6px] border-b-[#111] origin-top z-10 shadow-[0_30px_60px_rgba(0,0,0,0.7)] overflow-hidden"
            >
                <GrungeTexture opacity={0.3} />
                <div className="absolute -bottom-[30px] md:-bottom-[40px] left-[50px] md:left-[80px] w-[40px] md:w-[55px] h-[90px] md:h-[120px] bg-[#1a1512] rounded-[10px] z-[5] border-[3px] border-[#2e2620] shadow-sm"></div>
                <div className="absolute -bottom-[30px] md:-bottom-[40px] right-[50px] md:right-[80px] w-[40px] md:w-[55px] h-[90px] md:h-[120px] bg-[#1a1512] rounded-[10px] z-[5] border-[3px] border-[#2e2620] shadow-sm"></div>
            </motion.div>
        </motion.div>
    );
};

// --- 📺 MAIN COMPONENT ---
export const InventorySection = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [selectedSkill, setSelectedSkill] = useState(skills[0]);

    // ✅ อนิเมชั่นข้อความสั่นๆ
    const textShake = {
        animate: {
            x: [0, -1, 1, -1, 1, 0],
            transition: { duration: 0.5, repeat: Infinity, repeatType: "mirror" }
        }
    };

    return (
        <div className="w-full min-h-[800px] lg:h-[1000px] flex items-center justify-center relative py-10">
            <div className={`flex flex-col lg:flex-row items-center gap-16 w-full max-w-[1900px] px-[5vw] transition-all duration-700 ease-[cubic-bezier(0.25,0.1,0.25,1)] ${isOpen ? 'justify-start lg:gap-24' : 'justify-center'}`}>
                
                {/* 🎒 LEFT: BACKPACK */}
                <motion.div layout className="flex-none z-30 flex flex-col items-center relative">
                      <BackpackModel isOpen={isOpen} onClick={() => setIsOpen(!isOpen)} />
                      
                      <motion.div 
                        animate={isOpen ? { opacity: 0, y: 20 } : { opacity: 1, y: 0 }}
                        className="text-center mt-12 pointer-events-none relative"
                    >
                         {/* ✅ เอาพื้นหลังและกรอบออก เหลือแค่ Text สั่นๆ */}
                         <motion.div 
                            variants={textShake}
                            animate="animate"
                            className="flex flex-col items-center"
                         >
                            <h3 className="text-white/40 tracking-[10px] text-[1.4rem] font-bold m-0 uppercase opacity-50">EVIDENCE BAG</h3>
                            <motion.p 
                                whileHover={{ scale: 1.1, color: "#fff" }}
                                className="text-white/60 text-[0.9rem] mt-3 tracking-[5px] font-bold uppercase transition-colors"
                            >
                                [ CLICK TO INSPECT ]
                            </motion.p>
                         </motion.div>
                      </motion.div>
                </motion.div>

                {/* 📺 RIGHT: UI SCREEN */}
                <AnimatePresence mode="popLayout">
                    {isOpen && (
                        <motion.div 
                            key="inventory-ui" 
                            initial={{ opacity: 0, scaleX: 0, x: -50 }} 
                            animate={{ opacity: 1, scaleX: 1, x: 0 }} 
                            exit={{ opacity: 0, scaleX: 0, x: -50 }} 
                            transition={{ type: "spring", bounce: 0.1, duration: 0.5 }} 
                            className="w-full lg:max-w-[1700px] bg-[#050505] border-[3px] border-[#333] rounded-[2rem] shadow-[0_0_80px_rgba(0,0,0,0.8)] overflow-hidden flex flex-col min-h-[600px] lg:h-[800px] relative z-20"
                        >
                            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/dark-matter.png')] opacity-20 pointer-events-none"></div>

                            <div className="w-full h-full flex flex-col relative z-10"> 
                                <div className="flex-none flex justify-between items-center bg-[#0a0a0a] px-8 lg:px-12 py-5 border-b-[2px] border-[#222]">
                                    <div className="flex items-center gap-6">
                                        <span className="w-3 h-3 bg-white rounded-full animate-pulse shadow-[0_0_15px_white]"></span>
                                        <span className="text-white font-bold text-[1.2rem] lg:text-[1.5rem] tracking-[6px] uppercase">Recovered Items</span>
                                    </div>
                                    <button onClick={() => setIsOpen(false)} className="text-white hover:text-gray-300 border-[2px] border-[#333] hover:border-white rounded-md px-6 py-2 text-[0.9rem] lg:text-[1rem] tracking-[3px] cursor-pointer transition-all uppercase font-bold">
                                        [x] Close
                                    </button>
                                </div>

                                <div className="flex flex-col lg:flex-row flex-1 overflow-hidden">
                                    <div className="flex-1 p-8 lg:p-10 bg-[#080808] border-r-[0px] lg:border-r-[2px] border-b lg:border-b-[0px] border-[#222] overflow-y-auto custom-scrollbar">
                                        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-6">
                                            {skills.map((skill) => {
                                                const isSelected = selectedSkill.name === skill.name;
                                                return (
                                                    <motion.div 
                                                        key={skill.name} 
                                                        onClick={() => setSelectedSkill(skill)} 
                                                        className={`aspect-square border-[2px] rounded-lg flex flex-col items-center justify-center cursor-pointer relative p-4 transition-all group ${isSelected ? 'border-white bg-[#151515] shadow-[inset_0_0_30px_rgba(255,255,255,0.05)] scale-[1.02]' : 'border-[#444] bg-[#1a1a1a] hover:border-[#666] hover:bg-[#222]'}`}
                                                    >
                                                        <div className={`w-[50%] h-[50%] mb-3 transition-all flex items-center justify-center ${isSelected ? 'drop-shadow-[0_0_15px_rgba(255,255,255,0.2)]' : 'opacity-100'}`}>
                                                            {skill.icon}
                                                        </div>
                                                        <span className={`text-[0.7rem] lg:text-[0.9rem] font-bold text-center leading-tight tracking-[1px] uppercase ${isSelected ? 'text-white' : 'text-gray-300 group-hover:text-white'}`}>
                                                            {skill.name}
                                                        </span>
                                                        <div className={`absolute top-0 right-0 w-3 h-3 border-t-[3px] border-r-[3px] ${isSelected ? 'border-white' : 'border-[#444]'}`}></div>
                                                        <div className={`absolute bottom-0 left-0 w-3 h-3 border-b-[3px] border-l-[3px] ${isSelected ? 'border-white' : 'border-[#444]'}`}></div>
                                                    </motion.div>
                                                );
                                            })}
                                        </div>
                                    </div>

                                    <div className="flex-1 p-8 lg:p-12 bg-[#050505] flex flex-col items-center justify-start pt-12 lg:pt-16 text-center relative overflow-hidden">
                                        <AnimatePresence mode="wait">
                                            <motion.div 
                                                key={selectedSkill.name} 
                                                initial={{ opacity: 0, x: 20 }} 
                                                animate={{ opacity: 1, x: 0 }} 
                                                exit={{ opacity: 0, x: -20 }} 
                                                transition={{ duration: 0.2 }} 
                                                className="w-full flex flex-col items-center gap-6 relative z-10"
                                            >
                                                <div className="flex-shrink-0 aspect-square w-[140px] lg:w-[160px] bg-gradient-to-br from-[#111] to-[#000] border-[3px] border-[#333] rounded-xl mx-auto flex items-center justify-center p-6 shadow-[0_20px_60px_rgba(0,0,0,0.7)] relative overflow-hidden">
                                                    <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10 pointer-events-none"></div>
                                                    <div className="w-full h-full text-white flex items-center justify-center">
                                                        {selectedSkill.icon}
                                                    </div>
                                                </div>
                                                <div>
                                                    <h3 className="text-[2rem] lg:text-[3rem] text-white m-0 font-bold uppercase tracking-[4px] leading-none">{selectedSkill.name}</h3>
                                                    <div className="text-gray-400 text-[0.8rem] tracking-[6px] font-bold mt-2 uppercase">--- Evidence File ---</div>
                                                </div>
                                                <div className="w-[60%] h-[2px] bg-[#333]"></div>
                                                <p className="text-white leading-relaxed text-[0.95rem] lg:text-[1.1rem] text-center font-medium max-w-[500px]">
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