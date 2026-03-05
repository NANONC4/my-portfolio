// src/components/Navbar.jsx
import { useState, useEffect } from "react";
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
        // 👇 1. เอา mix-blend-difference ออก เปลี่ยนเป็น backdrop-blur-md (เบลอหลัง) และใส่ bg-black/60 เพื่อกันข้อความกวนใจ 
        <div className="fixed top-0 left-0 w-full h-[70px] lg:w-20 lg:h-screen z-[999] flex flex-row lg:flex-col justify-center items-center pointer-events-none bg-black/60 lg:bg-transparent backdrop-blur-md lg:backdrop-blur-none border-b border-white/10 lg:border-none shadow-xl lg:shadow-none">
            
            {/* 👇 สำหรับจอคอม: ใส่แถบเบลอเฉพาะด้านซ้าย */}
            <div className="hidden lg:block absolute inset-0 bg-gradient-to-r from-black/80 to-transparent backdrop-blur-sm pointer-events-none w-32"></div>

            <div className="pointer-events-auto flex flex-row lg:flex-col gap-5 lg:gap-8 items-center relative z-10">
                {navItems.map((item) => {
                    const isActive = activeSection === item.id;
                    return (
                        <div key={item.name} className="relative flex items-center justify-center group">
                            <motion.button
                                onClick={() => scrollToSection(item.id)}
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.9 }}
                                className={`
                                    w-11 h-11 lg:w-12 lg:h-12 flex items-center justify-center rounded-xl transition-all duration-300 relative
                                    ${isActive 
                                        ? 'bg-red-600 text-white shadow-[0_0_15px_rgba(220,38,38,0.6)]' 
                                        : 'bg-white/10 border border-white/20 text-gray-400 hover:text-white hover:bg-white/20'
                                    }
                                `}
                            >
                                {item.icon}
                                {isActive && (
                                    <motion.div 
                                        layoutId="activeGlow"
                                        className="absolute -inset-[2px] rounded-xl border-2 border-red-500/50 z-[-1]"
                                        transition={{ type: "spring", stiffness: 300, damping: 30 }}
                                    />
                                )}
                            </motion.button>
                            
                            <div className="absolute -bottom-10 lg:bottom-auto lg:left-16 px-3 py-1.5 bg-[#111] border border-white/20 rounded-md shadow-lg opacity-0 pointer-events-none group-hover:opacity-100 translate-y-2 lg:translate-y-0 lg:-translate-x-2 group-hover:translate-y-0 lg:group-hover:translate-x-1 transition-all duration-300">
                                <span className={`text-[10px] font-bold tracking-[0.2em] uppercase whitespace-nowrap ${isActive ? 'text-red-500' : 'text-white'}`}>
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