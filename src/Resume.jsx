import React from 'react';
import { motion } from 'framer-motion';

// 📷 รูปโปรไฟล์
import profilePic from './profile2.jpg'; 
import { Phone, Mail, MapPin, Github } from 'lucide-react';
// ====================================================================
// RESUME DATA
// ====================================================================
const resumeData = {
  name: "CHATCHAI DANRUNGRUANG",
  role: "INTERACTIVE GAME & WEB DEVELOPER",
  
  contact: {
    phone: "(+66) 62-990-7862",
    email: "DiaFrampton771@gmail.com",
    location: "Bang Khen, Anusawari, Bangkok",
    github: "github.com/NANONC4",
    linkedin: "linkedin.com/in/chatchai-d"
  },

  summary: "I am a third-year student studying Interactive and Game Design. I have a strong interest in Unity and C#, especially for making horror games. I am also learning Web Development with React and Node.js to improve my technical skills. I am looking for a Game Developer internship to practice my programming and work in a professional studio.",

  education: [
    {
      degree: "Bachelor of Fine and Applied Arts",
      major: "Major in Interactive and Game Design",
      school: "Sripatum University (SPU)",
      year: "2023 - Present",
    }
  ],

  skills: {
    game: ["Unity (Intermediate)", "C# (Intermediate)"],
    // ✅ ลบช่องว่างส่วนเกินออกให้แล้วครับ
    web: [
      "React.js (Fundamental)", 
      "Tailwind CSS (Fundamental)", 
      "HTML5 / CSS3 (Fundamental)", 
      "JavaScript ES6+ (Fundamental)", 
      "Node.js (Fundamental)", 
      "Firebase (Fundamental)"
    ],
    tools: ["Git / GitHub", "EasySlip API", "Line Notify API"]
  },

  languages: ["Thai (Native)", "English (CEFR A2 - Elementary)"],

  projects: [
    {
      name: "Lemony Shop (Game Top-up Store)",
      role: "Full Stack Developer",
      stack: "HTML5, CSS3, JavaScript ES6+, Node.js (Firebase Functions)", 
      desc: "Developed a secure game top-up web app using a lightweight HTML/CSS/JS frontend. Built a Node.js serverless backend on Cloud Functions to handle order requests. Integrated 'EasySlip API' for slip verification and 'Line Notify' for admin alerts. Designed a custom dashboard for manual order processing and product management."
    },
    {
      name: "Personal Interactive Portfolio",
      role: "Frontend Developer",
      stack: "React.js, Tailwind CSS, Framer Motion", 
      desc: "My first web development project, built with a unique 'Dark/Horror' theme to showcase my creative identity. I used React and Tailwind CSS to develop an immersive interface that blends game design logic with web technology. By using Framer Motion, I created smooth animations and interactive elements that simulate a game-like environment. This project demonstrates my ability to build non-traditional web experiences with a focus on creative UI/UX."
    },
    {
      name: "Rules of Horror (Survival Game) Game Developer (Mini-thesis Group Project)",
      role: "Game Developer",
      stack: "Unity, C#",
      desc: "Creating a first-person survival horror game inspired by creepypasta themes. Implementing advanced AI enemy behaviors, atmospheric lighting systems, and immersive player interaction mechanics. Developed as a collaborative University Mini-thesis project, focusing on team-based production and integrated system design."
    }
  ]
};

// ====================================================================
// RESUME COMPONENT
// ====================================================================
export default function Resume() {
  const handlePrint = () => window.print();

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center py-10 print:bg-white print:p-0">
      
      {/* 🖨️ Print Button */}
      <motion.button 
        onClick={handlePrint}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="mb-8 px-6 py-3 bg-blue-900 text-white font-bold rounded shadow-lg flex items-center gap-2 print:hidden hover:bg-blue-800 transition-colors"
      >
        <span>🖨️ PRINT PDF</span>
      </motion.button>

      {/* 📄 A4 Paper Container */}
      <div 
        className="w-[210mm] h-[297mm] bg-white shadow-2xl print:shadow-none print:w-full print:h-full print:absolute print:top-0 print:left-0 overflow-hidden flex flex-col"
        style={{ fontFamily: "'Sarabun', sans-serif" }}
      >
        
        {/* === HEADER (รูปซ้าย ข้อความขวา) === */}
        <header className="bg-[#1e3a8a] text-white h-[18%] flex items-center px-[15mm] justify-between print:bg-[#1e3a8a] print:text-white">
          
          {/* 📷 รูปโปรไฟล์ (ย้ายมาซ้าย) */}
          <div className="h-[45mm] w-[35mm] bg-gray-300 border-4 border-white shadow-lg overflow-hidden flex-shrink-0 relative top1 rounded-md">
            <img src={profilePic} alt="Profile" className="w-full h-full object-cover" />
          </div>

          {/* Text Info (ย้ายมาขวา + เปลี่ยน pr-8 เป็น pl-8) */}
          <div className="flex flex-col justify-center h-full flex-1 pl-8">
            <h1 className="text-4xl font-bold tracking-wide uppercase mb-2">{resumeData.name}</h1>
            <p className="text-blue-200 text-lg font-medium tracking-widest mb-4">{resumeData.role}</p>
            
            <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-sm text-blue-100">
   <div className="flex items-center gap-2"> <Phone size={14} className="opacity-70" /> {resumeData.contact.phone}</div>
   <div className="flex items-center gap-2"> <Mail size={14} className="opacity-70" /> {resumeData.contact.email}</div>
   <div className="flex items-center gap-2"> <MapPin size={14} className="opacity-70" /> {resumeData.contact.location}</div>
   <div className="flex items-center gap-2"> <Github size={14} className="opacity-70" /> {resumeData.contact.github}</div>
</div>
          </div>

        </header>

        {/* === BODY CONTENT === */}
        <div className="flex flex-1 h-[82%]">
          <aside className="w-[32%] bg-slate-50 h-full p-[8mm] pt-[10mm] border-r border-slate-200 flex flex-col gap-8 print:bg-slate-50">
            <section>
              <h3 className="text-blue-900 font-bold text-lg uppercase border-b-2 border-blue-900 pb-2 mb-4">Education</h3>
              {resumeData.education.map((edu, i) => (
                <div key={i} className="text-sm text-slate-700">
                  <div className="font-bold text-base text-slate-900">{edu.school}</div>
                  <div className="italic mb-1">{edu.degree}</div>
                  <div className="text-slate-600 mb-1">{edu.major}</div>
                  <div className="font-semibold text-blue-800">{edu.year}</div>
                </div>
              ))}
            </section>

            {/* 🔥 Skills Section: ใส่ whitespace-nowrap เพื่อไม่ให้ตัดคำกลางคัน */}
            <section className="flex-1">
              <h3 className="text-blue-900 font-bold text-lg uppercase border-b-2 border-blue-900 pb-2 mb-4">Skills</h3>
              
              <div className="mb-5">
                <div className="font-bold text-slate-900 text-sm mb-2 bg-blue-100 inline-block px-2 py-0.5 rounded">GAME DEV</div>
                <ul className="list-disc list-inside text-sm text-slate-700 space-y-1">
                  {resumeData.skills.game.map(s => (
                    // ✅ บังคับให้อยู่บรรทัดเดียว
                    <li key={s} className="whitespace-nowrap">{s}</li>
                  ))}
                </ul>
              </div>

              <div className="mb-5">
                <div className="font-bold text-slate-900 text-sm mb-2 bg-blue-100 inline-block px-2 py-0.5 rounded">WEB DEV</div>
                <ul className="list-disc list-inside text-sm text-slate-700 space-y-1">
                  {resumeData.skills.web.map(s => (
                    // ✅ บังคับให้อยู่บรรทัดเดียว แก้ปัญหา Tailwind CSS (Fundamental) ขาดท่อน
                    <li key={s} className="whitespace-nowrap">{s}</li>
                  ))}
                </ul>
              </div>

              <div>
                <div className="font-bold text-slate-900 text-sm mb-2 bg-blue-100 inline-block px-2 py-0.5 rounded">TOOLS</div>
                <ul className="list-disc list-inside text-sm text-slate-700 space-y-1">
                  {resumeData.skills.tools.map(s => (
                     // ✅ บังคับให้อยู่บรรทัดเดียว
                    <li key={s} className="whitespace-nowrap">{s}</li>
                  ))}
                </ul>
              </div>
            </section>

            <section>
                <h3 className="text-blue-900 font-bold text-lg uppercase border-b-2 border-blue-900 pb-2 mb-4">Languages</h3>
                <ul className="list-disc list-inside text-sm text-slate-700 space-y-1">
                  {resumeData.languages.map((l, i) => (
                    <li key={i}>{l}</li>
                  ))}
                </ul>
            </section>
          </aside>

          <main className="flex-1 p-[8mm] pt-[10mm] flex flex-col">
            <section className="mb-8">
              <h3 className="text-2xl font-bold text-blue-900 uppercase mb-3 border-b border-gray-300 pb-2">Profile Summary</h3>
              <p className="text-sm text-slate-700 leading-relaxed text-justify">
                {resumeData.summary}
              </p>
            </section>
            <section className="flex-1 flex flex-col gap-6">
              <h3 className="text-2xl font-bold text-blue-900 uppercase border-b border-gray-300 pb-2">Personal Projects</h3>
              {resumeData.projects.map((proj, i) => (
                <div key={i} className="flex-1">
                  <div className="flex justify-between items-baseline mb-1">
                    <h4 className="text-lg font-bold text-slate-900">{proj.name}</h4>
                    <span className="text-xs font-bold text-white bg-blue-600 px-2 py-1 rounded">{proj.role}</span>
                  </div>
                  <div className="text-xs text-slate-500 font-mono mb-2">
                    Stack: {proj.stack}
                  </div>
                  <p className="text-sm text-slate-700 leading-relaxed text-justify">
                    {proj.desc}
                  </p>
                </div>
              ))}
            </section>
          </main>
        </div>
      </div>
      <style>{`@media print { @page { size: A4; margin: 0; } body { -webkit-print-color-adjust: exact; print-color-adjust: exact; } }`}</style>
    </div>
  );
}