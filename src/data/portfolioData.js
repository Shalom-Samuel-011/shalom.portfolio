export const SKILLS = [
    "JavaScript (ES6+)",
    "TypeScript",
    "React",
    "Next.js",
    "Node.js",
    "Express.js",
    "MongoDB",
    "Mongoose",
    "Tailwind CSS",
    "Framer Motion",
    "Redux",
    "Git",
];

export const CATEGORIES = ["All", "Full Stack", "Frontend"];

export const PROJECTS = [
    {
        id: 1,
        title: "Custom Stitching & Tailoring Platform",
        category: "Full Stack",
        description:
            "A feature-complete e-commerce and logistics platform supporting multi-role access (Customers, Tailors, Admins), immutable body measurement snapshots, multi-stage order state fulfillment, and JWT RBAC security.",
        tags: [
            "Node.js",
            "Express.js",
            "MongoDB",
            "Mongoose",
            "React",
            "Next.js",
        ],
        liveUrl: "https://darzaani.vercel.app",
        previewImage: "/images/darzaani-preview.png",
        previewImagePosition: "center 52%",
        previewLabel: "DARZAANI · ATELIER",
        previewCaption: "Tradition, tailored to you",
        isInDevelopment: false,
        githubUrl: "https://github.com/Shalom-Samuel-011/Darzaani",
        featured: true,
    },
    {
        id: 2,
        title: "Interactive Geospatial Travel Logger",
        category: "Full Stack",
        description:
            "A full-stack spatial web application featuring JWT authentication, user-specific location persistence in MongoDB, Leaflet map coordinate URL syncing, and real-time reverse geocoding.",
        tags: [
            "React",
            "Node.js",
            "Express.js",
            "MongoDB",
            "Leaflet API",
            "Tailwind CSS",
        ],
        liveUrl: "https://world-wise-shalom23.vercel.app",
        previewImage: "/images/worldwise-map-preview.png",
        previewLabel: "WORLDWISE · MAP PREVIEW",
        previewCaption: "Explore the world, one city at a time",
        githubUrl: "https://github.com/Shalom-Samuel-011/WorldWise",
        featured: true,
    },
    {
        id: 3,
        title: "Developer Portfolio & Interactive Showcases",
        category: "Frontend",
        description:
            "A responsive React portfolio built with Vite and Tailwind CSS v4, featuring animated project filters, accessible navigation, and direct contact links.",
        tags: ["React", "Vite", "Tailwind CSS", "Framer Motion"],
        isCurrentSite: true,
        githubUrl: "https://github.com/Shalom-Samuel-011/shalom.portfolio",
        featured: true,
    },
];
