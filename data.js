// =========================================================================
// PORTFOLIO DATA — Edit your details here. main.html reads this directly.
// =========================================================================

window.PORTFOLIO_DATA = {
    emptyText: "To be added.",
  profile: {
    name: "Naman Kanyal",
    monogram: "NK",                        // Shown in the top box of the olive nav bar
    role: "B.Tech 2nd year, Data Science and Engineering",
    college: "Indian Institute of Science Education and Research, Bhopal",
    batch: "Class of 2029",
    location: "Bhopal, India",
    email: "naman25@iiserb.ac.in",
    photo: "photo.jpg",                    // Place photo.jpg in the same folder (or leave "" for initials)
    resumeUrl: "resume.pdf",               // Place resume.pdf in the same folder (or use a Drive link)
    lastUpdated: "December 2026",

    // Each string in `bio` becomes a paragraph in the About section
    bio: [
      "I am a second-year undergraduate studying Data Science and Engineering at IISER Bhopal. My interests sit at the intersection of programming, machine learning and data science. Along with that I enjoy pursuing Quantum Physics and Mathematics. I eventually want to pursue a career in research and development in the field of Machine Learning and Quantum Computing.",
    ],
    focusLine: "Currently working under Prof. Dr. Vivek Deulkar on Reinforcement Learning and Deep Learning based projects.",

    links: [
      { label: "GitHub", url: "https://github.com/namanKanyal11" },
      { label: "LinkedIn", url: "https://linkedin.com/in/naman-kanyal-b2709b431/" }
    ]
  },
  aboutPage: {
    heading: "About Me",
    lead: "A bit more about my background, academic path, and interests.",
    bio: [
      "Write your extended bio paragraphs here."
    ],
    education: [
      {
        period: "2025 – 2029 (Expected)",
        degree: "B.Tech in Data Science and Engineering",
        institution: "Indian Institute of Science Education and Research, Bhopal",
        location: "Bhopal, India",
        grade: "CGPA: 8.58 / 10",
      },
      {
        period: "2013 - 2025",
        degree: "Senior Secondary Education",
        institution: "Indirapuram Public School, Indirapuram",
        location: "Ghaziabad, UP",
        grade: "Class XII - 97.2% . Class X - 98.8% (CBSE)",
      }
    ]
  },

  // Latest updates (first 4 show by default; older items collapse neatly)
  updates: [
    { date: "Dec 2026", text: "Joined Learning and Decisions Lab, IISER Bhopal to work in Reinforcement Learning." },
    { date: "Nov 2026", text: "Became Core Member of the Student Development Council, IISER Bhopal." },
    { date: "Oct 2026", text: "Built an opportunities page for the Student Development Council website." },
    { date: "Sept 2026", text: "Joined the Campus Placement Cell." },
    { date: "Sept 2026", text: "Built a simple web app via Next.js for student attendance prediction." },
    { date: "Aug 2026", text: "Started my second year." },
    // { date: "May 2026", text: "Built an interactive CPU cache visualizer used by 120+ first-year students." },
    // { date: "Feb 2026", text: "Won 2nd place at the Inter-College Systems Hackathon for a CLI profiler." }
  ],

  // Projects (category chips are auto-generated from your `category` values)
  projects: [
    {
      title: "Can-I-Bunk-Today? - A simple student attendance predictor",
      url: "https://can-i-bunk-today.vercel.app/",
      year: "2026",
      category: "Web App",
      selected: true,
      summary: "A client-side Next.js attendance calculator that checks if you can safely skip your next class while staying above 75%. Enter your attendance and semester end date to get remaining leaves and next-class projections—all in the browser, with no login needed.",
      stack: ["Next.js", "TypeScript", "Tailwind CSS", "ESLint"],
      links: [
        { label: "Code", url: "https://github.com/AGuySoCool-Bz/can-i-bunk.git" },
      ]
    },
    // {
    //   title: "DocSift — Local Semantic Search for Lecture PDFs",
    //   year: "2026",
    //   category: "ML",
    //   selected: true,
    //   summary: "Offline CLI and web search tool that indexes course slides and textbooks using quantized sentence embeddings.",
    //   details: "Combines BM25 lexical scoring with 8-bit quantized dense vectors via reciprocal rank fusion. Runs fully offline in under 400MB RAM with sub-40ms query latency across 5,000 pages.",
    //   stack: ["Python", "ONNX Runtime", "SQLite FTS5", "FastAPI"],
    //   links: [
    //     { label: "Code", url: "https://github.com/yourusername/docsift" },
    //     { label: "Demo", url: "#" }
    //   ]
    // },
    // {
    //   title: "CacheLens — Interactive Memory Hierarchy Simulator",
    //   year: "2026",
    //   category: "Tools",
    //   selected: true,
    //   summary: "Browser-based trace visualizer for L1/L2 set-associative caches, LRU/FIFO eviction, and cache-line thrashing.",
    //   details: "Built with zero external frameworks to help undergraduates visualize spatial vs. temporal locality on matrix multiplication access patterns.",
    //   stack: ["JavaScript", "HTML Canvas", "CSS"],
    //   links: [
    //     { label: "Live App", url: "#" },
    //     { label: "Code", url: "https://github.com/yourusername/cachelens" }
    //   ]
    // },
    // {
    //   title: "PyTraceMini — Lightweight Function Latency Profiler",
    //   year: "2025",
    //   category: "Systems",
    //   selected: false,
    //   summary: "Zero-dependency Python decorator and flame-graph exporter for identifying bottlenecks in homework scripts.",
    //   details: "Uses sys.setprofile hooks with minimal sampling overhead and outputs self-contained SVG flame graphs.",
    //   stack: ["Python", "SVG"],
    //   links: [
    //     { label: "Code", url: "https://github.com/yourusername/pytracemini" }
    //   ]
    // }
  ],

  // Research, Preprints, or Technical Notes (leave [] to hide this section automatically)
  research: [
    // {
    //   title: "Empirical Trade-offs of Quantized Retrieval on Student Hardware",
    //   venue: "Undergraduate Technical Report",
    //   year: "2026",
    //   authors: "Naman Kanyal, Priya Verma",
    //   tldr: "Benchmarks 4-bit and 8-bit embedding models on laptop CPUs, showing 97.4% recall retention at 3.2x lower memory footprint.",
    //   abstract: "Dense retrieval pipelines typically assume GPU availability and abundant RAM. In this technical report, we evaluate scalar and binary quantization of compact transformer encoders across academic PDF corpora on standard dual- and quad-core laptops, identifying practical latency-accuracy Pareto frontiers.",
    //   bibtex: `@techreport{kanyal2026quantized,\n  title={Empirical Trade-offs of Quantized Retrieval on Student Hardware},\n  author={Kanyal, Naman and Verma, Priya},\n  institution={IISER Bhopal},\n  year={2026}\n}`,
    //   links: [
    //     { label: "PDF", url: "#" },
    //     { label: "Code", url: "https://github.com/yourusername/quant-retrieval" }
    //   ]
    // }
  ],

  // Internships, Clubs, Campus Roles, Teaching
  experience: [
    // {
    //   period: "Oct 2026 – Present",
    //   role: "Undergraduate Teaching Assistant — CS201 (Data Structures)",
    //   org: "Dept. of Computer Science, IIIT Bhopal",
    //   description: "Lead weekly lab sessions for 60 freshmen, design C++ debugging assignments, and hold office hours on trees, graphs, and dynamic programming."
    // },
    // {
    //   period: "May 2026 – Jul 2026",
    //   role: "Summer Open-Source Contributor",
    //   org: "Systems Tooling Collective",
    //   description: "Reduced cold-start parsing time by 22% in a CLI log analyzer and added 35 regression tests covering edge-case UTF-8 streams."
    // },
    {
      period: "Oct 2026 – Present",
      role: "Core Member — Website Design and Tech Stack",
      org: "Student Development Council, IISER Bhopal",
      description: "To accelerate student growth at IISER Bhopal: placements, careers, leadership, and entrepreneurship."
    },
    {
      period: "Sept 2026 – Present",
      role: "Core Member — Campus Placement Cell",
      org: "Placement Cell, IISER Bhopal",
      description: "To provide placements and internship opportunities to students at IISER Bhopal."
    }
  ],

  // Coursework & Technical Stack
  coursework: {
    courses: [
      { code: "DSE255", name: "Data Structures & Algorithms", term: "Fall 2026" },
      { code: "DSE204", name: "Optimization Techniques", term: "Fall 2026" },
      { code: "DSE221", name: "Signals and Systems", term: "Fall 2026" },
      { code: "DSE253", name: "Probability and Random Processes", term: "Fall 2026" },
      { code: "ECS102", name: "Introduction to Programming", term: "Spring 2026" }
    ],
    skills: [
      { group: "Languages", items: "C++, Python, C, JavaScript, SQL, Bash, HTML" },
      { group: "Systems & Tools", items: "Linux, Git, Docker, n8n" },
      { group: "ML & Data", items: "PyTorch, NumPy" }
    ]
  },

  // Contact section details
  contact: {
    note: "I am actively looking for Summer 2027 Software Engineering or Research Internships. Feel free to reach out by email if you want to collaborate on a project, discuss systems/ML papers, or chat about internships.",
    availability: "Open to Summer 2027 Internships · Research Collaborations"
  }
};