const repo = "https://github.com/TanayAgrawal20/";
const projects = [
  {
    id: "voting",
    name: "Online Voting System",
    category: "web",
    kind: "Full-stack project",
    desc: "A web-based voting application organized into separate frontend and backend codebases.",
    tags: ["JavaScript", "Frontend", "Backend"],
    art: "code",
    code: ["<vote />", "frontend + backend", "Web application"],
    url: "voting-system",
    details: [
      "Separate frontend and backend directories.",
      "Includes a project documentation PDF and npm project files.",
      "Presented as an academic software project, not a production election system.",
    ],
    problem: "Explore a web-based workflow for an online voting system.",
  },
  {
    id: "bank",
    name: "Bank Transactions Project",
    category: "web",
    kind: "Backend project",
    desc: "An early-stage backend project exploring account-related functionality and transaction workflows.",
    tags: ["JavaScript", "Node.js", "Backend"],
    art: "bank",
    code: ["account.service", "server.js", "Backend exploration"],
    url: "Bank-Transactions-Project",
    details: [
      "Repository contains a backend server and source directory.",
      "Account-related files have been added.",
      "The repository is early-stage; no production deployment or payment processing claim is made.",
    ],
    problem: "Explore backend organization for banking-related operations.",
  },
  {
    id: "churn",
    name: "Customer Churn Analysis",
    category: "data",
    kind: "Data analysis",
    desc: "Exploratory analysis of 7,043 telco customers, identifying contract, tenure and service patterns related to churn.",
    tags: ["Python", "Pandas", "Jupyter", "Visualization"],
    art: "data",
    metric: "26.5%",
    label: "OVERALL CHURN",
    bars: [42, 11, 2.83],
    barLabels: ["Monthly: 42%", "1 year: 11%", "2 year: 2.83%"],
    url: "Customer-Churn-Analysis",
    details: [
      "Cleaned and explored a dataset with 7,043 customers and 21 variables.",
      "Reported overall churn rate of 26.5%.",
      "Compared churn across contract types: month-to-month 42%, one-year 11%, two-year 2.83%.",
    ],
    problem:
      "Understand which customer characteristics are associated with attrition and identify retention opportunities.",
  },
  {
    id: "loan",
    name: "Loan Risk Analysis",
    category: "data",
    kind: "Data analytics",
    desc: "SQL and Excel analysis of 148,670 loan records, with an interactive dashboard for default-risk segmentation.",
    tags: ["SQL", "Excel", "Pivot Charts"],
    art: "data",
    metric: "148.7k",
    label: "LOAN RECORDS",
    bars: [65, 38, 30, 35],
    barLabels: ["LTV: 65%", "DTI: 38%", "NE: 30%", "Type 2: 35%"],
    url: "Loan-Risk-Analysis",
    details: [
      "Used SQL and Excel to examine 148,670 records.",
      "Built an interactive dashboard covering LTV, DTI, region and loan type.",
      "Documented default rate comparisons and analysis outputs in the repository.",
    ],
    problem:
      "Explore patterns associated with loan defaults using a sample lending dataset.",
  },
  {
    id: "hr",
    name: "HR Analytics Dashboard",
    category: "data",
    kind: "Business intelligence",
    desc: "Power BI dashboard for 1,470 employee records with DAX KPIs, workforce segmentation and attrition analysis.",
    tags: ["Power BI", "DAX", "Power Query"],
    art: "data",
    metric: "16.12%",
    label: "ATTRITION RATE",
    bars: [133, 92, 12],
    barLabels: ["R&D: 133", "Sales: 92", "HR: 12"],
    url: "HR-Analytics-Dashboard",
    details: [
      "Designed interactive slicers and DAX-based KPIs.",
      "Analyzed 1,470 employee records, with 237 reported attritions.",
      "Compared department-level attrition counts and demographic patterns.",
    ],
    problem:
      "Turn a workforce dataset into an interactive dashboard for descriptive attrition analysis.",
  },
];
const genai = {
  name: "GenAI JobPrep",
  kind: "Full-stack & applied AI",
  problem:
    "Candidates often struggle to turn a specific job description into a structured, role-relevant preparation plan.",
  details: [
    "Accepts a PDF resume or self-description plus a target job description.",
    "Google Gemini generates match scores, technical and behavioral questions, skill gaps and a day-by-day preparation roadmap.",
    "MongoDB persists interview reports. JWT, HTTP-only cookies and bcrypt support authentication.",
    "pdf-parse extracts resume text; Puppeteer renders downloadable tailored PDFs.",
    "Frontend is deployed on Vercel; the backend is hosted on Render.",
  ],
  tags: [
    "React",
    "Vite",
    "Tailwind CSS",
    "Express",
    "MongoDB",
    "Gemini",
    "JWT",
    "Puppeteer",
  ],
  url: "genai-job-prep",
  live: "https://genai-job-prep-chi.vercel.app",
};
const prs = [
  [
    "1440",
    "Haseeb-MernStack/commune",
    "Delete individual messages and clear chats from the database.",
  ],
  [
    "1025",
    "Haseeb-MernStack/commune",
    "Reserve scrollbar space to prevent horizontal layout shifts.",
  ],
  [
    "856",
    "Haseeb-MernStack/commune",
    "Auto-growing composer and comment input boxes.",
  ],
  [
    "1600",
    "cuttle-cards/cuttle",
    "Turn a lobby invite placeholder into a copy-link button.",
  ],
];
const skills = [
  ["</>", "Languages", ["JavaScript", "TypeScript", "Java", "Python", "SQL"]],
  [
    "▦",
    "Frontend",
    ["React", "Redux", "HTML", "CSS", "Tailwind CSS", "Bootstrap", "Vite"],
  ],
  [
    "{ }",
    "Backend & APIs",
    ["Node.js", "Express.js", "REST APIs", "JWT", "bcrypt"],
  ],
  ["◉", "Databases", ["MongoDB", "Mongoose", "MySQL"]],
  [
    "✦",
    "AI & Analytics",
    [
      "Gemini SDK",
      "Puppeteer",
      "pdf-parse",
      "Pandas",
      "Power BI",
      "Excel",
      "DAX",
    ],
  ],
  [
    "⌁",
    "Developer Tools",
    ["Git", "GitHub", "Postman", "Vercel", "Render", "Cloudinary"],
  ],
];
const tags = (items) => items.map((t) => "<span>" + t + "</span>").join("");
const art = (p) =>
  p.bars
    ? '<div class="card-art data" aria-label="Dataset metric: ' +
      p.metric +
      '"><span class="chart-caption">' +
      p.label +
      '</span><strong class="chart-value">' +
      p.metric +
      '</strong><div class="chart" aria-hidden="true">' +
      p.bars
        .map(
          (v, i) =>
            '<span class="bar-column"><i style="--h:' +
            Math.max(5, (v / Math.max(...p.bars)) * 75) +
            '%"></i><small>' +
            p.barLabels[i] +
            "</small></span>",
        )
        .join("") +
      "</div></div>"
    : '<div class="card-art ' +
      p.art +
      '"><div class="code-art" aria-hidden="true"><b>' +
      p.code[0].replace(/</g, "&lt;").replace(/>/g, "&gt;") +
      "</b><br>" +
      p.code[1] +
      "<br><small>// " +
      p.code[2] +
      "</small></div></div>";
document.querySelector("#project-grid").innerHTML = projects
  .map(
    (p) =>
      '<article class="project-card" data-category="' +
      p.category +
      '">' +
      art(p) +
      '<div class="card-body"><span class="card-kicker">' +
      p.kind.toUpperCase() +
      "</span><h3>" +
      p.name +
      "</h3><p>" +
      p.desc +
      '</p><div class="tags">' +
      tags(p.tags) +
      '</div><div class="card-actions"><button data-case="' +
      p.id +
      '">Case study</button><a href="' +
      repo +
      p.url +
      '" target="_blank" rel="noopener noreferrer">Source code</a></div></div></article>',
  )
  .join("");
document.querySelector("#pr-list").innerHTML = prs
  .map(
    ([n, r, d]) =>
      '<a class="pr" href="https://github.com/' +
      r +
      "/pull/" +
      n +
      '" target="_blank" rel="noopener noreferrer"><div><span class="pr-meta">' +
      r +
      " · #" +
      n +
      "</span><h3>" +
      d +
      '</h3></div><span class="merged">✓ Merged</span></a>',
  )
  .join("");
document.querySelector("#skill-grid").innerHTML = skills
  .map(
    ([i, n, t]) =>
      '<article class="skill-card"><div class="skill-icon" aria-hidden="true">' +
      i.replace(/</g, "&lt;").replace(/>/g, "&gt;") +
      "</div><h3>" +
      n +
      '</h3><div class="tags">' +
      tags(t) +
      "</div></article>",
  )
  .join("");
document.querySelectorAll("[data-filter]").forEach((btn) =>
  btn.addEventListener("click", () => {
    document.querySelectorAll("[data-filter]").forEach((b) => {
      b.classList.toggle("selected", b === btn);
      b.setAttribute("aria-pressed", String(b === btn));
    });
    document
      .querySelectorAll(".project-card")
      .forEach(
        (c) =>
          (c.hidden =
            btn.dataset.filter !== "all" &&
            c.dataset.category !== btn.dataset.filter),
      );
  }),
);
const dialog = document.querySelector("#case-dialog");
let lastTrigger;
document.addEventListener("click", (e) => {
  const trigger = e.target.closest("[data-case]");
  if (!trigger) return;
  const p =
    trigger.dataset.case === "genai"
      ? genai
      : projects.find((x) => x.id === trigger.dataset.case);
  if (!p) return;
  lastTrigger = trigger;
  document.querySelector("#case-content").innerHTML =
    '<h2 id="case-title">' +
    p.name +
    "</h2><p>" +
    p.kind +
    "</p><h3>Problem &amp; goal</h3><p>" +
    p.problem +
    "</p><h3>Implementation &amp; documented findings</h3><ul>" +
    p.details.map((d) => "<li>" + d + "</li>").join("") +
    '</ul><div class="tags">' +
    tags(p.tags) +
    '</div><div class="project-actions"><a class="button primary" target="_blank" rel="noopener noreferrer" href="' +
    repo +
    p.url +
    '">View source code</a>' +
    (p.live
      ? '<a class="button outline" target="_blank" rel="noopener noreferrer" href="' +
        p.live +
        '">Live demo</a>'
      : "") +
    "</div>";
  dialog.setAttribute("aria-labelledby", "case-title");
  dialog.showModal();
  document.querySelector("#close-dialog").focus();
});
document
  .querySelector("#close-dialog")
  .addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (e) => {
  if (e.target === dialog) {
    const r = dialog.getBoundingClientRect();
    if (
      e.clientX < r.left ||
      e.clientX > r.right ||
      e.clientY < r.top ||
      e.clientY > r.bottom
    )
      dialog.close();
  }
});
dialog.addEventListener("close", () => lastTrigger?.focus());
const menu = document.querySelector(".menu-button"),
  nav = document.querySelector("#navlinks");
menu.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menu.setAttribute("aria-expanded", String(open));
});
function closeMenu() {
  nav.classList.remove("open");
  menu.setAttribute("aria-expanded", "false");
}
nav.addEventListener("click", (e) => {
  if (e.target.closest("a")) closeMenu();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && nav.classList.contains("open")) {
    closeMenu();
    menu.focus();
  }
});
document.addEventListener("click", (e) => {
  if (nav.classList.contains("open") && !e.target.closest(".nav")) closeMenu();
});
window.matchMedia("(min-width: 761px)").addEventListener("change", (e) => {
  if (e.matches) closeMenu();
});
document.querySelector("#copy-email").addEventListener("click", async () => {
  const status = document.querySelector("#copy-status");
  try {
    await navigator.clipboard.writeText("agrawaltanay21@gmail.com");
    status.textContent = "Email copied.";
  } catch {
    status.textContent = "agrawaltanay21@gmail.com";
  }
});
const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
if (!reduced.matches && "IntersectionObserver" in window) {
  document.body.classList.add("js-motion");
  const io = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("visible");
          io.unobserve(e.target);
        }
      }),
    { threshold: 0.08 },
  );
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
}
const canvas = document.querySelector("#orb"),
  ctx = canvas.getContext("2d"),
  visual = canvas.parentElement,
  motionBtn = document.querySelector("#motion");
let W = 0,
  H = 0,
  angle = 0,
  paused = reduced.matches,
  frame = 0,
  visible = true,
  last = 0,
  mouse = { x: 0, y: 0 },
  target = { x: 0, y: 0 };
const points = Array.from({ length: 180 }, (_, i) => {
  const y = 1 - (2 * i) / 179,
    a = i * Math.PI * (3 - Math.sqrt(5)),
    r = Math.sqrt(1 - y * y);
  return [Math.cos(a) * r, y, Math.sin(a) * r];
});
const edges = [];
for (let i = 0; i < points.length; i++)
  for (let j = i + 1; j < points.length; j++) {
    const d = Math.hypot(...points[i].map((p, k) => p - points[j][k]));
    if (d < 0.29) edges.push([i, j]);
  }
function resize() {
  const b = canvas.getBoundingClientRect(),
    dpr = Math.min(window.devicePixelRatio || 1, 2);
  W = b.width;
  H = b.height;
  canvas.width = W * dpr;
  canvas.height = H * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  draw();
}
function project(p, offset = 0) {
  let [x, y, z] = p;
  let a = angle + mouse.x * 0.25 + offset,
    c = Math.cos(a),
    s = Math.sin(a);
  [x, z] = [x * c - z * s, x * s + z * c];
  a = 0.26 + mouse.y * 0.22;
  c = Math.cos(a);
  s = Math.sin(a);
  [y, z] = [y * c - z * s, y * s + z * c];
  const r = Math.min(W, H) * 0.29,
    scale = 3.7 / (3.7 - z);
  return [W / 2 + x * r * scale, H * 0.48 + y * r * scale, z, scale];
}
function draw() {
  if (!ctx || !W) return;
  ctx.clearRect(0, 0, W, H);
  const rad = Math.min(W, H) * 0.29;
  const glow = ctx.createRadialGradient(
    W / 2,
    H * 0.48,
    rad * 0.15,
    W / 2,
    H * 0.48,
    rad * 1.55,
  );
  glow.addColorStop(0, "rgba(130,92,255,.21)");
  glow.addColorStop(0.63, "rgba(92,76,220,.075)");
  glow.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, W, H);
  const p = points.map((v) => project(v));
  for (const [i, j] of edges) {
    let a = p[i],
      b = p[j],
      z = (a[2] + b[2]) / 2;
    ctx.globalAlpha = 0.12 + (z + 1) * 0.17;
    ctx.strokeStyle = z > 0.2 ? "#c1a4ff" : "#7768ca";
    ctx.lineWidth = 0.8;
    ctx.beginPath();
    ctx.moveTo(a[0], a[1]);
    ctx.lineTo(b[0], b[1]);
    ctx.stroke();
  }
  for (const v of [...p].sort((a, b) => a[2] - b[2])) {
    ctx.globalAlpha = 0.25 + (v[2] + 1) * 0.34;
    ctx.fillStyle = v[2] > 0.4 ? "#c9b4ff" : "#8d80ec";
    ctx.beginPath();
    ctx.arc(v[0], v[1], 1.35 * v[3], 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
  for (let ring = 0; ring < 3; ring++) {
    const tilt = 0.45 + ring * 0.72,
      rr = 1.3 + ring * 0.12;
    ctx.beginPath();
    for (let j = 0; j <= 150; j++) {
      const a = (j / 150) * Math.PI * 2;
      let x = rr * Math.cos(a),
        y = rr * Math.sin(a) * Math.cos(tilt),
        z = rr * Math.sin(a) * Math.sin(tilt);
      const v = project([x, y, z], ring * 0.85);
      if (j === 0) ctx.moveTo(v[0], v[1]);
      else ctx.lineTo(v[0], v[1]);
    }
    ctx.strokeStyle =
      ring === 1 ? "rgba(110,231,197,.28)" : "rgba(174,143,255,.20)";
    ctx.lineWidth = 1;
    ctx.stroke();
    const a = angle * 1.9 + ring * 2.1,
      v = project(
        [
          rr * Math.cos(a),
          rr * Math.sin(a) * Math.cos(tilt),
          rr * Math.sin(a) * Math.sin(tilt),
        ],
        ring * 0.85,
      );
    ctx.shadowBlur = 13;
    ctx.shadowColor = ring === 1 ? "#6ee7c5" : "#b39bff";
    ctx.fillStyle = ring === 1 ? "#a0ffdb" : "#cabaFF";
    ctx.beginPath();
    ctx.arc(v[0], v[1], 3.4, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0;
  }
}
function tick(t) {
  const dt = last ? Math.min(35, t - last) : 16;
  last = t;
  if (!paused && visible && !document.hidden) {
    angle += dt * 0.00031;
    mouse.x += (target.x - mouse.x) * 0.04;
    mouse.y += (target.y - mouse.y) * 0.04;
    draw();
  }
  frame = requestAnimationFrame(tick);
}
function sync() {
  motionBtn.textContent = paused ? "Resume motion" : "Pause motion";
  motionBtn.setAttribute("aria-pressed", String(paused));
  document.body.classList.toggle("no-motion", paused);
}
if (ctx) {
  new ResizeObserver(resize).observe(canvas);
  if ("IntersectionObserver" in window)
    new IntersectionObserver((e) => (visible = e[0].isIntersecting)).observe(
      canvas,
    );
  visual.addEventListener("pointermove", (e) => {
    let b = visual.getBoundingClientRect();
    target.x = ((e.clientX - b.left) / b.width) * 2 - 1;
    target.y = ((e.clientY - b.top) / b.height) * 2 - 1;
  });
  visual.addEventListener("pointerleave", () => (target = { x: 0, y: 0 }));
  motionBtn.addEventListener("click", () => {
    paused = !paused;
    sync();
    draw();
  });
  reduced.addEventListener("change", (e) => {
    paused = e.matches;
    sync();
    draw();
  });
  sync();
  frame = requestAnimationFrame(tick);
} else {
  motionBtn.hidden = true;
}
