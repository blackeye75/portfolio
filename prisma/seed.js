import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  await prisma.siteSettings.upsert({
    where: { id: "settings" },
    update: {},
    create: {
      id: "settings",
      name: "Priyanshu Raj",
      role: "Full-Stack Web Developer",
      tagline: "Software Developer",
      heroSubtitle:
        "I'm a freelance full-stack developer based in Bengaluru, building fast, polished web products with the MERN stack. I care about clean UI, smooth interactions, and shipping things that actually help businesses grow.",
      location: "Bengaluru, India",
      email: "",
      linkedinUrl: "http://www.linkedin.com/in/priyanshu-raj-096566206",
      githubUrl: "https://github.com/blackeye75/",
      instagramUrl: "https://www.instagram.com/black.eye.__/",
      resumeUrl:
        "https://drive.google.com/file/d/1lL2M007wqPoScHXpfpEPjBxI-a8Uu_8q/view?usp=drive_link",
    },
  });

  await prisma.aboutContent.upsert({
    where: { id: "about" },
    update: {},
    create: {
      id: "about",
      heading: "From Passion to a Developer",
      intro:
        "Name's Priyanshu Raj, a passionate full-stack web developer currently based in Bengaluru. I hold a passion for building things and believe the best work is often invisible — it just works. I help businesses build and strengthen their online presence with fast, well-crafted web experiences, and I'm big on focusing deeply on a specific area and getting really good at it.",
      sections: [
        {
          title: "My Philosophy",
          body: "I believe the most powerful things are often invisible. With the right approach and execution, your story — or that of your business — can resonate with a broader audience. My goal is to help you establish or strengthen your online presence, turning your brand into something remarkable.",
        },
        {
          title: "Work Policy",
          body: "I spend most of my time developing and learning. I love working remotely because it saves a lot of commuting time — though I'm always open to opportunities that require working from other locations.",
        },
        {
          title: "Work Philosophy",
          body: "I'm a big believer in focusing on a specific area and mastering it, rather than spreading thin. That focus is what lets me consistently deliver quality work.",
        },
        {
          title: "Entrepreneurial Spirit",
          body: "With an entrepreneurial mindset, I'm highly adaptable and driven toward specific objectives — not just building top-notch web solutions, but understanding the competitive landscape around them and exceeding what's expected.",
        },
      ],
    },
  });

  const categories = [
    {
      name: "Programming Languages",
      order: 0,
      skills: [
        { name: "JavaScript", subtitle: "Dynamic", iconUrl: "/js.png" },
        { name: "TypeScript", subtitle: "Static", iconUrl: "/typescript.png" },
        { name: "Java", subtitle: "Static", iconUrl: "/java.png" },
        { name: "Python", subtitle: "Dynamic", iconUrl: "/python.png" },
        { name: "C", subtitle: "Static", iconUrl: "/c.png" },
      ],
    },
    {
      name: "Frontend",
      order: 1,
      skills: [
        { name: "React Js", subtitle: "Library", iconUrl: "/reactjs.png" },
        { name: "Next Js", subtitle: "Framework", iconUrl: "/next.png" },
        { name: "Redux", subtitle: "Library", iconUrl: "/redux.png" },
        { name: "React Router", subtitle: "Library", iconUrl: "/react-router.png" },
        { name: "Tailwind CSS", subtitle: "Library", iconUrl: "/tailwind.png" },
        { name: "HTML", subtitle: "Markup", iconUrl: "/html5.png" },
        { name: "CSS", subtitle: "Stylesheet", iconUrl: "/css.png" },
        { name: "Framer Motion", subtitle: "Animation", iconUrl: "/motion.png" },
        { name: "GSAP", subtitle: "Animation", iconUrl: "/gsap.jpg" },
        { name: "Three Js", subtitle: "3D", iconUrl: "/three.png" },
        { name: "React Three Fiber", subtitle: "3D", iconUrl: "/reactfibero.webp" },
        { name: "Material UI", subtitle: "Components", iconUrl: "/mui.png" },
      ],
    },
    {
      name: "Backend",
      order: 2,
      skills: [
        { name: "Node", subtitle: "Runtime", iconUrl: "/nodejs.png" },
        { name: "Express Js", subtitle: "APIs", iconUrl: "/express.png" },
        { name: "Spring Boot", subtitle: "APIs", iconUrl: "/spring.png" },
        { name: "Cloudinary", subtitle: "File Handling", iconUrl: "/cloudinary.png" },
        { name: "Postman", subtitle: "API Testing", iconUrl: "/postman.png" },
        { name: "Appwrite", subtitle: "BaaS", iconUrl: "/Appwrite.png" },
      ],
    },
    {
      name: "Database",
      order: 3,
      skills: [
        { name: "MongoDB", subtitle: "NoSQL", iconUrl: "/mongodb.png" },
        { name: "MySQL", subtitle: "SQL", iconUrl: "/mysql.png" },
      ],
    },
    {
      name: "Tools",
      order: 4,
      skills: [
        { name: "VS Code", subtitle: "Editor", iconUrl: "/vs.png" },
        { name: "GitHub", subtitle: "Developer Platform", iconUrl: "/git.png" },
      ],
    },
  ];

  for (const cat of categories) {
    const category = await prisma.skillCategory.upsert({
      where: { name: cat.name },
      update: { order: cat.order },
      create: { name: cat.name, order: cat.order },
    });

    for (let i = 0; i < cat.skills.length; i++) {
      const s = cat.skills[i];
      const existing = await prisma.skill.findFirst({
        where: { categoryId: category.id, name: s.name },
      });
      if (!existing) {
        await prisma.skill.create({
          data: { ...s, order: i, categoryId: category.id },
        });
      }
    }
  }

  const projects = [
    {
      title: "Function Junction",
      subtitle: "Event Management Booking Platform",
      description:
        "A full booking platform for events — browse, book, and manage event slots with a clean, fast UI.",
      tags: ["React Js", "Appwrite"],
      imageUrl: "/fnj.png",
      accent: "violet",
      order: 0,
    },
    {
      title: "DBlog",
      subtitle: "Blog Platform with CRUD & File Handling",
      description:
        "A blogging platform supporting full CRUD operations and file/image uploads for posts.",
      tags: ["React Js", "Appwrite"],
      imageUrl: "/dblog.png",
      accent: "pink",
      order: 1,
    },
    {
      title: "JustRent",
      subtitle: "Rent and Buy Properties",
      description:
        "A property marketplace for renting and buying real estate, built on the MERN stack with Cloudinary media handling.",
      tags: ["MERN Stack", "Cloudinary"],
      imageUrl: "/justrent.png",
      accent: "rose",
      order: 2,
    },
    {
      title: "TaskFlow",
      subtitle: "Team Task & Sprint Tracker",
      description:
        "A Kanban-style task tracker for small teams, with drag-and-drop boards, sprint views, and activity history.",
      tags: ["React Js", "Node", "MongoDB"],
      imageUrl: "/collage2.png",
      accent: "cyan",
      order: 3,
    },
    {
      title: "MetricLens",
      subtitle: "Analytics Dashboard",
      description:
        "A lightweight analytics dashboard with live charts, saved views, and CSV export for product teams.",
      tags: ["Next Js", "TypeScript", "PostgreSQL"],
      imageUrl: "/bg3elem.jpg",
      accent: "violet",
      order: 4,
    },
  ];

  for (const p of projects) {
    const existing = await prisma.project.findFirst({ where: { title: p.title } });
    if (!existing) {
      await prisma.project.create({ data: p });
    }
  }

  const messages = [
    {
      name: "Ava Whitmore",
      email: "ava.whitmore@example.com",
      message:
        "Hi Priyanshu, I came across your JustRent project and really like the UI. We're building a small property-listing MVP and would love to chat about a freelance engagement.",
      read: false,
    },
    {
      name: "Daniel Kwon",
      email: "daniel.kwon@example.com",
      message:
        "Loved the DBlog project's file handling flow. Are you available for a short contract to help us ship a similar CMS feature over the next few weeks?",
      read: false,
    },
    {
      name: "Sofia Martins",
      email: "sofia.martins@example.com",
      message:
        "Hey! Following up from LinkedIn — do you have bandwidth this month for a full-stack dashboard build? Budget and timeline are flexible.",
      read: true,
    },
  ];

  for (const m of messages) {
    const existing = await prisma.contactMessage.findFirst({ where: { email: m.email } });
    if (!existing) {
      await prisma.contactMessage.create({ data: m });
    }
  }

  console.log("Seed complete.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
