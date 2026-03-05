import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { vhsProjects } from "../data/content"; // ✅ Import ข้อมูลเข้ามา

// --- 📺 COMPONENTS ---

// Noise Effect (เอฟเฟกต์ซ่าๆ)
const StaticNoise = ({ opacity = 0.1 }) => (
    <div className="absolute inset-0 pointer-events-none z-20" style={{ opacity }}>
        <div className="absolute inset-0 bg-[url('https://media.giphy.com/media/oEI9uBYSzLpBK/giphy.gif')] bg-cover mix-blend-overlay opacity-50"></div>
    </div>
);

// ปุ่มกดเปลี่ยนช่อง
const ControlButton = ({ label, onClick, disabled }) => (
    <motion.button 
        onClick={onClick} 
        disabled={disabled} 
        whileTap={{ scale: 0.9, y: 2 }} 
        className={`px-4 py-1 bg-[#222] text-[#888] text-xs font-bold rounded-sm border-b-[4px] border-black ${disabled ? 'opacity-50 cursor-not-allowed' : 'hover:bg-[#333] hover:text-white cursor-pointer active:border-b-0'}`}
    >
        {label}
    </motion.button>
);

// ✅ BUTTON GROUP: ส่วนจัดการปุ่มลิงก์ (ใหม่)
const ProjectActions = ({ project }) => {
    if (!project) return null;

    // CASE 1: งานเสร็จแล้ว (Lemony Shop) -> โชว์ปุ่มไปเว็บ & GitHub
    if (project.status === "completed") {
        return (
            <div className="flex flex-wrap gap-4 mt-6 border-t border-green-900/30 pt-4">
                {/* ปุ่มไปหน้าเว็บจริง */}
                <a href={project.links.demo} target="_blank" rel="noopener noreferrer">
                    <motion.button
                        whileHover={{ scale: 1.05, backgroundColor: "rgba(34, 197, 94, 0.2)" }}
                        whileTap={{ scale: 0.95 }}
                        className="px-4 py-2 bg-green-900/20 border border-green-600 text-green-400 text-xs font-bold tracking-widest uppercase hover:text-white transition-colors flex items-center gap-2 cursor-pointer"
                    >
                        <span>▶</span> EXECUTE_DEMO
                    </motion.button>
                </a>
                
                {/* ปุ่มไป GitHub */}
                <a href={project.links.github} target="_blank" rel="noopener noreferrer">
                    <motion.button
                        whileHover={{ scale: 1.05, backgroundColor: "rgba(255, 255, 255, 0.1)" }}
                        whileTap={{ scale: 0.95 }}
                        className="px-4 py-2 bg-white/5 border border-gray-500 text-gray-400 text-xs font-bold tracking-widest uppercase hover:text-white transition-colors flex items-center gap-2 cursor-pointer"
                    >
                        <span>&lt;/&gt;</span> SOURCE_CODE
                    </motion.button>
                </a>
            </div>
        );
    }

    // CASE 2: กำลังทำ (Rules of Horror) -> โชว์ป้ายเหลือง
    if (project.status === "wip") {
        return (
            <div className="mt-6 border-t border-yellow-900/30 pt-4">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-yellow-900/20 border border-yellow-600/50 text-yellow-500 text-xs font-bold tracking-widest animate-pulse">
                    <span>⚠</span> WORK_IN_PROGRESS // UNSTABLE_BUILD
                </div>
            </div>
        );
    }

    // CASE 3: ยังไม่ทำ (Valentine) -> โชว์ป้ายแดง
    return (
        <div className="mt-6 border-t border-red-900/30 pt-4">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-red-900/20 border border-red-600/50 text-red-500 text-xs font-bold tracking-widest opacity-70">
                <span>∅</span> DATA_NOT_FOUND // COMING_SOON
            </div>
        </div>
    );
};

export const VHSProjectSection = () => {
    const [currentTape, setCurrentTape] = useState(null); 
    const [isAnimating, setIsAnimating] = useState(false);
    const [slideIndex, setSlideIndex] = useState(0);
    const [vcrStatus, setVcrStatus] = useState("IDLE");

    const wait = (ms) => new Promise(resolve => setTimeout(resolve, ms));

    const handleTapeChange = async (newTape) => {
        if (isAnimating) return;
        if (currentTape?.id === newTape?.id) return; 

        setIsAnimating(true);

        if (currentTape) {
             setVcrStatus("EJECTING");
             await wait(800); 
             setCurrentTape(null);
             setSlideIndex(0);
             await wait(200); 
        }

        if (newTape) {
           setVcrStatus("INSERTING");
           await wait(50); 
           setCurrentTape(newTape);
           await wait(800); 
           setVcrStatus("PLAYING");
        } else {
             setVcrStatus("IDLE");
        }
        setIsAnimating(false);
    }

    const changeChannel = (direction) => {
        if (!currentTape) return;
        if (direction === 'next') setSlideIndex((prev) => (prev + 1) % currentTape.gallery.length);
        else setSlideIndex((prev) => (prev - 1 + currentTape.gallery.length) % currentTape.gallery.length);
    };

    // Variants
    const headerVariant = { hidden: { opacity: 0, y: -20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } };
    const tvVariant = { hidden: { opacity: 0, scaleY: 0.01, filter: "brightness(3)" }, visible: { opacity: 1, scaleY: 1, filter: "brightness(1)", transition: { duration: 0.8, ease: "circOut" } } };
    const vcrVariant = { hidden: { opacity: 0, y: 100 }, visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "backOut", delay: 0.2 } } };
    const tapeStackVariant = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.15, delayChildren: 0.4 } } };
    const tapeItemVariant = { hidden: { opacity: 0, x: 50 }, visible: { opacity: 1, x: 0, transition: { type: "spring", stiffness: 100 } } };

    return (
        <section className="min-h-screen bg-transparent flex flex-col items-center justify-center py-20 relative overflow-hidden font-mono">
            
            {/* Header */}
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: false, amount: 0.5 }} variants={headerVariant} className="mb-8 text-center z-10">
                <h2 className="text-[2rem] lg:text-[4rem] font-black text-[#ccc] tracking-[5px] uppercase mb-0" style={{ textShadow: "2px 2px 0px #333" }}>EVIDENCE ARCHIVE</h2>
                <p className="text-red-600 tracking-widest text-sm animate-pulse">CLASSIFIED MATERIAL</p>
            </motion.div>

            <div className="flex flex-col xl:flex-row gap-8 w-[95%] max-w-[1600px] items-start justify-center">
                
                {/* 📺 LEFT ZONE: TV */}
                <motion.div initial="hidden" whileInView="visible" viewport={{ once: false, amount: 0.3 }} variants={tvVariant} className="flex-1 w-full max-w-[900px] flex flex-col gap-0 relative z-10 origin-center">
                    {/* TV Screen */}
                    <div className="relative aspect-video bg-[#1a1a1a] rounded-t-lg border-[15px] border-[#222] shadow-2xl overflow-hidden">
                        <div className="absolute inset-0 bg-black flex items-center justify-center overflow-hidden rounded-lg">
                            <AnimatePresence mode="wait">
                                {currentTape && vcrStatus === "PLAYING" ? (
                                    <motion.div key={slideIndex} initial={{ opacity: 0, scale: 1.1, filter: "brightness(2)" }} animate={{ opacity: 1, scale: 1, filter: "brightness(1)" }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }} className="relative w-full h-full">
                                        <img src={currentTape.gallery[slideIndex]} className="w-full h-full object-cover opacity-90" alt="project" />
                                        <div className="absolute top-4 left-6 text-green-400 text-lg lg:text-2xl font-bold tracking-widest drop-shadow-md font-mono">CH-0{slideIndex + 1} &gt; {currentTape.title}</div>
                                        <div className="absolute top-4 right-6 text-green-400 font-mono text-sm animate-pulse">REC ●</div>
                                    </motion.div>
                                ) : (
                                    <div className="absolute inset-0 bg-[#111] flex flex-col items-center justify-center"><div className="text-[#333] text-4xl font-bold tracking-[10px] animate-pulse">NO SIGNAL</div></div>
                                )}
                            </AnimatePresence>
                            <div className="absolute inset-0 rounded-lg pointer-events-none shadow-[inset_0_0_100px_rgba(0,0,0,1)] z-30"></div>
                            <StaticNoise opacity={currentTape && vcrStatus === "PLAYING" ? 0.1 : 0.25} />
                        </div>
                    </div>

                    {/* TV Controls */}
                    <div className="h-[60px] bg-[#151515] border-x-[15px] border-b-[15px] border-[#222] rounded-b-lg flex items-center justify-center gap-12 relative shadow-lg mb-8">
                        <div className="absolute left-6 text-[#444] font-bold italic tracking-wider hidden sm:block">SONY</div>
                        <div className="flex gap-4">
                            <ControlButton label="CH ▼" onClick={() => changeChannel('prev')} disabled={!currentTape} />
                            <ControlButton label="CH ▲" onClick={() => changeChannel('next')} disabled={!currentTape} />
                        </div>
                        <div className="absolute right-6 flex items-center gap-2"><div className={`w-3 h-3 rounded-full ${currentTape ? 'bg-green-500 shadow-[0_0_10px_#0f0]' : 'bg-red-900'}`}></div><span className="text-[#333] text-xs font-bold">POWER</span></div>
                    </div>

                    {/* Digital Log (ที่อยู่ของปุ่ม Actions) */}
                    <div className="mt-2 bg-[#0f0f0f] border-2 border-[#333] p-6 rounded-sm relative overflow-hidden min-h-[150px]">
                        <div className="absolute top-0 left-0 bg-[#333] px-3 py-1 text-xs text-white font-bold">SYSTEM LOG / DESCRIPTION</div>
                        {currentTape && vcrStatus === "PLAYING" ? (
                            <div className="mt-6 font-mono text-green-500 text-sm lg:text-base leading-relaxed">
                                <p className="mb-2 text-white typing-effect">{currentTape.desc}</p>
                                <div className="flex flex-wrap gap-2 text-xs text-gray-500 mb-4">
                                    STACK_DETECTED: {currentTape.stack.map(s => <span key={s} className="text-green-700 border border-green-900/30 px-1">[{s}]</span>)}
                                </div>
                                
                                {/* ✅ เรียกใช้ปุ่ม Actions ตรงนี้ */}
                                <ProjectActions project={currentTape} />

                            </div>
                        ) : (<div className="mt-8 text-[#333] text-center font-mono animate-pulse">WAITING FOR MEDIA INPUT...</div>)}
                        <div className="absolute inset-0 bg-[linear-gradient(rgba(0,255,0,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,255,0,0.03)_1px,transparent_1px)] bg-[size:20px_20px] pointer-events-none"></div>
                    </div>
                </motion.div>

                {/* 📼 RIGHT ZONE: VCR & TAPES (เหมือนเดิม) */}
                <div className="w-full xl:w-[350px] flex flex-col gap-8 relative z-20">
                    <motion.div initial="hidden" whileInView="visible" viewport={{ once: false, amount: 0.3 }} variants={vcrVariant} className="relative w-full bg-[#222] rounded-lg shadow-[0_20px_50px_rgba(0,0,0,0.9)] border-t border-white/10 flex flex-col overflow-visible">
                        <div className="absolute -bottom-3 left-4 w-12 h-4 bg-[#111] rounded-b-lg shadow-lg"></div>
                        <div className="absolute -bottom-3 right-4 w-12 h-4 bg-[#111] rounded-b-lg shadow-lg"></div>
                        <div className="h-[80px] bg-[#1a1a1a] relative flex items-center justify-center border-b-2 border-black/50">
                            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20 pointer-events-none"></div>
                            <div className="w-[75%] h-[50px] bg-[#151515] rounded border-y-[2px] border-[#333] relative shadow-[inset_0_5px_10px_black] flex items-center justify-center overflow-visible z-10">
                                <div className="absolute w-[90%] h-[2px] bg-[#333] top-2"></div>
                                <div className="absolute w-[90%] h-[2px] bg-[#333] bottom-2"></div>
                                 <div className="relative w-full h-full flex justify-center items-end">
                                    <AnimatePresence>
                                    {vcrStatus === "INSERTING" && (
                                        <motion.div initial={{ y: 80, opacity: 0, scale: 1.1 }} animate={{ y: 0, opacity: 1, scale: 0.9 }} exit={{ opacity: 0 }} transition={{ duration: 0.8, ease: "circOut" }} className="w-[80%] h-[45px] bg-[#222] rounded-t-sm shadow-2xl border border-[#333] absolute bottom-0">
                                             <div className="w-full h-full bg-[url('https://www.transparenttextures.com/patterns/dark-leather.png')] opacity-80" style={{ backgroundColor: currentTape?.labelColor || '#333' }}></div>
                                        </motion.div>
                                    )}
                                    {vcrStatus === "EJECTING" && (
                                        <motion.div initial={{ y: 0, opacity: 1, scale: 0.9 }} animate={{ y: 80, opacity: 0, scale: 1.1 }} exit={{ opacity: 0 }} transition={{ duration: 0.8, ease: "circOut" }} className="w-[80%] h-[45px] bg-[#222] rounded-t-sm shadow-2xl border border-[#333] absolute bottom-0">
                                             <div className="w-full h-full bg-[url('https://www.transparenttextures.com/patterns/dark-leather.png')] opacity-80" style={{ backgroundColor: currentTape?.labelColor || '#333' }}></div>
                                        </motion.div>
                                    )}
                                    </AnimatePresence>
                                 </div>
                            </div>
                             <div className="absolute right-4 top-1/2 -translate-y-1/2 z-50">
                                <button onClick={() => handleTapeChange(null)} className="w-10 h-10 bg-[#333] rounded-md border-b-[4px] border-black active:border-b-0 active:translate-y-[4px] shadow-lg flex items-center justify-center group cursor-pointer hover:bg-[#444] transition-all">
                                    <span className="text-[12px] text-white/50 group-hover:text-red-500 font-bold">⏏</span>
                                </button>
                             </div>
                        </div>
                        <div className="h-[60px] bg-gradient-to-b from-[#252525] to-[#1a1a1a] flex items-center px-6 justify-between rounded-b-lg relative z-20">
                             <div className="w-4 h-4 rounded-full bg-red-900 border border-red-950 shadow-[0_0_5px_red]" style={{ backgroundColor: currentTape ? '#00ff00' : '#330000', boxShadow: currentTape ? '0 0 8px #0f0' : 'none' }}></div>
                             <div className="h-[30px] w-[120px] bg-black rounded border border-[#444] flex items-center justify-center shadow-inner">
                                <span className="font-mono text-red-600 text-sm tracking-widest" style={{ textShadow: "0 0 5px red" }}>
                                    {vcrStatus === "PLAYING" ? "PLAY" : vcrStatus === "INSERTING" ? "LOAD..." : vcrStatus === "EJECTING" ? "EJECT..." : "IDLE"}
                                </span>
                             </div>
                             <div className="flex gap-2">
                                 <div className="w-8 h-3 bg-[#444] rounded-full shadow-inner"></div>
                                 <div className="w-8 h-3 bg-[#444] rounded-full shadow-inner"></div>
                                 <div className="w-8 h-3 bg-[#444] rounded-full shadow-inner"></div>
                             </div>
                        </div>
                    </motion.div>

                    <motion.div initial="hidden" whileInView="visible" viewport={{ once: false, amount: 0.3 }} variants={tapeStackVariant} className="flex flex-col gap-4 mt-4">
                        <h3 className="text-[#555] text-sm tracking-widest border-b border-[#333] pb-2">AVAILABLE TAPES</h3>
                        {vhsProjects.map((tape) => (
                            <motion.div key={tape.id} variants={tapeItemVariant} onClick={() => handleTapeChange(tape)} whileHover={currentTape?.id === tape.id ? {} : { x: -5, rotate: -1 }} className={`relative h-[70px] w-full rounded-sm cursor-pointer transition-all duration-300 ${currentTape?.id === tape.id ? 'opacity-40 grayscale pointer-events-none' : 'opacity-100 hover:brightness-110'}`}>
                                <div className="absolute inset-0 bg-[#0a0a0a] border-l-[8px] border-[#111] rounded-r-md flex items-center px-4 overflow-hidden shadow-xl">
                                    <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/black-felt.png')] opacity-70 mix-blend-multiply"></div>
                                    <div className="relative w-full h-[50px] flex items-center px-4 justify-center shadow-md transform -rotate-[0.5deg]" style={{ backgroundColor: tape.labelColor, backgroundImage: `url('https://www.transparenttextures.com/patterns/rough-cloth-light.png')`, backgroundBlendMode: 'overlay', border: '2px solid rgba(0,0,0,0.5)', borderRadius: '2px', boxShadow: 'inset 0 0 10px rgba(0,0,0,0.8)' }}>
                                        <span className="text-black/80 font-bold text-xl tracking-widest uppercase truncate" style={{ fontFamily: "'Courier New', Courier, monospace", textShadow: '1px 1px 2px rgba(0,0,0,0.5)', filter: 'contrast(1.2) brightness(0.9)' }}>{tape.title}</span>
                                        <div className="absolute inset-0 bg-gradient-to-r from-black/30 via-transparent to-black/30 pointer-events-none"></div>
                                        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-40 pointer-events-none"></div>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </div>
        </section>
    );
};