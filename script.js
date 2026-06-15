// ============================================================
// DATA - All resume content in one place
// ============================================================

const DATA = {
  projects: [
    {
      name: "Valentrix",
      link: "https://valentrix-1.onrender.com/",
      tech: ["React", "Node.js", "Express", "MongoDB", "Stream SDK"],
      description: "A real-time communication platform integrating messaging and video interactions through a unified experience.",
      bullets: [
        "Implemented secure authentication, state management, and responsive interfaces across 8+ application modules.",
        "Built real-time messaging with Stream SDK and video call integration for seamless communication."
      ]
    },
    {
      name: "Dominion",
      link: "https://github.com/saketgupta-12/dominion",
      tech: ["Node.js", "Express.js", "MongoDB", "WebSockets"],
      description: "A contest platform supporting contest creation, participation, and automated scoring workflows.",
      bullets: [
        "Enabled live leaderboard updates in under 200ms with WebSocket-powered real-time sync.",
        "Built secure role-based access control for 3 user roles with granular permissions."
      ]
    }
  ],

  experience: [
    {
      role: "Software Development Engineer Intern",
      company: "Cognitiev",
      date: "April 2026 - Present",
      tech: ["AI", "Voice Automation", "Backend"],
      bullets: [
        "Building AI-powered voice automation solutions for automated business communication and conversational interactions.",
        "Developing scalable backend systems for call orchestration and workflow automation in production environments."
      ]
    },
    {
      role: "Full Stack Developer Intern",
      company: "NPTEL",
      date: "Jan 2026 - March 2026",
      tech: ["Full-Stack", "Backend", "Data Workflows"],
      bullets: [
        "Developed full-stack web applications and backend services for academic and research-driven use cases.",
        "Delivered scalable features and optimized data workflows, improving application reliability and overall performance."
      ]
    },
    {
      role: "AWS Internship Mentor",
      company: "Ingenious-Tech-World",
      date: "June 2025 - July 2025",
      tech: ["AWS", "Cloud", "Architecture"],
      bullets: [
        "Mentored 60+ students on cloud deployment, architecture design, and AWS services during internship projects.",
        "Provided technical guidance on infrastructure setup, debugging, and deployment best practices to improve project reliability."
      ]
    }
  ],

  skills: [
    {
      category: "Languages",
      items: ["Java", "Python", "C", "JavaScript", "TypeScript", "HTML", "CSS"]
    },
    {
      category: "Frameworks & Libraries",
      items: ["React", "Node.js", "Express", "Tailwind CSS"]
    },
    {
      category: "Tools & Platforms",
      items: ["Git", "GitHub", "Docker", "AWS", "Postman", "VS Code", "Jupyter Notebook", "AI Agents"]
    },
    {
      category: "Databases",
      items: ["PostgreSQL", "MySQL", "MongoDB"]
    },
    {
      category: "Concepts",
      items: ["Data Structures & Algorithms", "OOP", "REST APIs", "Artificial Intelligence"]
    }
  ],

  education: [
    {
      school: "Silicon University",
      location: "Bhubaneswar, Odisha",
      degree: "B.Tech in Computer Science and Engineering",
      score: "CGPA: 9.34",
      date: "2023 - Present"
    },
    {
      school: "Creane Memorial High School",
      location: "Gaya, Bihar",
      degree: "Class XII",
      score: "Percentage: 90.2%",
      date: "2023"
    },
    {
      school: "Creane Memorial High School",
      location: "Gaya, Bihar",
      degree: "Class X",
      score: "Percentage: 93.4%",
      date: "2021"
    }
  ],

  certifications: [
    {
      provider: "HackerRank",
      items: [
        "Java Certificate - OOP, core Java, and problem solving",
        "SQL Certificate - SQL queries, joins, and database concepts"
      ]
    },
    {
      provider: "NPTEL",
      items: [
        "Understanding Incubation and Entrepreneurship - Elite + Gold (91%)",
        "The Joy of Computing Using Python - Elite + Gold (97%)"
      ]
    }
  ]
};


// ============================================================
// THEME TOGGLE
// ============================================================

(function initTheme() {
  const saved = localStorage.getItem("theme");
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  const theme = saved || (prefersDark ? "dark" : "light");

  if (theme === "dark") {
    document.documentElement.classList.add("dark");
  } else {
    document.documentElement.classList.remove("dark");
  }
  localStorage.setItem("theme", theme);
  updateThemeIcon();
})();

function updateThemeIcon() {
  const isDark = document.documentElement.classList.contains("dark");
  const sun = document.getElementById("icon-sun");
  const moon = document.getElementById("icon-moon");
  if (sun && moon) {
    sun.style.display = isDark ? "none" : "block";
    moon.style.display = isDark ? "block" : "none";
  }
}

document.getElementById("theme-toggle")?.addEventListener("click", () => {
  document.documentElement.classList.toggle("dark");
  const isDark = document.documentElement.classList.contains("dark");
  localStorage.setItem("theme", isDark ? "dark" : "light");
  updateThemeIcon();
});


// ============================================================
// RENDER FUNCTIONS
// ============================================================

function renderProjects(containerId) {
  const list = document.getElementById(containerId);
  if (!list) return;

  list.innerHTML = DATA.projects.map(p => `
    <li class="project-item">
      <div class="project-header">
        <a href="${p.link}" class="project-name" target="_blank" rel="noopener noreferrer">${p.name}</a>
        <div class="project-tech">
          ${p.tech.map(t => `<span class="tech-tag">${t}</span>`).join("")}
        </div>
      </div>
      <p class="project-description">${p.description}</p>
      <ul class="project-bullets">
        ${p.bullets.map(b => `<li>${b}</li>`).join("")}
      </ul>
    </li>
  `).join("");
}

function renderExperience(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;

  container.innerHTML = DATA.experience.map(e => `
    <div class="experience-item">
      <div class="exp-header">
        <div class="exp-title-group">
          <div class="exp-role">${e.role}</div>
          <div class="exp-company">${e.company}</div>
        </div>
        <span class="exp-date">${e.date}</span>
      </div>
      <div class="exp-tech">
        ${e.tech.map(t => `<span class="tech-tag">${t}</span>`).join("")}
      </div>
      <ul class="exp-bullets">
        ${e.bullets.map(b => `<li>${b}</li>`).join("")}
      </ul>
    </div>
  `).join("");
}

function renderSkills(containerId) {
  const grid = document.getElementById(containerId);
  if (!grid) return;

  grid.innerHTML = DATA.skills.map(s => `
    <div class="skill-category">
      <div class="skill-category-title">${s.category}</div>
      <div class="skill-tags">
        ${s.items.map(i => `<span class="skill-tag">${i}</span>`).join("")}
      </div>
    </div>
  `).join("");
}

function renderSkills(containerId) {
  const grid = document.getElementById(containerId);
  if (!grid) return;

  grid.innerHTML = DATA.skills.map(s => `
    <div class="skill-category">
      <div class="skill-category-title">${s.category}</div>
      <div class="skill-tags">
        ${s.items.map(i => `<span class="skill-tag">${i}</span>`).join("")}
      </div>
    </div>
  `).join("");
}

function renderEducation(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;

  let html = DATA.education.map(e => `
    <div class="education-item">
      <div class="edu-header">
        <div>
          <div class="edu-school">${e.school}</div>
          <div class="edu-degree">${e.degree}</div>
          <div class="edu-score">${e.score}</div>
        </div>
        <div style="text-align: right;">
          <div class="edu-location">${e.location}</div>
          <div class="edu-date">${e.date}</div>
        </div>
      </div>
    </div>
  `).join("");

  container.innerHTML = html;
}

function renderCertifications(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;

  let html = DATA.certifications.map(c => `
    <div class="cert-group">
      <div class="cert-provider">${c.provider}</div>
      <ul class="cert-list">
        ${c.items.map(i => `<li>${i}</li>`).join("")}
      </ul>
    </div>
  `).join("");

  container.innerHTML = html;
}


// ============================================================
// TAB SWITCHING - Section Nav on Home
// ============================================================

const sectionMap = {
  projects: "home-projects",
  experience: "home-experience",
  skills: "home-skills",
  education: "home-education",
  certifications: "home-certifications"
};

function switchHomePreview(target) {
  // Hide all previews
  Object.values(sectionMap).forEach(id => {
    const el = document.getElementById(id);
    if (el) el.classList.add("hidden");
  });

  // Show target
  const targetEl = document.getElementById(sectionMap[target]);
  if (targetEl) targetEl.classList.remove("hidden");

  // Update active link
  document.querySelectorAll("#home-nav .section-nav-link").forEach(link => {
    link.classList.toggle("active", link.dataset.target === target);
  });
}

function scrollToElementWithHeaderOffset(element) {
  if (!element) return;
  const header = document.getElementById("site-header");
  const offset = header ? header.offsetHeight + 12 : 0;
  const top = element.getBoundingClientRect().top + window.pageYOffset - offset;
  window.scrollTo({ top, behavior: "smooth" });
}

document.querySelectorAll("#home-nav .section-nav-link").forEach(link => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    switchHomePreview(link.dataset.target);
    const previewEl = document.getElementById(sectionMap[link.dataset.target]);
    scrollToElementWithHeaderOffset(previewEl);
  });
});

// Top nav links also switch sections
document.querySelectorAll(".nav-link").forEach(link => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    const section = link.dataset.section;

    // Update nav active state
    document.querySelectorAll(".nav-link").forEach(l => l.classList.remove("active"));
    link.classList.add("active");

    // If not "home", switch to that tab in the home page
    if (section !== "home" && sectionMap[section]) {
      switchHomePreview(section);
      const previewEl = document.getElementById(sectionMap[section]);
      scrollToElementWithHeaderOffset(previewEl);
    } else {
      // Navigate back to the landing page: hero + default projects preview
      switchHomePreview("projects");
      const homeSection = document.getElementById("home-section");
      scrollToElementWithHeaderOffset(homeSection);
    }
  });
});


// ============================================================
// INITIALIZE
// ============================================================

document.addEventListener("DOMContentLoaded", () => {
  renderProjects("project-list-home");
  renderExperience("experience-list-home");
  renderSkills("skills-grid-home");
  renderEducation("education-list-home");
  renderCertifications("certifications-list-home");

  // Default: show projects
  switchHomePreview("projects");
});
