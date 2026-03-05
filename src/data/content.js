// src/data/content.js
import { Icons } from "../assets/icons"; // (สมมติว่าคุณมีไฟล์ icons แล้ว)

export const skills = [
    { name: "Unity", icon: Icons.Unity, desc: "Game Engine หลักสำหรับพัฒนาเกม 3D/2D เชี่ยวชาญการจัดการ Scene, Physics และ Animation System" },
    { name: "C#", icon: Icons.CSharp, desc: "เขียน Script ควบคุม Logic เกม เข้าใจ OOP, Singleton และ Design Patterns สำหรับการพัฒนาเกม" },
    { name: "React", icon: Icons.React, desc: "กำลังศึกษาเพื่อสร้าง Web UI ที่ทันสมัย ใช้ Hooks และ Context API ในการจัดการ State" },
    { name: "Firebase", icon: Icons.Firebase, desc: "เชี่ยวชาญการเชื่อมต่อ Backend ทั้ง Authentication, Firestore และ Cloud Functions" },
    { name: "HTML5", icon: Icons.HTML, desc: "แม่นยำเรื่อง Layout โครงสร้างเว็บ และ Semantic HTML สำหรับ SEO" },
    { name: "CSS3", icon: Icons.CSS, desc: "ตกแต่งเว็บไซต์ด้วย CSS3, Flexbox, Grid และทำ Responsive Design ได้คล่องแคล่ว" },
    { name: "JavaScript", icon: Icons.JS, desc: "เขียน Logic เว็บไซต์ด้วย Vanilla JS (ES6+) เชื่อมต่อ DOM และจัดการข้อมูลแบบ Asynchronous" },
    { name: "Git", icon: Icons.Git, desc: "ใช้ Version Control ในการทำงานร่วมกัน จัดการ Branch และ Merge Conflict ได้" },
    
];

export const vhsProjects = [
    {
        id: "tape-01",
        title: "LEMONY SHOP",
       desc: `โปรเจกต์ Web Application เติมเกมที่เน้นความลื่นไหลและระบบหลังบ้านที่ไว้ใจได้ 100% โดยตัว UI/UX ดีไซน์ด้วย HTML5/CSS3 แบบ Responsive รองรับการใช้งานผ่านมือถือได้สมบูรณ์แบบ ขับเคลื่อนระบบด้วย Firebase Firestore และ Auth ของ Google เพื่อจัดการข้อมูลคำสั่งซื้อแบบ Real-time พร้อมยกระดับความปลอดภัยด้วยการใช้ Node.js บน Cloud Functions เชื่อมต่อ EasySlip API ตรวจสอบสลิปโอนเงินอัตโนมัติเพื่อดักจับสลิปปลอมหรือยอดเงินไม่ตรงได้ทันที นอกจากนี้ยังมีระบบ Automation แจ้งเตือนแอดมินผ่าน LINE Notify และระบบ Reward System สำหรับสะสมแต้มแลกของรางวัลให้ลูกค้าโดยอัตโนมัติครับ`,
        // ✅ แก้ Stack ให้ตรงกับโค้ดจริง
        stack: ["HTML5", "CSS3", "JavaScript (ES6)", "Firebase", "Cloud Functions"], 
        labelColor: "#8a0303", // Dark red theme
        gallery: [
            "/images/lemony-1.jpg", // ❗ อย่าลืมเอารูปใส่ใน public/images นะครับ
            "/images/lemony-2.jpg"
        ],
        // ✅ สถานะ: เสร็จแล้ว (มีปุ่มกด)
        status: "completed",
        links: {
            demo: "https://lemony-shop-data.web.app/", // ลิงก์จริง
            github: "https://github.com/NANONC4/lemony-shop.com" // ลิงก์ GitHub
        }
    },
    {
        id: "tape-02",
        title: "RULES OF HORROR",
        desc: `โปรเจกต์ Mini-Thesis รูปแบบกลุ่มที่ท้าทายการพัฒนาเกมสยองขวัญมุมมองบุคคลที่ 1 (First-person) บน Unity Engine โดยเน้นการสร้างประสบการณ์เอาชีวิตรอดผ่านระบบ "Rule-based Survival" ที่ผู้เล่นต้องคอยสังเกตและปฏิบัติตามกฎที่เปลี่ยนแปลงไปตามสถานการณ์ ภายในทีมมีการจัดการระบบ Game Logic ที่ซับซ้อน นอกจากการออกแบบระบบการเล่นแล้ว ยังเน้นการจัดการทรัพยากรในโปรเจกต์และการทำงานร่วมกันเป็นทีม`,
        stack: ["Unity", "C#",  "Version Control (Git)"],
        
        labelColor: "#c75c00", // Rusted orange
        gallery: [
            "/images/horror-1.jpg" // ❗ ใส่รูปเกม
        ],
        // ✅ สถานะ: กำลังทำ (WIP)
        status: "wip",
        links: {}
    },
    {
        id: "tape-03",
        title: "VALENTINE WEB",
        desc: "โปรเจกต์ในอนาคต: เว็บไซต์ Interactive ของขวัญวันวาเลนไทน์ ที่จะลองวิชา React และ Framer Motion ที่กำลังเรียนอยู่",
        stack: ["React", "Framer Motion", "CSS Animation"],
        labelColor: "#4a2c4a", // Dark purple
        gallery: [
            "/images/valentine-concept.jpg" // ❗ ใส่รูป Concept
        ],
        // ✅ สถานะ: แผนงาน (Planned)
        status: "planned",
        links: {}
    },
];