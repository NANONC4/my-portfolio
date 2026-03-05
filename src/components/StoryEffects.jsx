import { useState, useEffect, useRef } from "react";
import { motion, useScroll, useTransform, useSpring, useMotionValueEvent } from "framer-motion";

// ==========================================
// 1. THE DECODER (ตัวถอดรหัสข้อความ)
// ==========================================
const CYPHER_CHARS = "-_█▓▒░/<>!@#$%^&*()[]{}?";

export const ScrambleText = ({ children, className = "", delay = 0 }) => {
    const [text, setText] = useState(children);
    const [isAnimating, setIsAnimating] = useState(false);
    const originalText = useRef(children);
    
    // รีเซ็ตเมื่อ children เปลี่ยน
    useEffect(() => { originalText.current = children; }, [children]);

    const startScramble = () => {
        if (isAnimating) return;
        setIsAnimating(true);
        
        let iteration = 0;
        const maxIterations = originalText.current.length * 3; // จำนวนรอบการสุ่ม
        
        const interval = setInterval(() => {
            setText((prev) => 
                originalText.current
                    .split("")
                    .map((char, index) => {
                        if (index < iteration) {
                            return originalText.current[index];
                        }
                        return CYPHER_CHARS[Math.floor(Math.random() * CYPHER_CHARS.length)];
                    })
                    .join("")
            );

            if (iteration >= originalText.current.length) {
                clearInterval(interval);
                setIsAnimating(false);
            }
            
            iteration += 1 / 2; // ความเร็วในการแก้คำ (ยิ่งน้อยยิ่งช้า)
        }, 30);
    };

    return (
        <motion.span 
            className={`inline-block font-mono cursor-default ${className}`}
            onViewportEnter={() => setTimeout(startScramble, delay)} // เริ่มเมื่อเห็น
            onHoverStart={startScramble} // เริ่มเมื่อเมาส์ชี้
        >
            {text}
        </motion.span>
    );
};

// ==========================================
// 2. THE OPERATOR HUD (หน้าจอบอกสถานะ)
// ==========================================
export const StoryHUD = () => {
    const { scrollYProgress } = useScroll();
    const [statusText, setStatusText] = useState("SYSTEM_NORMAL");
    const [depth, setDepth] = useState(0);
    
    // ตัวแปลงค่า Scroll 0-1 ให้เป็น % การดาวน์โหลด
    const downloadProgress = useTransform(scrollYProgress, [0, 1], [0, 100]);
    
    // Logic เปลี่ยนข้อความตามความลึก (Storytelling)
    useMotionValueEvent(scrollYProgress, "change", (latest) => {
        setDepth(Math.floor(latest * 5000)); // สมมติว่าลึก 5000 เมตร

        if (latest < 0.2) setStatusText("ESTABLISHING_LINK...");
        else if (latest < 0.5) setStatusText("BYPASSING_FIREWALL...");
        else if (latest < 0.8) setStatusText("ACCESSING_CORE_DATA");
        else setStatusText("CRITICAL: BREACH_DETECTED");
    });

    return (
        <div className="fixed top-0 left-0 w-full h-full pointer-events-none z-[500] font-mono select-none overflow-hidden">
            
            {/* 1. มุมซ้ายบน: สถานะระบบ */}
            <div className="absolute top-4 left-4 md:top-8 md:left-8 flex flex-col gap-1">
                <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-red-600 rounded-full animate-ping"></div>
                    <span className="text-[10px] md:text-xs text-red-600 font-bold tracking-widest bg-black/50 px-1">
                        REC ● {new Date().toLocaleTimeString()}
                    </span>
                </div>
                <div className="text-[10px] text-green-500/80 tracking-wider">
                    STATUS: <span className="text-green-400 font-bold">{statusText}</span>
                </div>
            </div>

            {/* 2. มุมขวาล่าง: ความลึกและการดาวน์โหลด */}
            <div className="absolute bottom-4 right-4 md:bottom-8 md:right-8 text-right">
                <div className="text-[40px] md:text-[60px] font-black leading-none text-white/10">
                    -{depth}m
                </div>
                <div className="flex items-center justify-end gap-2 text-xs text-green-500/70">
                    <span>DOWNLOAD:</span>
                    <motion.span className="font-bold text-green-400">
                        {downloadProgress.get().toFixed(0)}%
                    </motion.span>
                </div>
                {/* Progress Bar */}
                <div className="w-[150px] h-1 bg-gray-800 mt-1 ml-auto">
                    <motion.div 
                        className="h-full bg-green-600"
                        style={{ scaleX: scrollYProgress, transformOrigin: "left" }}
                    />
                </div>
            </div>

            {/* 3. ขอบจอ (Vignette & Scanline) */}
            <div className="absolute inset-0 shadow-[inset_0_0_150px_rgba(0,0,0,0.9)] pointer-events-none"></div>
            <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.1)_50%)] bg-[size:100%_3px] pointer-events-none opacity-20"></div>
            
            {/* 4. เส้นเล็ง (Crosshair) กลางจอ - จางๆ */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[20px] h-[20px] border border-white/20 opacity-30"></div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[2px] h-[4px] bg-white/30"></div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[4px] h-[2px] bg-white/30"></div>

        </div>
    );
};
export const StorySection = ({ children, effect = "fade", speed = 1 }) => {
    const ref = useRef(null);
    
    // จับค่าการ Scroll ของ Section นี้เทียบกับหน้าจอ
    // "start end" = หัว section แตะ ตีนจอ (เริ่มเข้า)
    // "end start" = ตีน section แตะ หัวจอ (ออกพ้นจอ)
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start end", "end start"]
    });

    const smoothProgress = useSpring(scrollYProgress, { damping: 20, stiffness: 100 });

    // --- EFFECT 1: THE DEPTH (ดำดิ่งลงหลุม) ---
    // เหมาะกับ Profile: ค่อยๆ ชัดขึ้นแล้วจางหายไปในความมืด
    const depthAnim = {
        opacity: useTransform(smoothProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]),
        scale: useTransform(smoothProgress, [0, 0.2, 0.9, 1], [0.8, 1, 1, 0.8]),
        y: useTransform(smoothProgress, [0, 1], [100, -100]), // Parallax นิดๆ
    };

    // --- EFFECT 2: THE 3D FLIP (พลิกแฟ้ม/จอ) ---
    // เหมาะกับ Inventory/SCP: เหมือนจอพับขึ้นมาดู แล้วพับเก็บเมื่อเลื่อนผ่าน
    const flipAnim = {
        opacity: useTransform(smoothProgress, [0.1, 0.3, 0.8, 1], [0, 1, 1, 0]),
        rotateX: useTransform(smoothProgress, [0, 0.3, 0.7, 1], [45, 0, 0, -45]), // หมุน 3D
        scale: useTransform(smoothProgress, [0, 0.3, 0.8, 1], [0.8, 1, 1, 0.9]),
        y: useTransform(smoothProgress, [0, 1], [50, -50]),
        transformPerspective: 1000 // ให้ดูมีมิติ
    };

    // --- EFFECT 3: THE CRT TURN ON (ทีวีติด) ---
    // เหมาะกับ VHS: ขยายจากจุดเล็กๆ -> เต็มจอ -> หุบลง
    const crtAnim = {
        opacity: useTransform(smoothProgress, [0.1, 0.2, 0.85, 1], [0, 1, 1, 0]),
        scaleX: useTransform(smoothProgress, [0.1, 0.3], [0.01, 1]), // ยืดแนวนอน
        scaleY: useTransform(smoothProgress, [0.1, 0.4], [0.01, 1]), // ยืดแนวตั้ง
        filter: useTransform(smoothProgress, [0.2, 0.4, 0.8, 1], [
            "brightness(5) blur(10px)", // ตอนเปิดสว่างจ้า
            "brightness(1) blur(0px)",  // ปกติ
            "brightness(1) blur(0px)",
            "brightness(0) blur(10px)"  // ตอนปิดดับไป
        ]),
    };

    // เลือก Animation ตาม Props
    const style = 
        effect === "flip" ? flipAnim :
        effect === "crt" ? crtAnim : 
        depthAnim;

    return (
        <motion.div 
            ref={ref}
            style={style}
            className="w-full relative z-10 py-10" // เว้นระยะให้ Scroll ทำงาน
        >
            {children}
        </motion.div>
    );
};

// ==========================================
// 4. GLITCH TRANSITION (ตัวขั้นรายการ)
// ==========================================
// เส้นๆ รบกวนเวลาเลื่อนผ่านแต่ละ Section
export const ScrollGlitch = () => {
    return (
        <div className="w-full h-[100px] overflow-hidden relative pointer-events-none opacity-30 mix-blend-screen">
             <motion.div 
                animate={{ x: [-10, 10, -5, 5] }}
                transition={{ repeat: Infinity, duration: 0.2 }}
                className="w-full h-[2px] bg-red-500 absolute top-1/2"
             />
             <motion.div 
                animate={{ x: [10, -10, 5, -5] }}
                transition={{ repeat: Infinity, duration: 0.3 }}
                className="w-full h-[2px] bg-green-500 absolute top-1/3"
             />
        </div>
    );
};