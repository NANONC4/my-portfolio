import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

// 🚪 CurtainReveal: เปิดม่านจากตรงกลาง (โค้ดที่นายส่งมา)
export const CurtainReveal = ({ children }) => {
    const ref = useRef(null);
    
    const { scrollYProgress } = useScroll({
        target: ref,
        // start end = เริ่มเมื่อหัว section แตะขอบล่างจอ
        // center center = จบเมื่อกลาง section อยู่กลางจอ
        offset: ["start end", "center center"] 
    });

    const clipPath = useTransform(
        scrollYProgress,
        [0, 1],
        // inset(บน ขวา ล่าง ซ้าย)
        // เริ่มต้น: ตัดซ้าย 50% ขวา 50% (คือไม่เห็นอะไรเลย) -> จบ: ตัด 0% (เห็นเต็ม)
        ["inset(0% 50% 0% 50%)", "inset(0% 0% 0% 0%)"]
    );

    return (
        <div ref={ref} className="w-full relative flex justify-center">
            <motion.div 
                style={{ clipPath }}
                className="w-full"
            >
                {children}
            </motion.div>
        </div>
    );
};