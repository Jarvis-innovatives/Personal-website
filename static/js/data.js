const ABOUT_ME = {
  kicker: "~ Chapter I ~",
  title: "About Me",
  image: "images/banner-network.jpg",
  paragraph_1: "My name is Jarvis Lameck Magira, an aspiring technology professional and digital innovator currently pursuing my studies at the Dar es Salaam Institute of Technology (DIT). I am passionate about information technology, networking, software development, and creating innovative digital solutions that address real-world challenges.",
  paragraph_2: "Throughout my academic and professional journey, I have gained valuable experience providing IT support and solving technical issues at the Tanzania Communications Regulatory Authority (TCRA), TRA, and other organizations — strengthening my skills in troubleshooting, network administration, and system support.",
  paragraph_3: "As a Cisco Certified Network Associate (CCNA), I have a strong foundation in computer networking, network security, and infrastructure management. I am also a mobile application developer dedicated to building solutions that improve efficiency, accessibility, and user experience.",
  paragraph_4: "I am the creator of CoverPage — a digital platform that helps students generate professional academic cover pages quickly and easily. My vision is to keep innovating, advance cybersecurity awareness, and contribute to the growth of the technology sector in Tanzania and beyond.",
  quote: "“I believe technology has the power to transform lives.”"
};

const SKILLS = [
  {
    title: "Software Development",
    category: "Full-Stack & Web",
    description: "Building robust, user-centric web and mobile applications using Python, Django, React, TypeScript, and modern REST APIs with clean architecture.",
    image: "images/banner-mobile.jpg",
    badgeBg: "bg-[var(--color-royal)]"
  },
  {
    title: "Networking & Routing",
    category: "Cisco CCNA",
    description: "Configuring switches, routers, VLANs, subnetting, IPv4/IPv6 addressing, and securing enterprise network infrastructure with CCNA expertise.",
    image: "images/banner-network.jpg",
    badgeBg: "bg-[var(--color-emerald)]"
  },
  {
    title: "Cybersecurity Shield",
    category: "Cyber Defense",
    description: "Hardening systems, threat mitigation, security policy implementation, raising security awareness, and protecting digital data assets.",
    image: "images/banner-cyber.jpg",
    badgeBg: "bg-[var(--color-burgundy)]"
  },
  {
    title: "Mobile Solutions",
    category: "Mobile Development",
    description: "Crafting responsive Android applications designed to solve student and business challenges with fast performance and intuitive navigation.",
    image: "images/banner-mobile.jpg",
    badgeBg: "bg-[var(--color-gilded-deep)]"
  },
  {
    title: "IT Infrastructure & Support",
    category: "TCRA & TRA Experience",
    description: "Hands-on IT technical support, hardware troubleshooting, system administration, and user assistance developed during key roles at TCRA & TRA.",
    image: "images/banner-server.jpg",
    badgeBg: "bg-amber-700"
  },
  {
    title: "Database & Data Systems",
    category: "Database & Data",
    description: "Relational database design, SQL optimization, data integrity, automated backup strategies, and cloud storage integration for reliable systems.",
    image: "images/banner-server.jpg",
    badgeBg: "bg-indigo-700"
  }
];

const CERTIFICATES = [
  {
    title: "Cisco CCNA Certificate",
    subtitle: "Routing, switching & network infrastructure fundamentals",
    image: "images/ccna 1.png",
    fallback_image: "images/cert-ccna.jpg"
  },
  {
    title: "Cisco Certified Network Associate",
    subtitle: "Validated knowledge for modern enterprise networks",
    image: "images/cisco 1.png",
    fallback_image: "images/cert-cisco.jpg"
  }
];

const PROJECTS = [
  {
    title: "CoverPage",
    subtitle: "Digital Cover Page Generator for Academic Excellence",
    description: "CoverPage is a modern digital platform designed to simplify and automate the process of creating academic cover pages. Students input their details and the system instantly produces a polished, professional cover page — saving time and ensuring consistency.",
    features: [
      "Fast & automated cover page generation",
      "Clean, professional academic formatting",
      "User-friendly interface designed for university students",
      "Trusted by students across multiple higher learning institutions"
    ],
    image: "images/Create Coverpage Online Free – Coverpage Maker - Google Chrome 25_06_2026 12_16_05.png",
    fallback_image: "images/coverpage-mockup.jpg",
    link: "https://coverpage.co.tz"
  }
];

const TESTIMONIALS = [
  {
    quote: "CoverPage saved me hours every week. Submitting assignments has never looked this professional.",
    name: "Asha M.",
    role: "Student, UDSM"
  },
  {
    quote: "Jarvis is meticulous with networks. He resolved issues our team had postponed for weeks.",
    name: "Daniel K.",
    role: "IT Lead, Dar es Salaam"
  },
  {
    quote: "A brilliant mind with a giving heart. His tutorials made subnetting and networking click for me.",
    name: "Neema J.",
    role: "Student, DIT"
  }
];

const BLOG_POSTS = [
  // --- NETWORKING ---
  {
    id: 1,
    slug: "subnetting-without-tears",
    tag: "Networking",
    title: "Subnetting Without Tears",
    date: "May 2026",
    read_time: "7 min read",
    img: "images/banner-network.jpg",
    summary: "A CCNA-inspired walkthrough that turns subnetting from a nightmare into a five-minute calculation you can do in your head.",
    created_at: "2026-05-01",
    content: [
      { type: "paragraph", text: "Subnetting is the skill that separates network technicians from network engineers. Yet, for most students, it is the single scariest topic in the CCNA syllabus. The good news? With a few simple patterns, subnetting becomes almost mechanical." },
      { type: "heading", text: "Why subnetting matters" },
      { type: "paragraph", text: "Every device on an IP network needs a unique address, but addresses alone are not enough. We also need a way to divide a network into smaller, manageable broadcast domains. That is exactly what subnetting does." },
      { type: "heading", text: "The magic of the powers of two" },
      { type: "paragraph", text: "At its heart, subnetting is about binary. Borrowing one host bit doubles the number of networks and halves the hosts per network. Borrowing two bits gives four networks, three bits gives eight, and so on. Memorize 2, 4, 8, 16, 32, 64, 128, 256 and you already own half the exam." },
      { type: "quote", text: "Subnetting is not math. It is pattern recognition dressed up as math." },
      { type: "heading", text: "A practical example" },
      { type: "paragraph", text: "Suppose you are given 192.168.1.0/24 and asked to create four subnets. You need to borrow two bits, giving you a /26 mask. The block size in the interesting octet is 256 - 192 = 64." },
      { type: "heading", text: "My daily advice" },
      { type: "list", text: "Quick habits that make subnetting faster", items: [
        "Practice with a subnetting app for five minutes every morning.",
        "Always write the mask, block size, and network addresses before answering.",
        "Use real-world scenarios — VLANs, branch offices, wireless guest networks.",
        "Teach someone else; teaching exposes the gaps in your own understanding."
      ]}
    ]
  },
  {
    id: 2,
    slug: "demystifying-the-osi-model-and-tcp-ip-stack",
    tag: "Networking",
    title: "Demystifying the OSI Model & TCP/IP Stack",
    date: "Apr 2026",
    read_time: "8 min read",
    img: "images/banner-network.jpg",
    summary: "A practical guide to understanding how data travels across seven layers of hardware, protocols, and software.",
    created_at: "2026-04-15",
    content: [
      { type: "paragraph", text: "Understanding the OSI model is often treated like an academic exercise, but in production networking, it is your primary diagnostic map. When a server stops responding, knowing whether to check Layer 1, Layer 3, or Layer 7 saves hours of aimless troubleshooting." },
      { type: "heading", text: "Layer 1 to 3: Physical, Data Link, and Network" },
      { type: "paragraph", text: "Layer 1 handles raw bits across copper cables, fiber optics, or radio frequencies. Layer 2 introduces MAC addressing and Ethernet framing for local segment delivery. Layer 3 introduces IP routing across interconnected autonomous systems." },
      { type: "quote", text: "Troubleshoot from Layer 1 up: Is it plugged in? Can you ping the gateway? Can you resolve DNS?" },
      { type: "heading", text: "Layer 4 to 7: Transport to Application" },
      { type: "paragraph", text: "Transport protocols like TCP and UDP manage end-to-end reliability and port numbering (e.g., HTTP on 80/443, SSH on 22). Finally, application protocols like HTTP, SSH, and DNS handle user-facing payloads." },
      { type: "heading", text: "Essential CLI Diagnostics" },
      { type: "list", text: "Commands every network technician should master", items: [
        "ipconfig / ifconfig (Verify Layer 3 IP assignment & subnet mask)",
        "arp -a (Inspect Layer 2 MAC-to-IP mapping table)",
        "tracert / traceroute (Trace hop-by-hop layer 3 path to destination)",
        "nslookup / dig (Test Layer 7 DNS hostname resolution)"
      ]}
    ]
  },
  {
    id: 3,
    slug: "vlan-segmentation-and-router-on-a-stick",
    tag: "Networking",
    title: "VLAN Segmentation & Router-on-a-Stick Essentials",
    date: "Feb 2026",
    read_time: "6 min read",
    img: "images/banner-network.jpg",
    summary: "How trunking protocols and subinterfaces optimize network traffic, isolate broadcast domains, and boost security.",
    created_at: "2026-02-10",
    content: [
      { type: "paragraph", text: "Without VLANs, a single broadcast message sent by one host reaches every workstation on the physical switch. As networks grow, broadcast storms degrade bandwidth and expose sensitive traffic to eavesdropping." },
      { type: "heading", text: "Creating VLANs and 802.1Q Trunking" },
      { type: "paragraph", text: "VLANs divide a physical switch into multiple logical networks. To carry traffic for multiple VLANs across a single link between switches or routers, IEEE 802.1Q tagging injects a 4-byte VLAN identifier into Ethernet frames." },
      { type: "quote", text: "A network without segmentation is like a building without interior walls — one incident affects everyone." },
      { type: "heading", text: "Configuring Inter-VLAN Routing" },
      { type: "paragraph", text: "Hosts on different VLANs cannot communicate without a Layer 3 device. Router-on-a-Stick configures subinterfaces on a single physical router interface, each assigned to a specific VLAN tag and IP default gateway." }
    ]
  },

  // --- CYBERSECURITY ---
  {
    id: 4,
    slug: "five-habits-that-keep-you-safe-online",
    tag: "Cybersecurity",
    title: "Five Habits That Keep You Safe Online",
    date: "Apr 2026",
    read_time: "5 min read",
    img: "images/banner-cyber.jpg",
    summary: "No fancy tools required. These five everyday habits protect your digital life from the majority of modern cyberattacks.",
    created_at: "2026-04-01",
    content: [
      { type: "paragraph", text: "Cybersecurity is often painted as a world of hackers in hoodies and complex code. In reality, most breaches happen because of simple, preventable mistakes. Here are five habits that will keep you safer than most." },
      { type: "heading", text: "1. Use a password manager" },
      { type: "paragraph", text: "Reusing passwords is like using one key for every lock in your life. A password manager generates unique, strong passwords and remembers them so you do not have to." },
      { type: "heading", text: "2. Enable two-factor authentication" },
      { type: "paragraph", text: "Passwords can be stolen. A second factor — an app code, a hardware key, or a biometric check — makes stolen passwords far less useful." },
      { type: "heading", text: "3. Think before you click" },
      { type: "paragraph", text: "Phishing emails are getting smarter. Before clicking a link, check the sender address, hover to inspect the URL, and when in doubt, open the site directly." },
      { type: "heading", text: "4. Keep software updated" },
      { type: "paragraph", text: "Updates patch security holes. Enable automatic updates on your phone, laptop, and browsers." },
      { type: "heading", text: "5. Back up your data" },
      { type: "paragraph", text: "Follow the 3-2-1 rule: three copies of your data, on two different media, with one stored offsite or in the cloud." },
      { type: "quote", text: "Security is not a product; it is a process. The best firewall is a careful mind." }
    ]
  },
  {
    id: 5,
    slug: "understanding-social-engineering-and-phishing",
    tag: "Cybersecurity",
    title: "Understanding Social Engineering & Phishing Attacks",
    date: "Mar 2026",
    read_time: "7 min read",
    img: "images/banner-cyber.jpg",
    summary: "Why human psychology remains the target of modern cyberattacks and how organization-wide awareness builds true defense.",
    created_at: "2026-03-20",
    content: [
      { type: "paragraph", text: "You can spend millions on state-of-the-art firewalls and endpoint security, but a single urgent email impersonating a manager can bypass every technical barrier. Social engineering exploits trust, fear, and urgency." },
      { type: "heading", text: "Common Vectors of Attack" },
      { type: "paragraph", text: "Phishing uses deceptive emails, Spear Phishing targets specific high-value individuals with tailored pretexts, and Smishing utilizes SMS messaging. Attackers harvest open-source intelligence from social media profiles." },
      { type: "quote", text: "Cybersecurity is not just a technology problem; it is a human behavior discipline." },
      { type: "heading", text: "Red Flags to Spot Immediately" },
      { type: "list", text: "Key indicators of fraudulent messages", items: [
        "Urgent pressure demanding immediate action to prevent account suspension",
        "Mismatch between displayed sender name and actual email domain",
        "Requests to verify passwords or sensitive credentials via external links",
        "Generic greetings combined with unexpected file attachments (.exe, .scr, zip)"
      ]}
    ]
  },
  {
    id: 6,
    slug: "firewall-configurations-and-perimeter-security",
    tag: "Cybersecurity",
    title: "Firewall Configurations & Perimeter Security",
    date: "Jan 2026",
    read_time: "8 min read",
    img: "images/banner-cyber.jpg",
    summary: "Principles of packet filtering, stateful inspection, and Access Control Lists (ACLs) for campus and corporate enterprise networks.",
    created_at: "2026-01-18",
    content: [
      { type: "paragraph", text: "The network perimeter acts as the first line of defense against unauthorized external traffic. Firewalls evaluate incoming and outgoing packets against defined security rules to permit or block data." },
      { type: "heading", text: "Stateless vs. Stateful Packet Inspection" },
      { type: "paragraph", text: "Stateless packet filtering examines individual packets in isolation based on source/destination IP and port. Stateful inspection tracks the context and state of active TCP sessions, ensuring return traffic is automatically allowed only if requested." },
      { type: "quote", text: "An implicit deny rule at the end of your access list is the baseline of perimeter security." },
      { type: "heading", text: "Best Practices for Access Control Lists (ACLs)" },
      { type: "paragraph", text: "Always place specific permit rules at the top of the access control list and broad rules below. Document every rule with comments to avoid accidental exposure during routine network updates." }
    ]
  },

  // --- MOBILE ---
  {
    id: 7,
    slug: "designing-apps-users-actually-open",
    tag: "Mobile",
    title: "Designing Apps Users Actually Open",
    date: "Mar 2026",
    read_time: "6 min read",
    img: "images/banner-mobile.jpg",
    summary: "Building a great app is only half the battle. Here is how to make users want to return to it every day.",
    created_at: "2026-03-01",
    content: [
      { type: "paragraph", text: "Thousands of mobile apps are published every month, but only a handful become part of someone's daily routine. The difference is rarely the technology; it is the design. Here is what I have learned from building CoverPage." },
      { type: "heading", text: "Solve one problem clearly" },
      { type: "paragraph", text: "Users do not download apps for features. They download them to solve problems. If your app can remove a single frustration in under a minute, people will remember it." },
      { type: "heading", text: "Respect the user's time" },
      { type: "paragraph", text: "Every screen should ask for the minimum information needed. Every loading state should be short." },
      { type: "quote", text: "The best app is not the one with the most features. It is the one the user cannot imagine living without." }
    ]
  },
  {
    id: 8,
    slug: "optimizing-mobile-app-performance-and-battery",
    tag: "Mobile",
    title: "Optimizing Mobile App Performance & Battery Life",
    date: "Feb 2026",
    read_time: "6 min read",
    img: "images/banner-mobile.jpg",
    summary: "Best practices for memory management, lazy image loading, and background thread execution in modern Android development.",
    created_at: "2026-02-22",
    content: [
      { type: "paragraph", text: "A mobile app that drains battery or stutters during scrolling will be uninstalled quickly. Mobile resource constraints require developers to write efficient code that respects CPU cycles, RAM limits, and radio usage." },
      { type: "heading", text: "Offloading Heavy Computations from the UI Thread" },
      { type: "paragraph", text: "The Main (UI) thread must never perform network calls, disk I/O, or heavy mathematical operations. Using Kotlin Coroutines or background worker threads ensures the UI remains responsive at 60 FPS." },
      { type: "quote", text: "Smooth UI performance is invisible, but lag is immediately felt by every user." },
      { type: "heading", text: "Memory Management & Image Caching" },
      { type: "paragraph", text: "High-resolution images can easily cause OutOfMemory errors on lower-end devices. Employing image loading libraries like Glide or Coil ensures images are downsampled to fit device screen dimensions before rendering." }
    ]
  },
  {
    id: 9,
    slug: "offline-first-architecture-for-african-connectivity",
    tag: "Mobile",
    title: "Offline-First Architecture for African Connectivity",
    date: "Nov 2025",
    read_time: "7 min read",
    img: "images/banner-mobile.jpg",
    summary: "Designing resilient mobile applications that handle spotty internet connections seamlessly using local databases and background sync.",
    created_at: "2025-11-14",
    content: [
      { type: "paragraph", text: "In many regions across East Africa, mobile network connectivity can fluctuate. Building apps that fail when offline creates poor user experiences. An offline-first approach treats the local database as the primary source of truth." },
      { type: "heading", text: "Local Database Caching with Room & SQLite" },
      { type: "paragraph", text: "All user interactions — creating records, viewing saved data, updating preferences — write directly to local SQLite databases. The app responds instantaneously without waiting for network responses." },
      { type: "quote", text: "Design for the offline state first, and treat network connection as an enhancement." },
      { type: "heading", text: "Background Synchronization Queue" },
      { type: "paragraph", text: "When connectivity is restored, a background sync service pushes pending queued changes to the backend server and resolves data conflicts gracefully." }
    ]
  },

  // --- CAREER ---
  {
    id: 10,
    slug: "from-it-intern-to-network-professional",
    tag: "Career",
    title: "From IT Intern to Network Professional",
    date: "Feb 2026",
    read_time: "8 min read",
    img: "images/banner-server.jpg",
    summary: "Lessons from my internships at TCRA, TRA, and beyond — and how hands-on experience beats classroom theory.",
    created_at: "2026-02-01",
    content: [
      { type: "paragraph", text: "Classroom theory gives you the vocabulary, but internships give you the story. My time at the Tanzania Communications Regulatory Authority (TCRA) and Tanzania Revenue Authority (TRA) taught me more about real-world IT than any textbook could." },
      { type: "heading", text: "What TCRA taught me" },
      { type: "paragraph", text: "At TCRA, I saw how national communication infrastructure is monitored, maintained, and protected. I learned that uptime is not a feature; it is a promise." },
      { type: "heading", text: "What TRA taught me" },
      { type: "paragraph", text: "At TRA, I worked alongside IT support teams handling real users with real deadlines. The biggest lesson? People do not remember the technical fix; they remember how you treated them while fixing it." },
      { type: "quote", text: "Your degree opens the door. Your attitude and experience keep you in the room." }
    ]
  },
  {
    id: 11,
    slug: "how-to-prepare-and-pass-the-ccna-exam",
    tag: "Career",
    title: "How to Pass the CCNA Exam on Your First Attempt",
    date: "Jan 2026",
    read_time: "9 min read",
    img: "images/banner-server.jpg",
    summary: "A proven study roadmap, hands-on lab strategy, and test-day mindset learned from personal certification success.",
    created_at: "2026-01-05",
    content: [
      { type: "paragraph", text: "Earning the Cisco Certified Network Associate (CCNA 200-301) certification validates fundamental knowledge across IP networking, security, automation, and routing protocols. Preparation requires balancing theoretical study with hands-on practice." },
      { type: "heading", text: "Building a Practical Study Routine" },
      { type: "paragraph", text: "Break the exam topics into manageable study blocks. Dedicate 60% of your time to reading official guide materials and 40% to configuring topologies in Cisco Packet Tracer or GNS3." },
      { type: "quote", text: "Theory makes you understand the concept; Packet Tracer labs make you remember it under exam pressure." },
      { type: "heading", text: "Mastering Exam Lab Topologies" },
      { type: "list", text: "Key configurations you must execute without hesitation", items: [
        "VLAN creation, trunking, and native VLAN assignment",
        "IPv4 / IPv6 static routing and OSPF single-area setup",
        "Standard and Extended Access Control Lists (ACLs)",
        "WPA2 Enterprise wireless controller initial setup"
      ]}
    ]
  },
  {
    id: 12,
    slug: "lessons-from-technical-it-support-at-tcra-and-tra",
    tag: "Career",
    title: "Lessons from Technical IT Support at TCRA & TRA",
    date: "Oct 2025",
    read_time: "6 min read",
    img: "images/banner-server.jpg",
    summary: "Key insights on enterprise helpdesk management, system diagnostics, and building user trust under high-stakes corporate pressure.",
    created_at: "2025-10-12",
    content: [
      { type: "paragraph", text: "Working in IT support at government authorities like TCRA and TRA exposes you to high-volume user tickets, enterprise network infrastructure, and critical regulatory management systems." },
      { type: "heading", text: "Systematic Diagnostics Over Guesswork" },
      { type: "paragraph", text: "When a user reports 'the internet is down', avoid guessing. Start by verifying physical connectivity, checking local IP configuration, testing DNS resolution, and reviewing gateway logs." },
      { type: "quote", text: "Technical knowledge gets tickets solved; active listening and empathy turn frustrated users into appreciative colleagues." },
      { type: "heading", text: "Documentation as a Force Multiplier" },
      { type: "paragraph", text: "Documenting recurring technical solutions in an internal knowledge base allows team members to resolve incidents faster and speeds up onboarding for new IT personnel." }
    ]
  },

  // --- PROJECTS ---
  {
    id: 13,
    slug: "building-coverpage-one-student-at-a-time",
    tag: "Projects",
    title: "Building CoverPage, One Student at a Time",
    date: "Jan 2026",
    read_time: "6 min read",
    img: "images/coverpage-mockup.jpg",
    summary: "The story behind CoverPage — from a simple idea to a platform used by students in multiple universities.",
    created_at: "2026-01-01",
    content: [
      { type: "paragraph", text: "CoverPage started as a frustration. I saw students wasting time formatting academic cover pages instead of focusing on their actual work. I believed there had to be a faster, cleaner way." },
      { type: "heading", text: "The growth" },
      { type: "paragraph", text: "What began as a tool for my classmates spread to other universities. Today, CoverPage is used by students at DIT, UDSM, and beyond." },
      { type: "quote", text: "Build something that solves your own problem. If it works for you, it will probably work for others." }
    ]
  },
  {
    id: 14,
    slug: "scaling-academic-digital-platforms-in-tanzania",
    tag: "Projects",
    title: "Scaling Academic Digital Platforms in Tanzania",
    date: "Dec 2025",
    read_time: "7 min read",
    img: "images/coverpage-mockup.jpg",
    summary: "Navigating server performance, domain DNS configuration, and student feedback while expanding CoverPage across universities.",
    created_at: "2025-12-10",
    content: [
      { type: "paragraph", text: "Launching CoverPage taught me that building a functional application is only step one. Adapting the platform to serve thousands of students across DIT, UDSM, and other universities required infrastructure planning and relentless user testing." },
      { type: "heading", text: "Optimizing PDF Generation & Page Layouts" },
      { type: "paragraph", text: "Generating downloadable cover pages dynamically requires clean CSS formatting, server-side template rendering, and quick response times so students get their files in seconds." },
      { type: "quote", text: "Simplicity is the key to scaling. Remove every unnecessary step between the user and their goal." },
      { type: "heading", text: "Handling Peak Exam Traffic" },
      { type: "paragraph", text: "During university examination weeks, platform traffic spikes dramatically. Optimizing database queries, enabling static file caching, and monitoring uptime ensured 99.9% availability." }
    ]
  },
  {
    id: 15,
    slug: "building-fullstack-solutions-with-django-and-modern-frontend",
    tag: "Projects",
    title: "Building Full-Stack Solutions with Django & Modern Frontend",
    date: "Sep 2025",
    read_time: "8 min read",
    img: "images/Create Coverpage Online Free – Coverpage Maker - Google Chrome 25_06_2026 12_16_05.png",
    summary: "Architecting modular codebases, RESTful API endpoints, and responsive user interfaces for modern web application deployment.",
    created_at: "2025-09-25",
    content: [
      { type: "paragraph", text: "Full-stack development bridges backend logic with intuitive client interfaces. Combining Python Django for robust data modeling and REST APIs with lightweight frontend components delivers speed and maintainability." },
      { type: "heading", text: "Designing Clean RESTful APIs" },
      { type: "paragraph", text: "Structure API endpoints logically with proper HTTP status codes, JSON payload formats, and authentication middleware to support web and mobile clients simultaneously." },
      { type: "quote", text: "Clean architecture is not about writing more code; it is about making future modifications effortless." },
      { type: "heading", text: "Deployment & CI/CD Workflows" },
      { type: "paragraph", text: "Automating deployment scripts and static file collection ensures smooth updates without downtime for active platform users." }
    ]
  },

  // --- MINDSET ---
  {
    id: 16,
    slug: "manifestation-and-the-tech-journey",
    tag: "Mindset",
    title: "Manifestation and the Tech Journey",
    date: "Dec 2025",
    read_time: "4 min read",
    img: "images/hero-portrait.jpg",
    summary: "Why patience, preparation, and trust in the process matter more than chasing every opportunity.",
    created_at: "2025-12-01",
    content: [
      { type: "paragraph", text: "In the tech world, it is easy to feel like you are always behind. New frameworks, new certifications, new opportunities. The pressure to chase everything can be overwhelming." },
      { type: "heading", text: "Stop chasing, start becoming" },
      { type: "paragraph", text: "Manifestation is not magic. It is the quiet work of becoming ready for what you want. If you want better opportunities, build better skills." },
      { type: "quote", text: "The thing happens at the point you stop chasing it." }
    ]
  },
  {
    id: 17,
    slug: "embracing-continuous-learning-in-a-fastpaced-industry",
    tag: "Mindset",
    title: "Embracing Continuous Learning in Tech",
    date: "Nov 2025",
    read_time: "5 min read",
    img: "images/hero-portrait.jpg",
    summary: "Overcoming technical burnout and developing a sustainable daily habit of acquiring new skills in a rapidly evolving industry.",
    created_at: "2025-11-05",
    content: [
      { type: "paragraph", text: "The technology landscape moves at relentless speed. Frameworks change, new cloud tools emerge, and network standards evolve. Surviving and thriving requires making learning a daily discipline." },
      { type: "heading", text: "The 30-Minute Daily Skill Habit" },
      { type: "paragraph", text: "You do not need 5 hours a day to master a skill. Setting aside 30 minutes every morning to read documentation, complete a lab, or write code creates compound growth over months." },
      { type: "quote", text: "Consistency beats intensity every time. Small daily habits compound into professional mastery." },
      { type: "heading", text: "Managing Imposter Syndrome" },
      { type: "paragraph", text: "Every developer and network engineer feels overwhelmed at times. Acknowledge that not knowing everything is normal; what matters is your curiosity and problem-solving method." }
    ]
  },
  {
    id: 18,
    slug: "problem-solving-under-pressure-the-engineers-mindset",
    tag: "Mindset",
    title: "Problem Solving Under Pressure: The Engineer's Mindset",
    date: "Aug 2025",
    read_time: "6 min read",
    img: "images/hero-portrait.jpg",
    summary: "Breaking down complex server outages and network issues into logical troubleshooting steps without panic.",
    created_at: "2025-08-18",
    content: [
      { type: "paragraph", text: "When a critical server goes offline or a core router drops packets, pressure mounts quickly. Panic impairs judgment. True engineering skill is shown in maintaining calm, structured problem-solving." },
      { type: "heading", text: "Isolate the Problem Domain" },
      { type: "paragraph", text: "Divide the complex system into smaller subsystems. Is the failure occurring at the database level, the application code, the local switch, or the ISP link? Eliminate variables methodically." },
      { type: "quote", text: "In a crisis, slow down to speed up. A structured 5-minute diagnosis saves hours of random guessing." },
      { type: "heading", text: "Post-Incident Reviews & Prevention" },
      { type: "paragraph", text: "Once service is restored, conduct a blameless post-incident review. Document what broke, why it broke, and implement permanent preventive measures to ensure it never happens again." }
    ]
  }
];

const TAGS = ['All', 'Networking', 'Cybersecurity', 'Mobile', 'Career', 'Projects', 'Mindset'];
