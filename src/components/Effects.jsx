import { useEffect, useRef } from "react";
import { motion, useInView, useMotionValue, useMotionTemplate, animate } from "framer-motion";

// ⚠️ เช็ค Path รูปตรงนี้ด้วยนะครับ
import localTexture from "../assets/red_veins2.png"; 
import skullImage from "../assets/black_skull.png"; 

export const BloodScannerText = ({ children, className = "", bgPos = "left center", bgSize = "cover" }) => {
    const maskPos = useMotionValue("-200%"); 
    useEffect(() => { animate(maskPos, ["-500%", "550%"], { duration: 15, repeat: Infinity, repeatType: "mirror", ease: "easeInOut" }); }, []);
    const bloodProps = { backgroundImage: `url(${localTexture})`, backgroundSize: bgSize, backgroundPosition: bgPos, WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent', filter: 'brightness(1.5) contrast(1.2)' };
    return (
        <div className={`relative inline-block ${className}`}>
            <div className="relative z-10 text-white font-bold">{children}</div>
            <motion.div className="absolute inset-0 z-20 pointer-events-none font-bold" style={{ ...bloodProps, maskImage: "linear-gradient(90deg, transparent, black 50%, transparent)", WebkitMaskImage: "linear-gradient(90deg, transparent, black 50%, transparent)", maskSize: "80% 100%", WebkitMaskSize: "80% 100%", maskRepeat: "no-repeat", WebkitMaskRepeat: "no-repeat", maskPosition: maskPos, WebkitMaskPosition: maskPos }}>{children}</motion.div>
        </div>
    );
};

export const BloodScannerImage = ({ src, texture, className = "", style = {} }) => {
    const maskPos = useMotionValue("-200%"); 
    useEffect(() => { animate(maskPos, ["-500%", "550%"], { duration: 15, repeat: Infinity, repeatType: "mirror", ease: "easeInOut" }); }, []);
    const scannerMask = "linear-gradient(90deg, transparent 0%, black 45%, black 55%, transparent 100%)";
    const shapeMask = `url(${src})`;
    return (
        <div className={`relative inline-block ${className}`} style={style}>
            <img src={src} alt="base skull" className="relative z-10 block w-full h-auto opacity-100" />
            <motion.div className="absolute inset-0 z-20 pointer-events-none" style={{ maskImage: scannerMask, WebkitMaskImage: scannerMask, maskSize: "80% 100%", WebkitMaskSize: "80% 100%", maskRepeat: "no-repeat", WebkitMaskRepeat: "no-repeat", maskPosition: useMotionTemplate`${maskPos} center`, WebkitMaskPosition: useMotionTemplate`${maskPos} center` }}>
                <div className="w-full h-full" style={{ backgroundImage: `url(${texture})`, backgroundSize: 'cover', backgroundPosition: 'center', filter: 'brightness(1.8) contrast(1.5) saturate(1.5) hue-rotate(-10deg)', maskImage: shapeMask, WebkitMaskImage: shapeMask, maskSize: "100% 100%", WebkitMaskSize: "100% 100%", maskRepeat: "no-repeat", WebkitMaskRepeat: "no-repeat", maskPosition: "center", WebkitMaskPosition: "center" }} />
            </motion.div>
        </div>
    );
};

export const BloodDripDivider = ({ color, direction, isRedGradient = false }) => {
    const path = "M0,0 C10,0 15,30 20,35 C25,40 30,10 40,10 C50,10 55,45 60,45 C65,45 70,5 80,5 C90,5 95,25 100,25 V0 H0 Z";
    const gradientId = "blood-gradient";
    return (
        <div className="h-[60px] w-full relative z-[5] pointer-events-none" style={{ marginTop: direction === 'down' ? '-1px' : '-59px', marginBottom: direction === 'up' ? '-1px' : '-59px', transform: direction === 'up' ? 'rotate(180deg)' : 'none' }}>
            <svg viewBox="0 0 100 50" preserveAspectRatio="none" className="w-full h-full block">
                {isRedGradient && (<defs><linearGradient id={gradientId} x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" style={{ stopColor: '#8a0303', stopOpacity: 1 }} /><stop offset="100%" style={{ stopColor: '#0f2e0f', stopOpacity: 1 }} /></linearGradient></defs>)}
                <path d={path} fill={isRedGradient ? `url(#${gradientId})` : color} />
            </svg>
        </div>
    );
};

export const FadeIn = ({ children, direction = "up", delay = 0, className = "" }) => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: false, amount: 0.3 });
    const variants = { hidden: { opacity: 0, y: direction === "up" ? 100 : direction === "down" ? -100 : 0, x: direction === "left" ? -100 : direction === "right" ? 100 : 0, filter: "blur(10px)", scale: 0.9 }, visible: { opacity: 1, y: 0, x: 0, filter: "blur(0px)", scale: 1, transition: { duration: 0.8, ease: "easeOut", delay: delay } } };
    return <motion.div ref={ref} initial="hidden" animate={isInView ? "visible" : "hidden"} variants={variants} className={className}>{children}</motion.div>;
};

export const LiquidCurtain = ({ status }) => {
    if (!["CURTAIN_IN", "CURTAIN_OUT"].includes(status)) return null;
    return (
        <motion.div initial={{ y: "-100%" }} animate={status === "CURTAIN_IN" ? { y: "0%" } : { y: "200%" }} transition={{ type: "spring", damping: 25, stiffness: 40, mass: 2, restDelta: 0.001 }} className="fixed inset-0 z-[100] pointer-events-none flex flex-col justify-end">
             <LiquidLayer color="#500000" height="120vh" delay={0.1} zIndex={1} />
             <LiquidLayer color="#8a0303" height="115vh" delay={0.05} zIndex={2} />
             <LiquidLayer color="#b30000" height="110vh" delay={0} zIndex={3} />
        </motion.div>
    );
};
const LiquidLayer = ({ color, height, zIndex, delay }) => (
    <motion.div initial={{ y: "-100%" }} animate={{ y: "0%" }} transition={{ type: "spring", damping: 15, stiffness: 40, mass: 3, delay: delay }} className="absolute top-0 left-0 w-full" style={{ height: height, zIndex: zIndex }}>
        <div style={{ width: '100%', height: '100%', background: color }}></div>
        <div style={{ position: 'absolute', top: '100%', left: 0, width: '100%', overflow: 'hidden', lineHeight: 0, transform: 'translateY(-1px)' }}><svg relative="" style={{ display: 'block', width: 'calc(100% + 1.3px)', height: '150px' }} data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none"><path d="M985.66,92.83C906.67,72,823.78,31,743.84,14.19c-82.26-17.34-168.06-16.33-250.45.39-57.84,11.73-114,31.07-172,41.86A600.21,600.21,0,0,1,0,27.35V0H1200V95.8C1132.19,118.92,1055.71,111.31,985.66,92.83Z" style={{ fill: color }}></path></svg></div>
    </motion.div>
);

// 👇 1. เพิ่มตัวช่วยหั่นตัวอักษรรอไว้ (เอาไว้เหนือ StaticTextGroup)
const SplitText = ({ text, className, styleProps }) => {
    const segmenter = new Intl.Segmenter('th-TH', { granularity: 'grapheme' });
    const letters = Array.from(segmenter.segment(text)).map(s => s.segment);
    return (
        <div className={className} style={styleProps}>
            {letters.map((letter, index) => (
                <span key={index} style={{ display: "inline" }}>
                    {letter === " " ? "\u00A0" : letter}
                </span>
            ))}
        </div>
    );
};

// 👇 2. นำ SplitText มาใช้แทน div ข้อความธรรมดา
export const StaticTextGroup = ({ color, isBloody, bloodProps }) => {
    const styleProps = isBloody ? bloodProps : { color: color };
    return (
        <div className="flex flex-col items-center gap-[15px] lg:gap-[20px] px-4 text-center">
            <SplitText text="PORTFOLIO" styleProps={styleProps} className="text-[clamp(1rem,2vw,1.5rem)] tracking-[0.5em] font-bold mb-[10px] m-0 pl-[0.5em]" />
            <SplitText text="CHATCHAI" styleProps={styleProps} className="font-black leading-[0.9] tracking-[-2px] m-0 text-[clamp(3rem,12vw,9rem)]" />
            <SplitText text="DANRUNGRUANG" styleProps={styleProps} className="font-black leading-[0.9] tracking-[-2px] m-0 text-[clamp(3rem,12vw,9rem)]" />
            
            {/* ✅ ถอด flex-wrap ออก + เพิ่ม whitespace-nowrap + ลดขนาดเล็กน้อย */}
            <div className="flex items-center justify-center gap-[4px] lg:gap-5 mt-[15px] lg:mt-[25px] opacity-90 whitespace-nowrap">
                <SplitText text="มหาวิทยาลัยศรีปทุม" styleProps={styleProps} className="text-[clamp(0.75rem,1.5vw,1.2rem)] tracking-[2px] lg:tracking-[4px] font-medium m-0 pl-[2px] lg:pl-[4px]" />
                <SplitText text="•" styleProps={styleProps} className="text-red-600 text-[0.8rem] lg:text-[1.2rem] opacity-70 m-0" />
                <SplitText text="สาขาอินเตอร์แอคทีฟและเกม" styleProps={styleProps} className="text-[clamp(0.75rem,1.5vw,1.2rem)] tracking-[2px] lg:tracking-[4px] font-medium m-0 pl-[2px] lg:pl-[4px]" />
            </div>
        </div>
    );
};
// ✅ แก้ไข DrawingBorder: เพิ่มเอฟเฟกต์ "Materialize" (วาดกรอบก่อน -> ของค่อยโผล่)
export const DrawingBorder = ({ children }) => {
  return (
    <div className="relative p-4"> 
      
      {/* 1. เนื้อหาข้างใน (Inventory) */}
      {/* 🔴 แก้ตรงนี้: เปลี่ยน div เป็น motion.div เพื่อสั่ง Animation */}
      <motion.div 
        className="relative z-10"
        
        // เริ่มต้น: ล่องหน (Opacity 0) และย่อเล็กนิดนึง (Scale 0.95)
        initial={{ opacity: 0, scale: 0.95 }} 
        
        // ตอนจบ: ชัดเจน (Opacity 1) และขนาดปกติ (Scale 1)
        whileInView={{ opacity: 1, scale: 1 }} 
        
        transition={{ 
            delay: 2.0,   // ⏳ รอ 2 วินาที (ให้เส้นวาดเกือบครบก่อน)
            duration: 0.5, // ใช้เวลาเฟดเข้า 0.5 วิ
            ease: "easeOut"
        }}
      >
        {children}
      </motion.div>

      {/* 2. SVG เส้นวาด (Laser Border) - อันนี้โค้ดเดิมครับ */}
      <svg 
        className="absolute inset-0 w-full h-full pointer-events-none overflow-visible"
        xmlns="http://www.w3.org/2000/svg"
      >
        <motion.rect
          x="2" 
          y="2" 
          width="calc(100% - 4px)" 
          height="calc(100% - 4px)" 
          rx="15" 
          ry="15"
          fill="none" 
          stroke="#ff0000" 
          strokeWidth="2" 
          
          // Animation เส้นวาด (ใช้เวลา 2.5 วิ)
          initial={{ pathLength: 0, opacity: 0 }} 
          whileInView={{ pathLength: 1, opacity: 1 }} 
          transition={{ duration: 2.5, ease: "easeInOut" }} 
          
          style={{ filter: "drop-shadow(0 0 8px rgba(255, 0, 0, 0.8))" }}
        />
      </svg>
    </div>
  );
};
export const StuntDoubleGroup = ({ status, isFallen }) => {
    return (
        <motion.div 
            initial="bleed" 
            animate={isFallen ? "fall" : "bleed"} 
            variants={{ bleed: {}, fall: { transition: { staggerChildren: 0.03, staggerDirection: 1 } } }} 
            className="flex flex-col items-center gap-[15px] lg:gap-[20px] px-4 text-center"
        >
            <FallingLine text="PORTFOLIO" status={status} className="text-[clamp(1rem,2vw,1.5rem)] tracking-[0.5em] font-bold mb-[10px] m-0 pl-[0.5em]" />
            <FallingLine text="CHATCHAI" status={status} className="font-black leading-[0.9] tracking-[-2px] m-0 text-[clamp(3rem,12vw,9rem)]" />
            <FallingLine text="DANRUNGRUANG" status={status} className="font-black leading-[0.9] tracking-[-2px] m-0 text-[clamp(3rem,12vw,9rem)]" />
            
            {/* ✅ ทำเหมือนกันเพื่อให้อนิเมชั่นลื่นไหล ไม่เด้งตัดบรรทัด */}
            <div className="flex items-center justify-center gap-[4px] lg:gap-5 mt-[15px] lg:mt-[25px] opacity-90 whitespace-nowrap">
                <FallingLine text="มหาวิทยาลัยศรีปทุม" status={status} className="text-[clamp(0.75rem,1.5vw,1.2rem)] tracking-[2px] lg:tracking-[4px] font-medium m-0 pl-[2px] lg:pl-[4px]" />
                <FallingLine text="•" status={status} className="text-red-600 text-[0.8rem] lg:text-[1.2rem] opacity-70 m-0" />
                <FallingLine text="สาขาอินเตอร์แอคทีฟและเกม" status={status} className="text-[clamp(0.75rem,1.5vw,1.2rem)] tracking-[2px] lg:tracking-[4px] font-medium m-0 pl-[2px] lg:pl-[4px]" />
            </div>
        </motion.div>
    );
};

// ✅ แก้ไขแค่ Component นี้ครับ (เอาไปทับตัวเดิมล่างสุดของ Effects.jsx)
// ✅ แก้ไข Component นี้ตัวเดียว (เอาไปทับตัวเดิมล่างสุดของ Effects.jsx)
// ✅ แก้ไข Component นี้ตัวเดียว (เอาไปทับตัวเดิมล่างสุดของ Effects.jsx)
const FallingLine = ({ text, status, className }) => {
    // 👇 ใช้ Intl.Segmenter เพื่อหั่นภาษาไทยไม่ให้สระ/วรรณยุกต์แตกกระจาย
    const segmenter = new Intl.Segmenter('th-TH', { granularity: 'grapheme' });
    const letters = Array.from(segmenter.segment(text)).map(s => s.segment);

    return (
        <div className={className}>
            {letters.map((letter, index) => (
                <motion.span 
                    key={index} 
                    style={{ display: "inline" }} 
                    variants={{ 
                        bleed: { 
                            color: ["#ffffff", "#ff0000"], 
                            opacity: 1, 
                            display: "inline",
                            transition: { duration: 1.5, ease: "easeInOut" } 
                        }, 
                        fall: { 
                            display: "inline-block",
                            y: "150vh", 
                            rotate: Math.random() * 180 - 90, 
                            opacity: 0, 
                            color: "#ff0000", 
                            transition: { duration: 1.5, ease: [0.42, 0, 1, 1] } 
                        } 
                    }}
                >
                    {/* ใช้ &nbsp; เพื่อรักษาระยะห่าง space ให้เท่าฟอนต์ปกติ */}
                    {letter === " " ? "\u00A0" : letter}
                </motion.span>
            ))}
        </div>
    );
};