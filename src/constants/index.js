const navLinks = [
    {
        id: 1,
        name: "Projects",
        type: "finder",
    },
    {
        id: 3,
        name: "Contact",
        type: "contact",
    },
    {
        id: 4,
        name: "Resume",
        type: "resume",
    },
];

const navIcons = [
    {
        id: 1,
        img: "/icons/wifi.svg",
    },
    {
        id: 2,
        img: "/icons/search.svg",
    },
    {
        id: 3,
        img: "/icons/user.svg",
    },
    {
        id: 4,
        img: "/icons/mode.svg",
    },
];

const dockApps = [
    {
        id: "finder",
        name: "Portfolio", // was "Finder"
        icon: "finder.png",
        canOpen: true,
    },
    {
        id: "safari",
        name: "Articles", // was "Safari"
        icon: "safari.png",
        canOpen: true,
    },
    {
        id: "photos",
        name: "Gallery", // was "Photos"
        icon: "photos.png",
        canOpen: true,
    },
    {
        id: "contact",
        name: "Contact", // or "Get in touch"
        icon: "contact.png",
        canOpen: true,
    },
    {
        id: "terminal",
        name: "Skills", // was "Terminal"
        icon: "terminal.png",
        canOpen: true,
    },
    {
        id: "trash",
        name: "Archive", // was "Trash"
        icon: "trash.png",
        canOpen: false,
    },
];

const blogPosts = [
    {
        id: 1,
        date: "2025",
        title: "Vein Visualization using Near-Infrared Imaging for Enhanced Venipuncture Guidance",
        image: "/images/blog1.png",
        link: "https://github.com/Hrishi-524",
    },
    {
        id: 2,
        date: "Sep 2025",
        title: "Top 10 at InCubate 2025, a national-level MedTech hackathon by JIPMER and IIT Bombay",
        image: "/images/blog2.png",
        link: "https://github.com/Hrishi-524",
    },
    {
        id: 3,
        date: "Dec 2025",
        title: "1st Place at Mumbai University-level Avishkar Research Convention among 500+ teams",
        image: "/images/blog3.png",
        link: "https://github.com/Hrishi-524",
    },
];

const techStack = [
    {
        category: "Languages",
        items: ["JavaScript", "TypeScript", "Python", "Java", "SQL"],
    },
    {
        category: "Backend Development",
        items: ["Node.js", "Express.js", "REST APIs", "JWT", "Redis", "BullMQ", "WebSockets (Socket.IO)"],
    },
    {
        category: "Frontend",
        items: ["React.js", "Next.js", "Redux", "HTML", "CSS", "Tailwind CSS"],
    },
    {
        category: "Databases",
        items: ["MongoDB", "PostgreSQL", "MySQL"],
    },
    {
        category: "AI/ML",
        items: ["PyTorch", "TensorFlow", "Scikit-learn", "Deep Learning", "Transformers", "LSTM", "U-Net", "RAG"],
    },
    {
        category: "Data",
        items: ["Pandas", "NumPy", "Matplotlib", "Seaborn", "ChromaDB"],
    },
    {
        category: "DevOps & Infrastructure",
        items: ["Docker", "Kubernetes", "AWS (EC2, S3)", "GCP", "Linux", "Nginx", "Git", "CI/CD Pipelines"],
    },
    {
        category: "Core CS",
        items: ["Data Structures & Algorithms", "OOP", "Operating Systems", "DBMS", "Computer Networks"],
    }
];

const socials = [
    {
        id: 1,
        text: "Github",
        icon: "/icons/github.svg",
        bg: "#f4656b",
        link: "https://github.com/Hrishi-524",
    },
    {
        id: 2,
        text: "Platform",
        icon: "/icons/atom.svg",
        bg: "#4bcb63",
        link: "https://hrishi-developer.in",
    },
    {
        id: 3,
        text: "Twitter/X",
        icon: "/icons/twitter.svg",
        bg: "#ff866b",
        link: "https://x.com/hrishi_524",
    },
    {
        id: 4,
        text: "LinkedIn",
        icon: "/icons/linkedin.svg",
        bg: "#05b6f6",
        link: "https://www.linkedin.com/in/linkedinhrishi/",
    },
];

const photosLinks = [
    {
        id: 1,
        icon: "/icons/gicon1.svg",
        title: "Library",
    },
    {
        id: 2,
        icon: "/icons/gicon2.svg",
        title: "Memories",
    },
    {
        id: 3,
        icon: "/icons/file.svg",
        title: "Places",
    },
    {
        id: 4,
        icon: "/icons/gicon4.svg",
        title: "People",
    },
    {
        id: 5,
        icon: "/icons/gicon5.svg",
        title: "Favorites",
    },
];

const gallery = [
    {
        id: 1,
        img: "/images/gal1.png",
    },
    {
        id: 2,
        img: "/images/gal2.png",
    },
    {
        id: 3,
        img: "/images/gal3.png",
    },
    {
        id: 4,
        img: "/images/gal4.png",
    },
];

export {
    navLinks,
    navIcons,
    dockApps,
    blogPosts,
    techStack,
    socials,
    photosLinks,
    gallery,
};

// Replace your existing WORK_LOCATION and ABOUT_LOCATION with these

const WORK_LOCATION = {
    id: 1,
    type: "work",
    name: "Work",
    icon: "/icons/work.svg",
    kind: "folder",
    children: [
        {
            id: 5,
            name: "CertJS",
            icon: "/images/folder.png",
            kind: "folder",
            position: "top-10 left-5",
            windowPosition: "top-[5vh] left-5",
            children: [
                {
                    id: 1,
                    name: "README.md",
                    icon: "/images/txt.png",
                    kind: "file",
                    fileType: "txt",
                    position: "top-5 left-10",
                    description: [
                        "CertJS is a developer-first certificate generation and automation platform with cryptographic verification, built around a monorepo architecture and an asynchronous BullMQ rendering pipeline.",
                        "The system decouples request handling from bulk rendering and batch finalization, then generates ZIP archives to AWS S3 through a multi-stage worker flow.",
                        "I replaced chatty CRUD-based placeholder editing with a snapshot-diffing model that reconciles full editor state as a single atomic transaction.",
                        "Benchmarked certificate batch processing at 20 certificates/sec throughput using a custom stage-level profiler across DB fetch, cache retrieval, and ZIP archival stages.",
                        "Containerized the API and worker as multi-stage Docker images using Turborepo pruning, with API, worker, and Redis orchestrated through Docker Compose for reproducible local and GCP deployment.",
                    ],
                },
                {
                    id: 2,
                    name: "certjs.hrishi-developer.in",
                    icon: "/images/safari.png",
                    kind: "file",
                    fileType: "url",
                    href: "https://certjs.hrishi-developer.in",
                    position: "top-10 right-20",
                },
                {
                    id: 3,
                    name: "github.com",
                    icon: "/images/safari.png",
                    kind: "file",
                    fileType: "url",
                    href: "https://github.com/Hrishi-524/certjs",
                    position: "top-28 right-20",
                },
                {
                    id: 4,
                    name: "certjs.png",
                    icon: "/images/image.png",
                    kind: "file",
                    fileType: "img",
                    position: "top-52 right-80",
                    imageUrl: "/images/project-1.png",
                },
            ],
        },
        {
            id: 6,
            name: "Track2Go",
            icon: "/images/folder.png",
            kind: "folder",
            position: "top-52 right-80",
            windowPosition: "top-[20vh] left-7",
            children: [
                {
                    id: 1,
                    name: "Track2Go.txt",
                    icon: "/images/txt.png",
                    kind: "file",
                    fileType: "txt",
                    position: "top-5 right-10",
                    description: [
                        "Track2Go is a distributed version control system built from scratch with repository browsing, commit history, issue tracking, and a custom CLI supporting init, add, commit, and push.",
                        "I engineered a hash-based object storage and commit-chaining system that serializes file diffs, computes content hashes, and persists snapshots to AWS S3 without relying on Git libraries.",
                        "The platform uses a Next.js frontend, Express.js backend, MongoDB repository metadata, Redis JWT blacklisting, and a production EC2 deployment behind Caddy with automatic TLS.",
                    ],
                },
                {
                    id: 2,
                    name: "track2go.hrishi-developer.in",
                    icon: "/images/safari.png",
                    kind: "file",
                    fileType: "url",
                    href: "https://track2go.hrishi-developer.in",
                    position: "top-20 left-20",
                },
                {
                    id: 3,
                    name: "github.com",
                    icon: "/images/safari.png",
                    kind: "file",
                    fileType: "url",
                    href: "https://github.com/Hrishi-524/Track2Go",
                    position: "top-36 left-20",
                },
                {
                    id: 4,
                    name: "track2go.png",
                    icon: "/images/image.png",
                    kind: "file",
                    fileType: "img",
                    position: "top-52 left-80",
                    imageUrl: "/images/project-2.png",
                },
            ],
        },
        {
            id: 7,
            name: "QuizBurst",
            icon: "/images/folder.png",
            kind: "folder",
            position: "top-10 left-80",
            windowPosition: "top-[33vh] left-7",
            children: [
                {
                    id: 1,
                    name: "QuizBurst.txt",
                    icon: "/images/txt.png",
                    kind: "file",
                    fileType: "txt",
                    position: "top-5 left-10",
                    description: [
                        "QuizBurst is a real-time multiplayer quiz platform built on a Socket.IO event-driven architecture with live scoring, leaderboards, and sub-100ms update propagation across concurrent sessions.",
                        "I implemented room-based WebSocket session management with graceful disconnect handling, player state reconciliation, and host-controlled game flow for reliable competitive gameplay.",
                        "The app uses Node.js, Express.js, React.js, MongoDB, and Socket.IO to support live multiplayer quiz rounds and reusable quiz content.",
                    ],
                },
                {
                    id: 2,
                    name: "quizburst.hrishi-developer.in",
                    icon: "/images/safari.png",
                    kind: "file",
                    fileType: "url",
                    href: "https://quizburst.hrishi-developer.in",
                    position: "top-10 right-20",
                },
                {
                    id: 3,
                    name: "github.com",
                    icon: "/images/safari.png",
                    kind: "file",
                    fileType: "url",
                    href: "https://github.com/Hrishi-524/Quiz-Burst",
                    position: "top-28 right-20",
                },
                {
                    id: 4,
                    name: "quizburst.png",
                    icon: "/images/image.png",
                    kind: "file",
                    fileType: "img",
                    position: "top-52 right-80",
                    imageUrl: "/images/project-3.png",
                },
            ],
        },
        {
            id: 8,
            name: "Vein Visualization",
            icon: "/images/folder.png",
            kind: "folder",
            position: "top-52 left-5",
            windowPosition: "top-[10vh] left-10",
            children: [
                {
                    id: 1,
                    name: "VeinViz.txt",
                    icon: "/images/txt.png",
                    kind: "file",
                    fileType: "txt",
                    position: "top-5 left-10",
                    description: [
                        "Vein Visualization System is a real-time medical imaging project that uses infrared imaging from a Raspberry Pi NoIR camera to visualize subcutaneous veins for venipuncture guidance.",
                        "I developed a U-Net semantic segmentation pipeline that classifies hand-image pixels as vein or non-vein and supports automatic vein identification and labeling.",
                        "The edge image-processing pipeline combines CLAHE, bilateral filtering, adaptive thresholding, and morphological operations to enhance vein structures under IR illumination.",
                        "The research was presented at the RUMI International Conference and accepted into the RUMI Help Yourself Foundation conference proceedings.",
                        "The project won 1st Place at the Mumbai University-level Avishkar Research Convention among 500+ teams and reached Top 10 at InCubate 2025.",
                    ],
                },
            ],
        },
        {
            id: 9,
            name: "DeepOrbit",
            icon: "/images/folder.png",
            kind: "folder",
            position: "top-72 left-44",
            windowPosition: "top-[18vh] left-20",
            children: [
                {
                    id: 1,
                    name: "DeepOrbit.txt",
                    icon: "/images/txt.png",
                    kind: "file",
                    fileType: "txt",
                    position: "top-5 left-10",
                    description: [
                        "DeepOrbit is a multi-model deep learning pipeline for predicting GPS satellite positioning errors 12 hours ahead from 7-day GNSS telemetry sampled at 15-minute intervals.",
                        "I compared Bidirectional LSTM, 4-head Transformer, and Probabilistic LSTM architectures, achieving 0.12m MAE and 0.14m RMSE on MEO satellites.",
                        "The pipeline uses RobustScaler for plus/minus 45m GEO outliers, Huber loss, dropout, and early stopping for stable training and regularization.",
                        "I engineered domain-aware lag, rolling-window, and cyclical time features, with 15-minute resampling and interpolation to enforce uniform time grids across satellite types.",
                    ],
                },
            ],
        },
        {
            id: 10,
            name: "CampusQ",
            icon: "/images/folder.png",
            kind: "folder",
            position: "top-72 right-44",
            windowPosition: "top-[24vh] left-24",
            children: [
                {
                    id: 1,
                    name: "CampusQ.txt",
                    icon: "/images/txt.png",
                    kind: "file",
                    fileType: "txt",
                    position: "top-5 left-10",
                    description: [
                        "CampusQ is a Retrieval-Augmented Generation assistant over college documents using Sentence Transformers for semantic embeddings and ChromaDB for vector retrieval.",
                        "I implemented a FastAPI backend with Groq/local LLM inference, contextual retrieval, streamed responses, and optional MongoDB conversation history.",
                        "The project connects a React frontend to the RAG backend so students can ask natural-language questions grounded in campus documents.",
                    ],
                },
            ],
        },
    ],
};

const ABOUT_LOCATION = {
    id: 2,
    type: "about",
    name: "About me",
    icon: "/icons/info.svg",
    kind: "folder",
    children: [
        {
            id: 1,
            name: "me.png",
            icon: "/images/image.png",
            kind: "file",
            fileType: "img",
            position: "top-10 left-5",
            imageUrl: "/images/hrishi.jpg",
        },
        {
            id: 2,
            name: "casual-me.png",
            icon: "/images/image.png",
            kind: "file",
            fileType: "img",
            position: "top-28 right-72",
            imageUrl: "/images/hrishi-2.jpg",
        },
        {
            id: 3,
            name: "conference-me.png",
            icon: "/images/image.png",
            kind: "file",
            fileType: "img",
            position: "top-52 left-80",
            imageUrl: "/images/hrishi-3.jpg",
        },
        {
            id: 4,
            name: "about-me.txt",
            icon: "/images/txt.png",
            kind: "file",
            fileType: "txt",
            position: "top-60 left-5",
            subtitle: "Backend Systems Engineer. AI/ML Builder. Research Presenter.",
            image: "/images/hrishi.jpg",
            description: [
                "Hi, I'm Hrishi Patil, a Computer Engineering student at the University of Mumbai with a 9.5 / 10 CGPA.",
                "I build backend-heavy products across Node.js, Express.js, PostgreSQL, MongoDB, Redis, BullMQ, Docker, Kubernetes, AWS, and GCP.",
                "My recent work includes CertJS, a certificate generation platform benchmarked at 20 certificates/sec, and Track2Go, a distributed version control system with custom object storage and AWS S3-backed snapshots.",
                "I also work in applied AI/ML and computer vision, including a Raspberry Pi near-infrared vein visualization system using OpenCV and U-Net, plus DeepOrbit for GPS satellite positioning-error forecasting.",
                "My research on near-infrared vein visualization was presented at the RUMI International Conference, and the project won 1st Place at the Mumbai University-level Avishkar Research Convention among 500+ teams.",
            ],
        },
    ],
};

const RESUME_LOCATION = {
    id: 3,
    type: "resume",
    name: "Resume",
    icon: "/icons/file.svg",
    kind: "folder",
    children: [
        {
            id: 1,
            name: "Resume.pdf",
            icon: "/images/pdf.png",
            kind: "file",
            fileType: "pdf",
            // you can add `href` if you want to open a hosted resume
            // href: "/your/resume/path.pdf",
        },
    ],
};

const TRASH_LOCATION = {
    id: 4,
    type: "trash",
    name: "Trash",
    icon: "/icons/trash.svg",
    kind: "folder",
    children: [
        {
            id: 1,
            name: "trash1.png",
            icon: "/images/image.png",
            kind: "file",
            fileType: "img",
            position: "top-10 left-10",
            imageUrl: "/images/trash-1.png",
        },
        {
            id: 2,
            name: "trash2.png",
            icon: "/images/image.png",
            kind: "file",
            fileType: "img",
            position: "top-40 left-80",
            imageUrl: "/images/trash-2.png",
        },
    ],
};

export const locations = {
    work: WORK_LOCATION,
    about: ABOUT_LOCATION,
    resume: RESUME_LOCATION,
    trash: TRASH_LOCATION,
};

const INITIAL_Z_INDEX = 1000;

const WINDOW_CONFIG = {
    finder: { isMinimized: false, isFullScreen: false, isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
    contact: { isMinimized: false, isFullScreen: false, isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
    resume: { isMinimized: false, isFullScreen: false, isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
    safari: { isMinimized: false, isFullScreen: false, isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
    photos: { isMinimized: false, isFullScreen: false, isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
    terminal: { isMinimized: false, isFullScreen: false, isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
    txtfile: { isMinimized: false, isFullScreen: false, isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
    imgfile: { isMinimized: false, isFullScreen: false, isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
};

export { INITIAL_Z_INDEX, WINDOW_CONFIG };
