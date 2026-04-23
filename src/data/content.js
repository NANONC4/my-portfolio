// src/data/content.js
import { Icons } from "../assets/icons"; // (สมมติว่าคุณมีไฟล์ icons แล้ว)

export const skills = [
    { 
        name: "Unity", 
        icon: Icons.Unity, 
        desc: "ใช้เป็น Engine หลักในการทำเกม เข้าใจการจัด Scene, ระบบ Physics  พื้นฐานในเกม 3D" 
    },
    { 
        name: "C#", 
        icon: Icons.CSharp, 
        desc: "ภาษาหลักที่ใช้เขียนคุม Logic เกม เข้าใจหลักการ OOP และ Design Pattern ที่ใช้บ่อยๆ อย่าง Singleton" 
    },
    { 
        name: "Next.js", 
        icon: Icons.NextJS, 
        desc: "เครื่องมือหลักที่ใช้ทำเว็บ Full-stack ตอนนี้ คุ้นเคยกับการใช้ App Router และการเขียน API Routes หลังบ้าน" 
    },
    { 
        name: "TypeScript", 
        icon: Icons.TypeScript, 
        desc: "เอามาใช้คุม Type คู่กับ Next.js ช่วยให้โค้ดเป็นระเบียบขึ้นและลดบั๊กจุกจิกตอนส่งข้อมูลคุยกับ Database" 
    },
    { 
        name: "Tailwind CSS", 
        icon: Icons.Tailwind, 
        desc: "ใช้สำหรับจัด Layout และแต่ง UI เป็นหลัก ทำเว็บให้รองรับจอมือถือและคอมพิวเตอร์ (Responsive) ได้อย่างดี" 
    },
    { 
        name: "Prisma & SQL", 
        icon: Icons.Prisma, 
        desc: "ใช้จัดการฐานข้อมูลคู่กับ Supabase ช่วยให้ออกแบบ Schema และดึงข้อมูลมาใช้ได้ง่ายและปลอดภัยขึ้น" 
    },
    { 
        name: "React", 
        icon: Icons.React, 
        desc: "พื้นฐานสำคัญก่อนมาใช้ Next.js เข้าใจการแบ่ง Component และจัดการ State ด้วย Hooks พื้นฐาน" 
    },
    { 
        name: "Firebase", 
        icon: Icons.Firebase, 
        desc: "เคยใช้ทำระบบหลังบ้านในโปรเจกต์ก่อนๆ เช่น ระบบ Login, เก็บข้อมูล Firestore และเขียน Cloud Functions" 
    },
    { 
        name: "HTML5", 
        icon: Icons.HTML, 
        desc: "เข้าใจการวางโครงสร้างหน้าเว็บ (Layout) และการใช้แท็กต่างๆ " 
    },
    { 
        name: "CSS3", 
        icon: Icons.CSS, 
        desc: "เข้าใจหลักการจัดหน้าเว็บด้วย Flexbox และ Grid สามารถ Custom สไตล์พื้นฐานได้" 
    },
    { 
        name: "JavaScript", 
        icon: Icons.JS, 
        desc: "ใช้เขียน Logic ฝั่งหน้าบ้าน (ES6) เข้าใจเรื่อง Async/Await และการดึงข้อมูลจาก API" 
    },
    { 
        name: "Git", 
        icon: Icons.Git, 
        desc: "ใช้เก็บ Source Code และทำงานร่วมกับเพื่อนในทีมได้ เข้าใจการแตก Branch และแก้ Merge Conflict เบื้องต้น" 
    },
    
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
            "/images/lemony-html-1.png", // ❗ อย่าลืมเอารูปใส่ใน public/images นะครับ
            "/images/lemony-html-2.png",
            "/images/lemony-html-3.png"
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
        desc: `โปรเจกต์ Mini-Thesis รูปแบบงานกลุ่มที่ท้าทายการพัฒนาเกมสยองขวัญมุมมองบุคคลที่ 1 (First-person) บน Unity Engine โดยผมรับหน้าที่เป็นหลักในการพัฒนาระบบ Core Game Logic ทั้งหมด รวมถึงการเขียน Script ระบบ Manager ต่างๆ เพื่อควบคุม Event ภายในเกม, ระบบกฎ (Rule System) ที่เปลี่ยนตามสถานการณ์ และการจัดการทรัพยากรเบื้องหลัง เพื่อให้ประสบการณ์การเล่นลื่นไหลและตรงตามเงื่อนไข "Rule-based Survival" ที่ทีมออกแบบไว้ครับ`,
        stack: ["Unity", "C#", "System Design", "Version Control (Git)"],
        labelColor: "#c75c00", // Rusted orange
        video: "/videos/rules-gameplay.mp4.mp4",
        gallery: [
            "/images/7.jpg",
            "/images/8.jpg",
            "/images/9.jpg",
            "/images/10.jpg",
            "/images/11.jpg",
            "/images/12.jpg",
            "/images/13.jpg",
            "/images/14.jpg",
            "/images/15.jpg",
            "/images/16.jpg",
        ],
        status: "completed",
        links: {demo: "https://drive.google.com/file/d/1zyA-MeBdRYvWHQ0EiAAQQyGj3gAzOp6n/view?usp=sharing",document: "https://canva.link/ajib9dtbqhgsl05"}
    },
    {
       id: "tape-03",
        title: "LEMONY SHOP PRO",
        desc: `โปรเจกต์ยกระดับ Lemony Shop สู่ Full-stack Application เต็มรูปแบบ โดย Rewrite โครงสร้างใหม่ทั้งหมดด้วย Next.js และ TypeScript เพื่อประสิทธิภาพและความปลอดภัยที่ดีขึ้น ระบบหลังบ้าน (Admin Dashboard) จัดการฐานข้อมูลผ่าน Prisma ORM เชื่อมต่อกับ Supabase รองรับการจัดการสินค้า โปรโมชัน และคูปองส่วนลด ใช้งาน NextAuth สำหรับระบบสมาชิก เชื่อมต่อ EasySlip API เพื่อตรวจสอบสลิปโอนเงินอัตโนมัติอย่างแม่นยำ พร้อมจัดการไฟล์รูปภาพด้วย UploadThing และระบบแจ้งเตือนสถานะต่างๆ ผ่าน LINE Notify`,
        stack: ["Next.js", "TypeScript", "Tailwind CSS", "Prisma", "NextAuth", "EasySlip API", "UploadThing", "LINE Notify"],
        labelColor: "#1e1b4b", // Dark Indigo (ให้ดูเป็นสาย Tech/Pro ขึ้น)
        gallery: [
            "/images/lemony-pro-1.png", // ❗ อย่าลืมแคปรูปเว็บใหม่มาใส่นะครับ
            "/images/lemony-pro-2.png",
            "/images/lemony-pro-3.png",
            "/images/lemony-pro-4.png"
        ],
        status: "completed", 
        links: {
            demo: "https://www.lemonyshop.com/", // ลิงก์จริง
            github: "https://github.com/NANONC4/lemony-shop-pro"
        }
    },
];