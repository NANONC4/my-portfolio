import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";

// 🚪 CURTAIN REVEAL (เปิดม่านประตู) - ใช้กับ Inventory
export const CurtainReveal = ({ children }) => {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        // วัดจาก "หัวโผล่ล่าง" (start end) ไปจนถึง "ตีนพ้นบน" (end start)
        offset: ["start end", "end start"] 
    });

    const smoothProgress = useSpring(scrollYProgress, { damping: 30, stiffness: 100 });

    const clipPath = useTransform(smoothProgress, 
        // 🎯 แก้จุดนี้ครับ: เลื่อนตัวเลขทั้งหมดให้ "ต่ำลง" (เกิดขึ้นเร็วขึ้น)
        // 0.0 - 0.15 : Dead Zone สั้นๆ (โผล่หัวมานิดนึงยังไม่เปิด)
        // 0.15 - 0.40 : ช่วงเปิด (Opening) -> จบที่ 0.40 คือเน้นช่วง "บน" ของกล่อง (ตรงกระเป๋าพอดี)
        // 0.40 - 0.80 : เปิดค้างยาวๆ
        [0, 0.15, 0.40, 0.80, 1], 
        [
            "inset(0% 50% 0% 50%)", // 🔒 ปิด
            "inset(0% 50% 0% 50%)", // 🔒 รอแป๊บนึง
            "inset(0% 0% 0% 0%)",   // 🔓 เปิดสุด!! (ที่ 40% ของความสูง คือตรงกระเป๋าเป๊ะ)
            "inset(0% 0% 0% 0%)",   // 🔓 ค้างไว้
            "inset(0% 50% 0% 50%)"  // 🔒 ปิดตอนออก
        ]
    );

    // Scale ก็ให้จบที่ 0.40 เหมือนกัน
    const scale = useTransform(smoothProgress, [0.15, 0.40], [0.8, 1]); 
    const opacity = useTransform(smoothProgress, [0.1, 0.3], [0, 1]);

    return (
        <div ref={ref} className="w-full relative py-10 min-h-[50vh] flex items-center justify-center"> 
            <motion.div 
                style={{ clipPath, scale, opacity }} 
                className="w-full relative z-10 mx-auto"
            >
                {children}
            </motion.div>
        </div>
    );
};

// 📺 TV TURN ON (เปิดทีวี) - ใช้กับ VHS
export const TvTurnOn = ({ children }) => {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start end", "end start"]
    });

    const smoothProgress = useSpring(scrollYProgress, { damping: 30, stiffness: 100 });

    // ตัด Filter ออก เพื่อความลื่น เหลือแค่ Scale
    const scaleY = useTransform(smoothProgress, [0.1, 0.4, 0.6, 0.9], [0.01, 1, 1, 0.01]);
    const scaleX = useTransform(smoothProgress, [0.1, 0.3, 0.7, 0.9], [0.5, 1, 1, 0.5]);
    const opacity = useTransform(smoothProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);

    return (
        <div ref={ref} className="w-full relative py-10">
            <motion.div 
                style={{ scaleY, scaleX, opacity }}
                className="w-full relative z-10 origin-center mx-auto"
            >
                {children}
            </motion.div>
        </div>
    );
};