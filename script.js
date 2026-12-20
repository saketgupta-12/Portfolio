const DATA = {
  projects: [
    {
      name: "Valentrix",
      link: "https://valentrix-1.onrender.com/",
      summary: "Real-time messaging and video calling in one platform.",
      details: ["Built REST APIs and secure authentication across 8+ modules.", "Integrated Stream SDK."],
      tech: ["React", "Node.js", "Express", "MongoDB", "Stream SDK"]
    },
    {
      name: "Dominion",
      link: "https://github.com/saketgupta-12/dominion",
      summary: "An MCQ contest platform with role-based access and automated contest flows.",
      details: ["Processed jobs with BullMQ and Redis.", "Added live WebSocket leaderboards."],
      tech: ["Node.js", "Express.js", "MongoDB", "Redis", "BullMQ", "WebSockets"]
    }
  ],
  experience: [
    { role: "Software Development Engineer Intern", company: "Cognitiev", date: "Apr 2026 — Dec 2026", description: "Developed AI voice agents for business communication using Node.js, WebSockets, Vobiz APIs, and Azure OpenAI Realtime. Implemented bidirectional audio streaming, call orchestration, and conversational workflows.", tech: ["Node.js", "WebSockets", "Vobiz", "Azure OpenAI Realtime"] },
    { role: "Full Stack Developer Intern", company: "NPTEL", date: "Jan 2026 — Mar 2026", description: "Built full-stack applications with MongoDB, Express, React, and Node.js. Developed backend APIs and features, using Docker for containerization and deployment.", tech: ["MongoDB", "Express", "React", "Node.js", "Docker"] },
    { role: "AWS Internship Mentor", company: "Ingenious-Tech-World", date: "Jun 2025 — Jul 2025", description: "Mentored students on AWS, cloud deployment, and architecture; helped with infrastructure setup and debugging.", tech: ["AWS", "Cloud", "Architecture"] }
  ],
  skills: ["Java", "JavaScript", "TypeScript", "Python", "C", "HTML", "CSS", "React", "Node.js", "Express.js", "Tailwind CSS", "Git", "GitHub", "Docker", "AWS", "Postman", "BullMQ", "Redis", "PostgreSQL", "MySQL", "MongoDB", "Data Structures and Algorithms", "OOP", "DBMS", "Operating Systems", "REST APIs"],
  education: [
    { school: "Silicon University", degree: "B.Tech in Computer Science and Engineering", location: "Bhubaneswar, Odisha", score: "", date: "2023 — Present" },
    { school: "Creane Memorial High School", degree: "Class XII", location: "Gaya, Bihar", score: "90.2%", date: "2023" },
    { school: "Creane Memorial High School", degree: "Class X", location: "Gaya, Bihar", score: "93.4%", date: "2021" }
  ],
  certifications: [
    { provider: "HackerRank", items: ["Java Certificate — OOP, core Java, problem solving", "SQL Certificate — queries, joins, database concepts"] },
    { provider: "NPTEL", items: ["Understanding Incubation and Entrepreneurship — Elite + Gold (91%)", "The Joy of Computing Using Python — Elite + Gold (97%)"] }
  ]
};

const byId = (id) => document.getElementById(id);
const escapeHtml = (text) => String(text).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]));

byId("project-list").innerHTML = DATA.projects.map((project, index) => `
  <article class="project-card">
    <div class="project-card-top"><span class="project-index">PROJECT / 0${index + 1}</span><a class="project-open" href="${escapeHtml(project.link)}" target="_blank" rel="noopener noreferrer" aria-label="Open ${escapeHtml(project.name)}">↗</a></div>
    <h3>${escapeHtml(project.name)}</h3><p>${escapeHtml(project.summary)}</p>
    <ul class="project-details">${project.details.map((detail) => `<li>${escapeHtml(detail)}</li>`).join("")}</ul>
    <div class="tag-row">${project.tech.map((tag) => `<span class="tag">${escapeHtml(tag)}</span>`).join("")}</div>
  </article>`).join("");

byId("experience-list").innerHTML = DATA.experience.map((job) => `
  <article class="experience-row"><div class="experience-date">${escapeHtml(job.date)}</div><div><h3 class="experience-role">${escapeHtml(job.role)}</h3><div class="experience-company">${escapeHtml(job.company)}</div><p class="experience-description">${escapeHtml(job.description)}</p></div><div class="experience-tags">${job.tech.map((tag) => `<span class="tag">${escapeHtml(tag)}</span>`).join("")}</div></article>`).join("");

byId("skills-list").innerHTML = DATA.skills.map((skill) => `<span class="tag">${escapeHtml(skill)}</span>`).join("");
byId("education-list").innerHTML = DATA.education.map((item) => `
  <article class="education-item"><div class="education-meta"><div><h3>${escapeHtml(item.school)}</h3><div class="education-degree">${escapeHtml(item.degree)}</div></div><span class="education-date">${escapeHtml(item.date)}</span></div><div class="education-detail">${escapeHtml(item.location)}${item.score ? ` · <strong>${escapeHtml(item.score)}</strong>` : ""}</div></article>`).join("");
byId("certification-list").innerHTML = DATA.certifications.map((group) => `
  <article class="cert-item"><div class="cert-provider">${escapeHtml(group.provider)}</div><ul class="cert-list">${group.items.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul></article>`).join("");

const themeToggle = byId("theme-toggle");
const savedTheme = localStorage.getItem("theme");
if (savedTheme === "dark" || (!savedTheme && window.matchMedia("(prefers-color-scheme: dark)").matches)) document.documentElement.classList.add("dark");
themeToggle.addEventListener("click", () => {
  document.documentElement.classList.toggle("dark");
  localStorage.setItem("theme", document.documentElement.classList.contains("dark") ? "dark" : "light");
});

const plotCanvas = byId("function-plot");
const plotContext = plotCanvas.getContext("2d");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let plotTime = 0;
let animationFrame = 0;

function drawPlot() {
  const bounds = plotCanvas.getBoundingClientRect();
  const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
  const width = Math.max(1, bounds.width);
  const height = Math.max(1, bounds.height);
  const renderWidth = Math.round(width * pixelRatio);
  const renderHeight = Math.round(height * pixelRatio);
  if (plotCanvas.width !== renderWidth || plotCanvas.height !== renderHeight) {
    plotCanvas.width = renderWidth;
    plotCanvas.height = renderHeight;
  }
  plotContext.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
  plotContext.clearRect(0, 0, width, height);

  const styles = getComputedStyle(document.documentElement);
  const gridColor = styles.getPropertyValue("--line").trim();
  const curveColor = styles.getPropertyValue("--green").trim();
  const centerY = height * 0.53;
  const amplitude = height * 0.31;

  plotContext.lineWidth = 1;
  plotContext.strokeStyle = gridColor;
  plotContext.setLineDash([2, 5]);
  for (let i = 0; i <= 4; i += 1) {
    const x = (width * i) / 4;
    plotContext.beginPath();
    plotContext.moveTo(x, 0);
    plotContext.lineTo(x, height);
    plotContext.stroke();
  }
  plotContext.setLineDash([]);
  plotContext.beginPath();
  plotContext.moveTo(0, centerY);
  plotContext.lineTo(width, centerY);
  plotContext.stroke();

  plotContext.beginPath();
  for (let px = 0; px <= width; px += 1) {
    const x = (px / width) * Math.PI * 4 - Math.PI * 2;
    const y = Math.sin(x) + 0.35 * Math.sin(2 * x + plotTime);
    const py = centerY - (y / 1.35) * amplitude;
    if (px === 0) plotContext.moveTo(px, py);
    else plotContext.lineTo(px, py);
  }
  plotContext.lineWidth = 2.2;
  plotContext.lineJoin = "round";
  plotContext.lineCap = "round";
  plotContext.strokeStyle = curveColor;
  plotContext.stroke();

  byId("function-time").textContent = `t = ${plotTime.toFixed(2)}`;
  if (!reducedMotion) {
    plotTime += 0.018;
    animationFrame = window.requestAnimationFrame(drawPlot);
  }
}

const plotObserver = new IntersectionObserver(([entry]) => {
  if (entry.isIntersecting) {
    drawPlot();
  } else if (animationFrame) {
    window.cancelAnimationFrame(animationFrame);
    animationFrame = 0;
  }
}, { threshold: 0.15 });
plotObserver.observe(plotCanvas);
window.addEventListener("resize", () => {
  if (plotCanvas.getBoundingClientRect().width && (reducedMotion || animationFrame)) drawPlot();
}, { passive: true });

const scrollCanvas = byId("scroll-curve");
const scrollContext = scrollCanvas.getContext("2d");
const scrollFormula = byId("scroll-formula");
const scrollProgress = byId("scroll-progress");
const scrollMath = byId("scroll-math");
let scrollFrame = 0;

function renderScrollMath() {
  scrollFrame = 0;
  const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  const progress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
  const bounds = scrollCanvas.getBoundingClientRect();
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  const width = bounds.width;
  const height = bounds.height;
  scrollCanvas.width = Math.max(1, Math.round(width * ratio));
  scrollCanvas.height = Math.max(1, Math.round(height * ratio));
  scrollContext.setTransform(ratio, 0, 0, ratio, 0, 0);
  scrollContext.clearRect(0, 0, width, height);

  let formula;
  let curve;
  if (progress < 0.28) {
    formula = "f(x) = sin(x)";
    curve = (x) => Math.sin(x * Math.PI * 2);
  } else if (progress < 0.52) {
    formula = "g(x) = x²";
    curve = (x) => x * x * 2 - 1;
  } else if (progress < 0.76) {
    formula = "h(x) = cos(x)";
    curve = (x) => Math.cos(x * Math.PI * 2);
  } else {
    formula = "r(x) = e^(−|x|)";
    curve = (x) => Math.exp(-Math.abs(x) * 3) * 2 - 1;
  }

  const line = getComputedStyle(document.documentElement).getPropertyValue("--green").trim();
  scrollContext.strokeStyle = line;
  scrollContext.lineWidth = 1.7;
  scrollContext.beginPath();
  for (let px = 0; px <= width; px += 1) {
    const normalized = (px / Math.max(1, width)) * 2 - 1;
    const py = height / 2 - curve(normalized) * height * 0.35;
    if (px === 0) scrollContext.moveTo(px, py);
    else scrollContext.lineTo(px, py);
  }
  scrollContext.stroke();

  const markerX = width * progress;
  const normalizedMarker = progress * 2 - 1;
  const markerY = height / 2 - curve(normalizedMarker) * height * 0.35;
  scrollContext.fillStyle = line;
  scrollContext.beginPath();
  scrollContext.arc(markerX, markerY, 2.8, 0, Math.PI * 2);
  scrollContext.fill();

  scrollFormula.textContent = formula;
  scrollProgress.textContent = `${Math.round(progress * 100)}%`;
  scrollMath.classList.toggle("is-active", window.scrollY > 160);
}

window.addEventListener("scroll", () => {
  if (!scrollFrame) scrollFrame = window.requestAnimationFrame(renderScrollMath);
}, { passive: true });
window.addEventListener("resize", () => {
  if (!scrollFrame) scrollFrame = window.requestAnimationFrame(renderScrollMath);
}, { passive: true });
renderScrollMath();

async function updateVisitorCount() {
  const count = byId("visitor-count");
  try {
    const response = await fetch("https://counterapi.com/api/saketgupta-portfolio/view/profile-visits?startNumber=80", { cache: "no-store" });
    if (!response.ok) throw new Error("Visitor counter unavailable");
    const result = await response.json();
    if (Number.isFinite(Number(result.value))) count.textContent = Number(result.value).toLocaleString();
  } catch {
    // Keep the requested starting value visible if the public counter cannot be reached.
  }
}

updateVisitorCount();
