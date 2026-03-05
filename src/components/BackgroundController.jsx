import { useScroll, useTransform, motion } from "framer-motion";
import { useState, useEffect, useMemo } from "react";

export const BackgroundController = () => {
  const { scrollYProgress } = useScroll();

  // =========================================================
  // ⚙️ CONFIG
  // =========================================================
  const frameCount = 184; 
  const folderName = "face_sequence";
  const fileNamePrefix = "ezgif-frame-";
  const fileExtension = ".jpg"; 

  // =========================================================
  // 🖼️ PRELOAD LOGIC
  // =========================================================
  const images = useMemo(() => {
    const loadedImages = [];
    for (let i = 1; i <= frameCount; i++) {
        const frameNumber = i.toString().padStart(3, '0'); 
        const fileName = `${fileNamePrefix}${frameNumber}${fileExtension}`;
        loadedImages.push(new URL(`../assets/${folderName}/${fileName}`, import.meta.url).href);
    }
    return loadedImages;
  }, []);

  const [currentFrame, setCurrentFrame] = useState(0);

  // =========================================================
  // 🖱️ SCROLL LOGIC (เริ่มเล่นตอน 15%)
  // =========================================================
  
  // 🎯 แก้จุดที่ 1: เปลี่ยนจาก [0, 1] เป็น [0.15, 1]
  // แปลว่า: 0% - 15% (หน้า About Me) ให้รูปนิ่งๆ ไว้ก่อน
  // พอเกิน 15% (เริ่มเข้ากระเป๋า) ค่อยเริ่มรันเฟรม 0 ถึง 183
  const frameIndex = useTransform(scrollYProgress, [0.15, 1], [0, frameCount - 1]);

  useEffect(() => {
    const unsubscribe = frameIndex.on("change", (latest) => {
      const frame = Math.max(0, Math.min(Math.round(latest), frameCount - 1));
      setCurrentFrame(frame);
    });
    return () => unsubscribe();
  }, [frameIndex]);

  // 🎯 แก้จุดที่ 2: สั่งให้รูป "ล่องหน" ตอนอยู่ข้างบน
  // 0% - 5% = มืดสนิท (0)
  // 5% - 20% = ค่อยๆ ชัดขึ้นจนเต็ม (1)
  const imageOpacity = useTransform(scrollYProgress, [0, 0.05, 0.2], [0, 0, 1]);

  // Overlay เงาดำ
  const overlayOpacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.4, 0.2, 0.5]);

  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-black">
      
      {/* 🖼️ LAYER 1: Image Sequence */}
      <motion.div 
        style={{ opacity: imageOpacity }} // ✅ ใส่ Opacity Controller ตรงนี้
        className="absolute inset-0 flex items-center justify-center"
      >
        <img 
            src={images[currentFrame]} 
            alt="Background Sequence" 
            className="w-full h-full object-cover"
        />
      </motion.div>

      {/* 🌑 LAYER 2: Overlay เงาดำ */}
      <motion.div style={{ opacity: overlayOpacity }} className="absolute inset-0 bg-black mix-blend-multiply"></motion.div>
      
      {/* 🔦 LAYER 4: Vignette ขอบมืด */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_20%,#000000_130%)] opacity-80"></div>

    </div>
  );
};