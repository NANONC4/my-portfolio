import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

// 👇 IMPORT COMPONENTS
import Resume from "./Resume"; 
import { Navbar } from "./components/Navbar"; 
import { InventorySection } from "./components/Inventory";
import { VHSProjectSection } from "./components/VHSSection";
import { CurtainReveal } from "./components/StoryTransitions"; 
import { BackgroundController } from "./components/BackgroundController"; 

import { 
    BloodScannerText, 
    BloodScannerImage, 
    // ❌ เอา BloodDripDivider ออกแล้ว
    FadeIn, 
    LiquidCurtain, 
    StaticTextGroup, 
    StuntDoubleGroup, 
    DrawingBorder
} from "./components/Effects";

// 👇 ASSETS
import localTexture from "./assets/red_veins2.png"; 
import skullImage from "./assets/black_skull.png"; 

// 🔦 Flashlight Scene (แก้ไขล็อคหน้าจอไม่ให้เลื่อนในมือถือ)
const FlashlightScene = ({ status, onStart }) => {
    const [isLightOn, setIsLightOn] = useState(false);
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
    const [rawMouse, setRawMouse] = useState({ x: 0, y: 0 });

    useEffect(() => {
        const updatePosition = (clientX, clientY) => {
            setMousePosition({ x: clientX - window.innerWidth / 2, y: clientY - window.innerHeight / 2 });
            setRawMouse({ x: clientX, y: clientY });
        };
        const handleMouseMove = (e) => updatePosition(e.clientX, e.clientY);
        
        // 👇 1. เพิ่มตัวบล็อกการเลื่อนหน้าจอบนมือถือ
        const handleTouchMove = (e) => {
            if (e.cancelable) {
                e.preventDefault(); // <--- บล็อกไม่ให้หน้าจอมือถือขยับ
            }
            if (e.touches.length > 0) {
                const touch = e.touches[0];
                updatePosition(touch.clientX, touch.clientY);
            }
        };

        window.addEventListener("mousemove", handleMouseMove);
        // 👇 2. ใส่ { passive: false } เพื่อให้อนุญาตการบล็อกการเลื่อนได้สมบูรณ์
        window.addEventListener("touchmove", handleTouchMove, { passive: false }); 
        
        return () => {
            window.removeEventListener("mousemove", handleMouseMove);
            window.removeEventListener("touchmove", handleTouchMove);
        };
    }, []);

    const bloodProps = { backgroundImage: `url(${localTexture})`, backgroundSize: 'cover', backgroundPosition: 'center', WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent', filter: 'brightness(1.2) contrast(1.2)' };
    
    return (
        // 👇 3. เปลี่ยนกรอบนอกสุดให้เป็น fixed, ใส่ 100dvh (พอดีจอมือถือเป๊ะๆ) และ touch-none
        <motion.div exit={{ opacity: 0 }} className="fixed inset-0 w-[100vw] h-[100dvh] z-[60] overflow-hidden touch-none">
            {status === "IDLE" && (
                <>
                      <div className="fixed inset-0 pointer-events-none z-[9999]">
                         <motion.div 
                             onClick={() => setIsLightOn(!isLightOn)} 
                             animate={{ x: mousePosition.x * 0.05, y: mousePosition.y * 0.05 }} 
                             transition={{ type: "tween", ease: "backOut", duration: 0.5 }} 
                             className="absolute top-[10%] lg:top-auto lg:bottom-[10%] left-[calc(50%-125px)] lg:left-[2%] w-[250px] lg:w-[350px] h-[90px] lg:h-[120px] z-[9999] pointer-events-auto cursor-pointer" 
                             style={{ transformStyle: 'preserve-3d' }}
                         >
                             {/* 👇 1. ไฟฉายหมุน 60 องศาให้ชี้ลงมา */}
                             <div className="relative w-full h-full rotate-[60deg] lg:-rotate-45">
                                 
                                 {/* 👇 2. แก้ความยาวกระบอกตรงนี้! เปลี่ยน w-full เป็น w-[200px] เพื่อไม่ให้มันยาวทะลุหัวเลนส์ */}
                                 <div className="absolute top-0 left-0 w-[200px] lg:w-[300px] h-full bg-gradient-to-b from-[#1a1a1a] via-[#444] to-[#111] shadow-[0_15px_30px_rgba(0,0,0,0.8)] z-[1]"></div>
                                 
                                 {/* ตูดไฟฉาย */}
                                 <div className="absolute top-0 -left-[20px] lg:-left-[25px] w-[40px] lg:w-[50px] h-full rounded-full bg-[#0a0a0a] z-0"></div>
                                 
                                 {/* 👇 3. หัวไฟฉาย (เลนส์) ปรับ right นิดหน่อยให้พอดีเป๊ะ */}
                                 <div className="absolute top-0 right-[25px] lg:right-[25px] w-[40px] lg:w-[50px] h-full rounded-full z-[2] border-[2px] border-[#555] transition-all duration-200" 
                                     style={{ background: isLightOn ? 'radial-gradient(circle at 30% 30%, #fff 0%, #ddd 20%, #222 100%)' : 'radial-gradient(circle at 30% 30%, #333 0%, #111 100%)', boxShadow: isLightOn ? '0 0 40px rgba(255,255,255,0.8)' : 'none' }}>
                                 </div>
                                 
                             </div>
                             {!isLightOn && ( 
                                 <motion.p 
                                     initial={{ opacity: 0 }} 
                                     animate={{ opacity: [0, 1, 0] }} 
                                     transition={{ repeat: Infinity, duration: 2 }} 
                                     // 👇 2. เปลี่ยน -bottom-[35px] เป็น -bottom-[70px] ดันข้อความหนีหัวไฟฉายที่ทิ่มลงมา
                                     className="absolute -bottom-[70px] lg:bottom-auto lg:-top-[50px] w-full text-center text-[0.8rem] lg:text-[0.9rem] font-bold text-red-500 tracking-[3px]"
                                 >
                                     CLICK TO OPERATE
                                 </motion.p> 
                             )}
                         </motion.div>
                     </div>
                    <AnimatePresence>{isLightOn && ( <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed w-[300px] h-[300px] lg:w-[500px] lg:h-[500px] z-50 pointer-events-none mix-blend-screen rounded-full" style={{ left: rawMouse.x - (window.innerWidth < 1024 ? 150 : 250), top: rawMouse.y - (window.innerWidth < 1024 ? 150 : 250), background: 'radial-gradient(circle, rgba(255,255,255,0.4) 0%, rgba(255,255,255,0) 70%)' }} /> )}</AnimatePresence>
                    <div className="fixed inset-0 z-21 pointer-events-none flex items-center justify-center"><StaticTextGroup color="#ffffff" /></div>
                    <motion.div animate={{ opacity: isLightOn ? 1 : 0 }} transition={{ duration: 0.2 }} className="fixed inset-0 z-22 pointer-events-none flex items-center justify-center" style={{ maskImage: `radial-gradient(circle ${window.innerWidth < 1024 ? 150 : 250}px at ${rawMouse.x}px ${rawMouse.y}px, black 100%, transparent 0%)`, WebkitMaskImage: `radial-gradient(circle ${window.innerWidth < 1024 ? 150 : 250}px at ${rawMouse.x}px ${rawMouse.y}px, black 100%, transparent 0%)` }}><StaticTextGroup isBloody={true} bloodProps={bloodProps} /></motion.div>
                </>
            )}
            {status !== "IDLE" && (<div className="fixed inset-0 z-30 flex items-center justify-center"><StuntDoubleGroup status={status} isFallen={["FALLING", "CURTAIN_IN", "CONTENT", "CURTAIN_OUT"].includes(status)} /></div>)}
            
                {/* 👇 4. เปลี่ยนเป็น fixed bottom-[10%] ตอกหมุดติดหน้าจอล่างสุด */}
                <motion.div animate={status === "IDLE" ? { opacity: 1 } : { opacity: 0, pointerEvents: "none" }} className="z-[99] fixed bottom-[10%] w-full flex flex-col items-center gap-6 lg:gap-10">
                <div className="flex items-center gap-3 lg:gap-8 text-white tracking-[4px] lg:tracking-[8px] uppercase font-bold opacity-90 text-[1rem] lg:text-[1.5rem] pointer-events-none">
                    <p>GAME DEV</p>
                    <p className="text-red-600 text-[1.2rem] lg:text-[1.5rem]">•</p>
                    <p>WEB DEVELOPER</p>
                </div>
                <motion.button onClick={() => onStart(isLightOn, setIsLightOn)} whileHover={{ scale: 1.05, backgroundColor: '#ffffff', color: 'black' }} className="px-10 lg:px-16 py-4 lg:py-5 bg-transparent text-white border-[3px] lg:border-[4px] border-white font-bold cursor-pointer tracking-[4px] lg:tracking-[8px] text-[1.2rem] lg:text-[1.5rem] pointer-events-auto transition-all hover:shadow-[0_0_20px_rgba(255,255,255,0.4)]">TURN ON</motion.button>
                </motion.div>
            </motion.div>
    );
};

// ==========================================
// 📜 MAIN CONTENT (Seamless Version)
// ==========================================
const MainContent = () => {
    return (
        // ✅ พื้นหลังใสทั้งหมด เพื่อให้ BackgroundController ทำงาน
        <div className="relative z-10 overflow-x-hidden"> 
            
            {/* 1. PROFILE SECTION: ลบ border ออก */}
            <section id="profile" className="min-h-screen relative flex items-center py-20 lg:py-0">
                {/* เงาพื้นหลังแบบจางๆ */}
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_#2a0000_0%,_transparent_100%)] opacity-30 z-0"></div>
                
                <div className="w-full h-full flex flex-col-reverse lg:flex-row items-center justify-between gap-12 lg:gap-24 mx-auto px-[8vw] box-border max-w-[1800px] relative z-10">
                    <div className="flex-1 text-center lg:text-left">
                        <FadeIn direction="up" delay={0.2}>
                            <BloodScannerText className="text-[1.2rem] lg:text-[1.8rem] font-bold tracking-[8px] mb-4 lg:mb-8 block text-red-500">CHARACTER PROFILE //</BloodScannerText>
                        </FadeIn>
                        <FadeIn direction="up" delay={0.4}>
                            <BloodScannerText className="text-[clamp(3.5rem,8vw,9rem)] font-black leading-[0.85] m-0 mb-6 lg:mb-10 block uppercase tracking-tight">CHATCHAI.D</BloodScannerText>
                        </FadeIn>
                        <FadeIn direction="up" delay={0.6}>
                            <div className="text-[1rem] lg:text-[1.5rem] opacity-90 leading-loose max-w-[800px] font-medium mx-auto lg:mx-0">
                                <BloodScannerText className="block mb-6">นักศึกษาปี 3 สาขาอินเตอร์แอคทีฟและเกม หลงใหลในการสร้างโลกเสมือนจริงด้วย <strong>Unity</strong> และพัฒนาเว็บแอปพลิเคชันที่ทันสมัยด้วย <strong>React</strong></BloodScannerText>
                                <BloodScannerText className="block mb-6">ชอบความท้าทายทางเทคนิค และบรรยากาศธีม Dark/Horror</BloodScannerText>
                                <BloodScannerText className="font-bold text-[1.2rem] lg:text-[1.8rem] mt-6 lg:mt-10 block text-red-400">[ กำลังมองหาที่ฝึกงาน Summer 2026 ]</BloodScannerText>
                            </div>
                        </FadeIn>
                    </div>
                    {/* ส่วนรูปหัวกะโหลก (แก้ใหม่: ห่อ 2 ชั้น เพื่อให้ทั้งซูมและลอยได้) */}
{/* ส่วนรูปหัวกะโหลก (ปรับความเร็วให้ช้าลง เนิบขึ้น) */}
{/* ส่วนรูปหัวกะโหลก (Optimized: ลื่นขึ้น ไม่กินสเปค) */}
<div className="flex-1 flex justify-center items-center w-full max-w-[400px] lg:max-w-[600px]">
    
    {/* 📦 ชั้นนอก: ZOOM OUT */}
    <motion.div
        // 1. ลดภาระ: เอา blur ออก และลด scale เหลือ 1.5 (แค่นี้ก็พุ่งแล้วครับ)
        initial={{ scale: 1.5, opacity: 0 }} 
        whileInView={{ scale: 1, opacity: 1 }} 
        
        // 2. Performance Hack: บอก Browser ให้ใช้การ์ดจอเรนเดอร์รอไว้เลย
        style={{ willChange: "transform, opacity" }}

        // 3. จังหวะ: ยังคงความช้า 2.5 วิ ตามที่ขอ
        transition={{ 
            duration: 2.5,      
            ease: "circOut"     
        }} 
        
        viewport={{ 
            once: false, 
            amount: 0.3, 
            margin: "0px 0px -100px 0px" 
        }}
        
        className="w-full h-auto relative z-10"
    >
        {/* 👻 ชั้นใน: FLOAT */}
        <motion.div 
            animate={{ y: [-15, 15, -15] }} 
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }} 
            className="w-full h-full"
            style={{ 
                // ลดเงาลงนิดนึงเพื่อความลื่น (Optional)
                filter: 'drop-shadow(0 10px 20px rgba(150, 0, 0, 0.4))' 
            }}
        >
            <BloodScannerImage 
                src={skullImage} 
                texture={localTexture} 
                className="w-full h-full" 
            />
        </motion.div>

    </motion.div>

</div>
                </div>
            </section>

            {/* ❌ เอา BloodDripDivider ออก */}

            {/* 2. SCP INVENTORY: ลบ border และ bg ออก */}
            <section id="inventory" className="min-h-screen flex items-center justify-center relative py-20 bg-transparent">
                {/* Grid จางๆ */}
                <div className="absolute inset-0 bg-[linear-gradient(rgba(0,255,0,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,255,0,0.03)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none"></div>
                <CurtainReveal>
                   <DrawingBorder>
    <InventorySection />
 </DrawingBorder>
                </CurtainReveal>
            </section>

            {/* ❌ เอา BloodDripDivider ออก */}

            {/* 3. VHS PROJECTS: bg-transparent */}
            <div id="projects" className="bg-transparent">
                <VHSProjectSection />
            </div>

            {/* ❌ เอา BloodDripDivider ออก */}

         {/*  4. FOOTER: CLEAN HYBRID (ไทยล้วนในส่วนข้อมูลสำคัญ)*/}

<section id="footer" className="min-h-[70vh] flex items-center justify-center relative py-20 bg-transparent">
    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_#2a0000_0%,_transparent_100%)] opacity-50 z-0"></div>
    
    <div className="relative z-10 flex flex-col items-center text-center px-4 w-full max-w-[1400px]">
        
        {/* 1. MAIN HEADING (เอาอันใหญ่ขึ้นก่อนตามสั่ง) */}
        <FadeIn direction="up" delay={0.2}>
            <BloodScannerText className="text-[3.5rem] lg:text-[7rem] font-black leading-none text-[#e5e5e5] mb-6 block tracking-tight uppercase">
                LET'S WORK TOGETHER
            </BloodScannerText>
        </FadeIn>

        {/* 2. SUB-INFO (ข้อมูลฝึกงานและที่พัก - บรรทัดเดียว) */}
        <FadeIn direction="up" delay={0.4}>
            <div className="text-gray-400 text-[0.85rem] lg:text-[1.1rem] font-medium tracking-wide mb-12 flex flex-wrap justify-center gap-x-4 lg:gap-x-8">
                <p>ต้องการฝึกงาน: <span className="text-white">1 มิถุนายน — 31 กรกฎาคม 2569</span></p>
                <span className="hidden lg:inline text-red-900">|</span>
                <p>ที่พักปัจจุบัน: <span className="text-white">บางเขน / อนุสาวรีย์ชัยฯ</span></p>
            </div>
        </FadeIn>

        {/* 3. RESUME BUTTON */}
        <FadeIn direction="up" delay={0.6}>
            <motion.a 
                href="/Resume_Chatchai_Danrungruang_GameDev.pdf" 
                download="Resume_Chatchai_Danrungruang_GameDev.pdf"
                whileHover={{ scale: 1.05, backgroundColor: "#ffffff", color: "#000000" }}
                whileTap={{ scale: 0.95 }}
                className="inline-block px-12 lg:px-20 py-5 bg-red-900/10 border-[2px] border-red-600 text-white font-bold text-[1.1rem] lg:text-[1.3rem] tracking-[0.2em] backdrop-blur-sm cursor-pointer transition-all"
            >
                DOWNLOAD RESUME
            </motion.a>
        </FadeIn>

        {/* 4. CONTACT LINKS (แนวนอนประหยัดที่) */}
        <FadeIn direction="up" delay={0.8}>
            <div className="flex flex-wrap justify-center gap-x-8 lg:gap-x-12 gap-y-6 mt-16 text-[0.8rem] lg:text-[0.9rem] font-mono font-bold tracking-[0.2em]">
                <a href="https://github.com/NANONC4" target="_blank" className="text-gray-500 hover:text-red-500 transition-all uppercase">GITHUB</a>
                <a href="https://linkedin.com/in/chatchai-d" target="_blank" className="text-gray-500 hover:text-red-500 transition-all uppercase">LINKEDIN</a>
                
                <a href="tel:0629907862" className="text-white hover:text-red-500 transition-all">
                    CALL: 062-990-7862
                </a>
                
                <button 
                    onClick={() => {
                        navigator.clipboard.writeText("Dia.Frampton771@gmail.com");
                        alert("Email Copied!");
                    }}
                    className="text-white hover:text-red-500 transition-all cursor-pointer uppercase"
                >
                    EMAIL: [COPY ADDRESS]
                </button>
            </div>
        </FadeIn>

        {/* 5. FOOTNOTE */}
        <FadeIn direction="up" delay={1.0}>
            <p className="mt-20 text-gray-800 text-[9px] font-mono tracking-[0.4em] opacity-40 uppercase">
                // DATA_CONNECTION_ESTABLISHED //
            </p>
        </FadeIn>
    </div>
</section>
        </div>
    );
};

export default function App() {
  const [isIntroFinished, setIsIntroFinished] = useState(false); 
  const [status, setStatus] = useState("IDLE"); 

  const isResumeMode = new URLSearchParams(window.location.search).has("resume");
  if (isResumeMode) { return <Resume />; }

  const handleStart = async (currentLightState, setLightState) => {
    if (!currentLightState) { 
        setLightState(true); 
        await new Promise(r => setTimeout(r, 400)); 
    }
    setStatus("BLEEDING"); await new Promise(r => setTimeout(r, 1500)); 
    setStatus("FALLING"); await new Promise(r => setTimeout(r, 2500)); 
    setStatus("CURTAIN_IN"); await new Promise(r => setTimeout(r, 1200)); 
    setIsIntroFinished(true); 
    await new Promise(r => setTimeout(r, 100)); 
    setStatus("CURTAIN_OUT"); 
  };

  return (
    <div className="bg-[#000000] min-h-screen w-full overflow-x-hidden text-white font-sans relative">
      
      {/* Background Controller อยู่ล่างสุด */}
      <BackgroundController />
      
      {isIntroFinished && <Navbar />}

      <AnimatePresence>
        {!isIntroFinished && (<FlashlightScene status={status} onStart={handleStart}/>)}
      </AnimatePresence>

      {isIntroFinished && (<MainContent />)}
      
      <LiquidCurtain status={status} />
    </div>
  );
}