const phrases = [
  "cache-aware C++ hot paths",
  "multicast market-data recovery",
  "options risk and volatility surfaces",
  "Linux kernel-adjacent performance",
  "p99 and p999 latency discipline"
];

const experiences = [
  {
    company: "Sprouts AI",
    role: "Software Engineer (Low-Latency Backend & Data Systems)",
    location: "Chicago, IL",
    period: "Mar 2025 - Present",
    bullets: [
      "Served 500K+ daily API requests with critical endpoints held under 200ms p95, measured by production SLO dashboards, by designing low-latency backend services and event-driven pipelines on Linux for client TradeStation's electronic trading platform, minimizing serialization overhead and controlling tail latency.",
      "Enabled real-time scenario and sensitivity analytics for TradeStation trading workflows, measured by analysis turnaround under production traffic, by building scalable pipelines applying options-risk concepts (Delta, Gamma, Vega, Theta, implied/realized volatility, volatility surfaces) to sensitivity calculations and monitoring.",
      "Reduced incident investigation time ~45%, measured by mean time to resolution, by integrating OpenTelemetry distributed tracing, structured logging, and dashboards across asynchronous, concurrent processing workflows in production.",
      "Cut release cycle time 40%, measured by deployment lead time, by automating build, latency-regression, and deployment pipelines with Python and Bash scripting integrated into Git-based CI/CD, protecting latency-critical production paths."
    ]
  },
  {
    company: "Resilience Inc",
    role: "Software Engineer (C++ / Hardware-Integrated Systems)",
    location: "Chicago, IL",
    period: "Aug 2023 - Mar 2025",
    bullets: [
      "Delivered deterministic execution and fixed-latency data processing for client Sierra Chart's real-time trading and charting platform, measured by end-to-end validation suites, by engineering production-grade, hardware-integrated C++ systems at the hardware/software boundary under strict performance constraints.",
      "Ensured consistent behavior of real-time market-data handling under noisy inputs and edge cases, measured by production defect rates, by designing integration, testing, and validation workflows for performance-sensitive trading-platform logic using hardware/software co-design principles.",
      "Reclaimed CPU headroom on hot paths, measured by perf and flame graphs, by applying hardware-aware optimization across CPU caches, memory, and interrupt handling, informed by systems programming and computer architecture.",
      "Coordinated multi-developer releases across Git, SVN, and Mercurial repositories, measured by rollback and audit traceability, through disciplined branching, merging, and patch review before deployment in legacy and modern codebases."
    ]
  },
  {
    company: "Tata Steel",
    role: "Software Engineer (C++ / Systems & Hardware)",
    location: "",
    period: "Apr 2018 - Aug 2023",
    bullets: [
      "Delivered deterministic sub-millisecond response times, measured by real-time SLA monitoring, by building high-throughput, high-availability C++ systems on Linux that processed multicast market and telemetry data using multi-threaded scheduling and cache-aware tuning.",
      "Enabled real-time hardware integration with zero kernel panics in production, measured by uptime reports, by programming Linux character device drivers and kernel modules in C/C++, applying in-depth Linux kernel knowledge and hardware-level design.",
      "Improved service throughput 3x, measured by load benchmarks, by migrating performance-critical Java services into concurrent, object-oriented C++ with algorithmic optimization of hot paths.",
      "Eliminated ~60% of manual operations effort, measured by ticket volume, by automating monitoring, deployment, and data workflows with Python and Bash scripting across TCP/IP-networked Linux fleets.",
      "Sustained 99.9% infrastructure uptime, measured by availability reports, by leading and mentoring a 10+ engineer team and hardening network protocols (TCP/IP, OSPF/BGP) and Linux systems."
    ]
  }
];

const projects = [
  {
    title: "CME MDP 3.0 Multicast Feed Handler",
    category: ["trading", "systems"],
    summary: "Low-latency C++ feed handler for multicast UDP parsing, SBE decoding, order-book reconstruction, and TCP replay recovery.",
    tags: ["C++", "SBE", "Market Data"],
    source: "https://github.com/devthedevil/CME-Multicast-Market-Data-Feed-Handler-C-",
    demo: "https://github.com/devthedevil/CME-Multicast-Market-Data-Feed-Handler-C-"
  },
  {
    title: "TradeSentinel",
    category: ["trading", "ai", "cloud"],
    summary: "Market intelligence and trade-monitoring web product with a deployed demo.",
    tags: ["Markets", "AI", "Web"],
    source: "https://github.com/devthedevil/tradesentinel",
    demo: "https://tradesentinel.vercel.app/"
  },
  {
    title: "Real-time Stock Market Analysis Pipeline",
    category: ["trading", "cloud"],
    summary: "Streaming-style market data analytics pipeline for real-time signal and dashboard workflows.",
    tags: ["Streaming", "Data", "Analytics"],
    source: "https://github.com/devthedevil/Realtime-Stock-Market-Analysis",
    demo: "https://github.com/devthedevil/Realtime-Stock-Market-Analysis"
  },
  {
    title: "Oxide HV",
    category: ["systems"],
    summary: "Rust systems project exploring hypervisor concepts and low-level machine boundaries.",
    tags: ["Rust", "Virtualization", "Systems"],
    source: "https://github.com/devthedevil/oxide-hv",
    demo: "https://oxide-hv.vercel.app/"
  },
  {
    title: "Experimental Operating System",
    category: ["systems"],
    summary: "Operating-system project covering kernel, scheduling, process, and memory-management concepts.",
    tags: ["OS", "Kernel", "Systems"],
    source: "https://github.com/devthedevil/EXPOS",
    demo: "https://github.com/devthedevil/EXPOS"
  },
  {
    title: "Character Device Driver",
    category: ["systems"],
    summary: "Linux character device driver implementation with kernel-mode synchronization and deterministic I/O practice.",
    tags: ["Linux", "Kernel", "C"],
    source: "https://github.com/devthedevil/Character-Device-Driver",
    demo: "https://github.com/devthedevil/Character-Device-Driver"
  },
  {
    title: "16-Bit RISC Processor",
    category: ["systems"],
    summary: "Hardware lab project implementing a compact processor architecture.",
    tags: ["Hardware", "RISC", "Architecture"],
    source: "https://github.com/devthedevil/Hardware-lab",
    demo: "https://github.com/devthedevil/Hardware-lab"
  },
  {
    title: "Movie Recommendation Research",
    category: ["ai"],
    summary: "IEEE-published recommendation-system study using feature engineering and an improved error function.",
    tags: ["IEEE", "ML", "Research"],
    source: "https://github.com/devthedevil/Comparative-Study-of-Movie-Recommendation-System/blob/main/Netflix_Movie.ipynb",
    demo: "https://ieeexplore.ieee.org/document/10094480",
    extra: [{ label: "Certificate", url: "https://drive.google.com/file/d/1rayr6Cht6quyLUJOXWOAcBi_rxQp2Ol0/view" }]
  },
  {
    title: "AI Search Agent with Grounding",
    category: ["ai"],
    summary: "LangChain search chatbot with orchestration, function calling, real-time grounding, and retrieval evaluation.",
    tags: ["LangChain", "Search", "RAG"],
    source: "https://github.com/devthedevil/LangChain-Chat-with-Search",
    demo: "https://github.com/devthedevil/LangChain-Chat-with-Search"
  },
  {
    title: "AskMyStore",
    category: ["ai", "cloud"],
    summary: "LangGraph orchestration application for store-oriented question answering and workflow automation.",
    tags: ["LangGraph", "Agents", "Web"],
    source: "https://github.com/devthedevil/AskMyStore",
    demo: "https://ask-my-store.vercel.app/"
  },
  {
    title: "AgentFlow",
    category: ["ai"],
    summary: "Agent orchestration project using OpenAI agent patterns and structured flow design.",
    tags: ["Agents", "OpenAI", "Orchestration"],
    source: "https://github.com/devthedevil/openAI-Agent-SDK",
    demo: "https://github.com/devthedevil/openAI-Agent-SDK"
  },
  {
    title: "MCP",
    category: ["ai", "systems"],
    summary: "Model Context Protocol project focused on tool-oriented AI integration.",
    tags: ["MCP", "Tools", "AI"],
    source: "https://github.com/devthedevil/MCP",
    demo: "https://github.com/devthedevil/MCP"
  },
  {
    title: "Voting App on Kubernetes",
    category: ["cloud"],
    summary: "Kubernetes deployment project for container orchestration and multi-service delivery.",
    tags: ["Kubernetes", "Docker", "DevOps"],
    source: "https://github.com/devthedevil/Kubernetes-K8",
    demo: "https://github.com/devthedevil/Kubernetes-K8"
  },
  {
    title: "Strangers",
    category: ["apps"],
    summary: "React application with a deployed Vercel front end.",
    tags: ["React", "Frontend", "Vercel"],
    source: "https://github.com/devthedevil/Strangers",
    demo: "https://strangers-react.vercel.app/"
  },
  {
    title: "HireLoop",
    category: ["apps", "ai"],
    summary: "Hiring workflow project connected to recruiting operations and candidate-flow product design.",
    tags: ["Workflow", "Recruiting", "Web"],
    source: "https://github.com/devthedevil/hireloop",
    demo: "https://github.com/devthedevil/hireloop"
  },
  {
    title: "Pitch Perfect",
    category: ["apps"],
    summary: "iOS application focused on audio recording, playback, and transformation workflows.",
    tags: ["iOS", "Audio", "Mobile"],
    source: "https://github.com/devthedevil/Pitch_Perfect",
    demo: "https://github.com/devthedevil/Pitch_Perfect"
  },
  {
    title: "Tic Tac Toe Android App",
    category: ["apps"],
    summary: "Native Android game project with mobile UI and state-management practice.",
    tags: ["Android", "Game", "Mobile"],
    source: "https://github.com/devthedevil/TicTacToe-Game",
    demo: "https://github.com/devthedevil/TicTacToe-Game"
  }
];

const typedText = document.querySelector("#typed-text");
let phraseIndex = 0;
let charIndex = 0;
let deleting = false;

function tickTyping() {
  const phrase = phrases[phraseIndex];
  typedText.textContent = phrase.slice(0, charIndex);

  if (!deleting && charIndex < phrase.length) {
    charIndex += 1;
    setTimeout(tickTyping, 56);
    return;
  }

  if (!deleting && charIndex === phrase.length) {
    deleting = true;
    setTimeout(tickTyping, 1250);
    return;
  }

  if (deleting && charIndex > 0) {
    charIndex -= 1;
    setTimeout(tickTyping, 30);
    return;
  }

  deleting = false;
  phraseIndex = (phraseIndex + 1) % phrases.length;
  setTimeout(tickTyping, 260);
}

function renderExperience() {
  const host = document.querySelector("#experience-list");
  host.innerHTML = experiences
    .map(
      (item) => `
        <article class="experience-card reveal">
          <div class="experience-meta">
            <p>${item.period}</p>
            <h3>${item.company}</h3>
            <span>${item.role}</span>
            ${item.location ? `<span>${item.location}</span>` : ""}
          </div>
          <ul>${item.bullets.map((bullet) => `<li>${bullet}</li>`).join("")}</ul>
        </article>
      `
    )
    .join("");
}

function linkMarkup(project) {
  const links = [
    `<a href="${project.source}" target="_blank" rel="noreferrer">Source</a>`,
    `<a href="${project.demo}" target="_blank" rel="noreferrer">Demo</a>`
  ];

  if (project.extra) {
    project.extra.forEach((link) => {
      links.push(`<a href="${link.url}" target="_blank" rel="noreferrer">${link.label}</a>`);
    });
  }

  return links.join("");
}

function renderProjects(filter = "all") {
  const host = document.querySelector("#project-grid");
  const filtered = filter === "all" ? projects : projects.filter((project) => project.category.includes(filter));
  host.innerHTML = filtered
    .map(
      (project) => `
        <article class="project-card reveal visible">
          <h3>${project.title}</h3>
          <p>${project.summary}</p>
          <div class="tag-row">${project.tags.map((tag) => `<span class="tag">${tag}</span>`).join("")}</div>
          <div class="project-links">${linkMarkup(project)}</div>
        </article>
      `
    )
    .join("");
}

function setupFilters() {
  document.querySelectorAll(".filter").forEach((button) => {
    button.addEventListener("click", () => {
      document.querySelectorAll(".filter").forEach((item) => item.classList.remove("active"));
      button.classList.add("active");
      renderProjects(button.dataset.filter);
    });
  });
}

function revealOnScroll() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14 }
  );

  document.querySelectorAll(".reveal").forEach((item) => observer.observe(item));
}

function animateCounters() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const element = entry.target;
        const target = Number(element.dataset.count);
        const decimal = String(target).includes(".");
        const start = performance.now();

        function frame(now) {
          const progress = Math.min((now - start) / 1050, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          const value = target * eased;
          element.textContent = decimal ? value.toFixed(1) : Math.round(value);
          if (progress < 1) requestAnimationFrame(frame);
        }

        requestAnimationFrame(frame);
        observer.unobserve(element);
      });
    },
    { threshold: 0.6 }
  );

  document.querySelectorAll("[data-count]").forEach((item) => observer.observe(item));
}

function setupHeroParallax() {
  const visual = document.querySelector("#hero-visual");
  if (!visual) return;

  visual.addEventListener("mousemove", (event) => {
    const rect = visual.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width - 0.5) * 12;
    const y = ((event.clientY - rect.top) / rect.height - 0.5) * 12;
    visual.style.setProperty("--image-x", `${x}px`);
    visual.style.setProperty("--image-y", `${y}px`);
  });

  visual.addEventListener("mouseleave", () => {
    visual.style.setProperty("--image-x", "0px");
    visual.style.setProperty("--image-y", "0px");
  });
}

function setupLatencyCanvas() {
  const canvas = document.querySelector("#latency-canvas");
  const ctx = canvas.getContext("2d");
  const packets = [];
  const packetCount = 84;

  function resize() {
    canvas.width = window.innerWidth * window.devicePixelRatio;
    canvas.height = window.innerHeight * window.devicePixelRatio;
    canvas.style.width = `${window.innerWidth}px`;
    canvas.style.height = `${window.innerHeight}px`;
    ctx.setTransform(window.devicePixelRatio, 0, 0, window.devicePixelRatio, 0, 0);
  }

  function seed() {
    packets.length = 0;
    for (let index = 0; index < packetCount; index += 1) {
      packets.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        speed: 0.5 + Math.random() * 1.7,
        lane: Math.floor(Math.random() * 8),
        size: 1 + Math.random() * 2.4,
        hue: index % 4 === 0 ? "amber" : index % 3 === 0 ? "green" : "cyan"
      });
    }
  }

  function color(packet, alpha) {
    if (packet.hue === "amber") return `rgba(247, 185, 77, ${alpha})`;
    if (packet.hue === "green") return `rgba(131, 243, 111, ${alpha})`;
    return `rgba(50, 216, 255, ${alpha})`;
  }

  function draw() {
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    packets.forEach((packet) => {
      packet.x += packet.speed;
      packet.y += Math.sin((packet.x + packet.lane * 80) * 0.008) * 0.18;

      if (packet.x > window.innerWidth + 40) {
        packet.x = -40;
        packet.y = Math.random() * window.innerHeight;
      }

      ctx.beginPath();
      ctx.arc(packet.x, packet.y, packet.size, 0, Math.PI * 2);
      ctx.fillStyle = color(packet, 0.58);
      ctx.fill();

      ctx.beginPath();
      ctx.moveTo(packet.x - 34, packet.y);
      ctx.lineTo(packet.x - 4, packet.y);
      ctx.strokeStyle = color(packet, 0.18);
      ctx.lineWidth = 1;
      ctx.stroke();
    });

    requestAnimationFrame(draw);
  }

  resize();
  seed();
  draw();
  window.addEventListener("resize", () => {
    resize();
    seed();
  });
}

renderExperience();
renderProjects();
setupFilters();
revealOnScroll();
animateCounters();
setupHeroParallax();
setupLatencyCanvas();
tickTyping();
