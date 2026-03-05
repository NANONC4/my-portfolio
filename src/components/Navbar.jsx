// src/components/Navbar.jsx
import { useState, useEffect } from "react"; // ✅ ตรวจสอบตรงนี้ด้วยนะครับว่าสะกดถูก
import { motion } from "framer-motion";
import { User, Briefcase, Archive, Mail } from "lucide-react"; 

export const Navbar = () => {
    const [activeSection, setActiveSection] = useState("profile");

    const scrollToSection = (id) => {
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    const navItems = [
        { name: "PROFILE", id: "profile", icon: <User size={18} strokeWidth={2.5} /> },
        { name: "INVENTORY", id: "inventory", icon: <Archive size={18} strokeWidth={2.5} /> },
        { name: "EVIDENCE", id: "projects", icon: <Briefcase size={18} strokeWidth={2.5} /> },
        { name: "CONTACT", id: "footer", icon: <Mail size={18} strokeWidth={2.5} /> },
    ];

    // ✅ แก้ไขตัวสะกด useEffect และเพิ่ม Logic ตรวจจับท้ายเว็บ
    useEffect(() => {
        const observerOptions = {
            root: null,
            rootMargin: '-20% 0px -20% 0px',
            threshold: [0.1, 0.5]
        };

        const observerCallback = (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    setActiveSection(entry.target.id);
                }
            });
        };

        const observer = new IntersectionObserver(observerCallback, observerOptions);
        
        navItems.forEach((item) => {
            const element = document.getElementById(item.id);
            if (element) observer.observe(element);
        });

        const handleScroll = () => {
            // เช็คว่าถ้าเลื่อนจนสุดขอบล่างของหน้าจอ ให้บังคับไฮไลท์ที่ footer (Contact)
            const isAtBottom = (window.innerHeight + window.scrollY) >= document.body.offsetHeight - 50;
            if (isAtBottom) {
                setActiveSection("footer");
            }
        };

        window.addEventListener("scroll", handleScroll);
        return () => {
            observer.disconnect();
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);

    return (
        <div className="fixed top-0 left-0 h-screen w-12 lg:w-16 z-50 flex flex-col justify-center items-center pointer-events-none mix-blend-difference pl-2">
            <div className="pointer-events-auto flex flex-col gap-4 items-center">
                {navItems.map((item) => {
                    const isActive = activeSection === item.id;
                    return (
                        <div key={item.name} className="relative flex items-center group">
                            <motion.button
                                onClick={() => scrollToSection(item.id)}
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.9 }}
                                className={`
                                    w-10 h-10 lg:w-12 lg:h-12 flex items-center justify-center rounded-xl transition-all duration-500 relative
                                    ${isActive 
                                        ? 'bg-red-600 text-white shadow-[0_0_15px_rgba(220,38,38,0.4)]' 
                                        : 'bg-white/5 border border-white/10 text-gray-500 hover:text-white'
                                    }
                                `}
                            >
                                {item.icon}
                                {isActive && (
                                    <motion.div 
                                        layoutId="activeGlow"
                                        className="absolute -inset-[1px] rounded-xl border border-red-400 z-[-1]"
                                        transition={{ type: "spring", stiffness: 300, damping: 30 }}
                                    />
                                )}
                            </motion.button>
                            <div className="absolute left-14 px-3 py-1.5 bg-[#0a0a0a] border border-white/20 rounded-lg opacity-0 -translate-x-2 pointer-events-none group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300">
                                <span className={`text-[9px] lg:text-[10px] font-bold tracking-[0.2em] uppercase whitespace-nowrap ${isActive ? 'text-red-500' : 'text-white'}`}>
                                    {item.name}
                                </span>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};