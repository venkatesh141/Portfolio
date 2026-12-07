import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  Asterisk,
  Check,
  ChevronRight,
  Cloud,
  Code2,
  Database,
  Download,
  Layers3,
  LockKeyhole,
  Mail,
  MapPin,
  Phone,
  Server,
  ShieldCheck,
} from "lucide-react";
import { useEffect, useRef, useState, type FormEvent, type PointerEvent as ReactPointerEvent } from "react";
import "../portfolio.css";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Venkatesh Babu T G — Java Full-Stack Developer" },
      {
        name: "description",
        content:
          "Java full-stack developer from Madurai building reliable products with Spring Boot, React, MySQL and AWS.",
      },
      { property: "og:title", content: "Venkatesh Babu T G — Java Full-Stack Developer" },
      {
        property: "og:description",
        content: "Production-minded Java development, from clean APIs to cloud-deployed React applications.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&family=Instrument+Sans:wght@400;500;600&family=Instrument+Serif:ital@0;1&display=swap",
      },
    ],
  }),
  component: Index,
});

const stories = [
  {
    name: "Food ordering",
    label: "Commerce",
    title: "From menu to confirmed order.",
    description: "A secure ordering flow that connects the React storefront, Spring Boot services and MySQL.",
    steps: [
      ["Browse the catalog", "The React interface loads food items through clean REST endpoints."],
      ["Checkout securely", "JWT authentication, role checks and Stripe protect the transaction."],
      ["Confirm and notify", "MySQL stores the order and Spring Mail sends the customer an update."],
    ],
    metric: "201",
    metricLabel: "Order created",
  },
  {
    name: "E-commerce",
    label: "Retail",
    title: "A store built to grow.",
    description: "Product management, secure customer accounts and trackable orders in one connected system.",
    steps: [
      ["Manage products", "Admins organize products and categories through protected endpoints."],
      ["Shop and order", "Customers browse a responsive React UI and order with JWT-secured access."],
      ["Track every status", "Order updates stay synchronized, with product images served from AWS S3."],
    ],
    metric: "100%",
    metricLabel: "Protected admin routes",
  },
  {
    name: "Hospital system",
    label: "Healthcare",
    title: "Critical workflows, connected.",
    description: "Hospital modules designed around reliable data, clear handoffs and the people who use them.",
    steps: [
      ["Register the patient", "Spring Boot modules validate and store each record in MySQL."],
      ["Schedule and bill", "Appointments and billing APIs keep everyday operations moving."],
      ["Share the right data", "Lab reports and prescriptions reach the appropriate hospital staff."],
    ],
    metric: "4",
    metricLabel: "Connected hospital modules",
  },
] as const;

const stats = [
  ["1.5+", "Years in software"],
  ["3", "Professional roles"],
  ["2", "Full-stack apps on AWS"],
  ["100+", "LeetCode problems"],
  ["82%", "MCA score"],
] as const;

const projects = [
  {
    number: "01",
    type: "Food ordering platform",
    title: "A complete ordering experience, from first click to confirmation.",
    description:
      "A full-stack platform with secure payments, role-based access and automatic order updates, deployed entirely on AWS.",
    tags: ["Spring Boot", "React", "MySQL", "AWS", "Stripe"],
    bullets: ["JWT authentication and role-based access", "Stripe payments and Spring Mail notifications", "S3 storage, EC2 backend and RDS database"],
    problem: "Customers need to browse food, pay online and receive updates while admins manage the catalog.",
    result: "A scalable, deployed application with secure payments and automatic customer notifications.",
  },
  {
    number: "02",
    type: "E-commerce application",
    title: "A secure storefront with the tools to run it.",
    description:
      "A responsive online store combining product and category management, customer accounts and order tracking.",
    tags: ["Spring MVC", "Spring Data JPA", "React", "MySQL"],
    bullets: ["Protected customer and administrator journeys", "REST APIs consumed by a responsive React interface", "Product images stored and delivered through AWS S3"],
    problem: "Shoppers need a fast, secure store, and administrators need simple product and order tools.",
    result: "A working full-stack store with clear boundaries that make new features easy to add.",
  },
] as const;

const experience = [
  {
    period: "APR 2026 — PRESENT",
    company: "Softlearn · Saveetha Engineering College",
    role: "Technical Trainer",
    location: "Chennai",
    detail: "Teaching C, Java, Python, DSA and problem-solving through practical coding sessions, assessments and mini-projects.",
  },
  {
    period: "OCT 2023 — APR 2024",
    company: "Sprintsq",
    role: "Software Engineer",
    location: "Remote",
    detail: "Built Spring Boot APIs for projects and tasks, designed MySQL schemas and added authentication and role-based access.",
  },
  {
    period: "OCT 2022 — JUN 2023",
    company: "Mocdoc",
    role: "Software Engineer",
    location: "Chennai",
    detail: "Developed hospital management modules, optimized high-volume patient queries and supported critical production workflows.",
  },
] as const;

function HeroSystem() {
  const scene = useRef<HTMLDivElement>(null);

  const move = (event: ReactPointerEvent<HTMLDivElement>) => {
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    scene.current?.style.setProperty("--scene-x", `${x * 10}px`);
    scene.current?.style.setProperty("--scene-y", `${y * 8}px`);
  };

  const reset = () => {
    scene.current?.style.setProperty("--scene-x", "0px");
    scene.current?.style.setProperty("--scene-y", "0px");
  };

  return (
    <div className="system-scene" ref={scene} onPointerMove={move} onPointerLeave={reset} aria-label="A connected food ordering application interface">
      <div className="scene-grid" aria-hidden="true" />
      <svg className="scene-lines" viewBox="0 0 650 590" fill="none" aria-hidden="true">
        <path d="M64 405H166C188 405 188 368 210 368H276" />
        <path d="M456 98V150C456 172 492 172 492 194V246" />
        <path d="M472 446H548C570 446 570 478 592 478H626" />
      </svg>
      <div className="scene-star" aria-hidden="true"><Asterisk strokeWidth={1.5} /></div>
      <div className="scene-tag scene-tag-react"><Code2 size={15} /> React storefront</div>
      <div className="app-window">
        <div className="window-bar">
          <div className="window-dots" aria-hidden="true"><i /><i /><i /></div>
          <span>Order workspace</span>
          <span className="window-live"><i /> LIVE</span>
        </div>
        <div className="app-layout">
          <aside className="app-sidebar">
            <div className="mini-logo"><Layers3 size={15} /> <span>Northstar</span></div>
            {["Overview", "Orders", "Customers", "Settings"].map((item, index) => (
              <span className={index === 1 ? "side-link active" : "side-link"} key={item}><i />{item}</span>
            ))}
            <div className="sidebar-user"><span>VB</span><div>Venkatesh<small>Administrator</small></div></div>
          </aside>
          <div className="app-content">
            <div className="app-heading"><div><small>WORKSPACE / ORDERS</small><h3>Good morning.</h3></div><span className="new-order">+ New order</span></div>
            <div className="app-metrics">
              <div><span>Orders today</span><strong>128</strong><small>↑ 12.4%</small></div>
              <div><span>Revenue</span><strong>₹24.8k</strong><small>↑ 8.2%</small></div>
            </div>
            <div className="order-panel">
              <div className="order-top"><div><small>NEW ORDER</small><strong>#1048</strong></div><span><Check size={11} /> Paid</span></div>
              <div className="order-person"><div className="avatar">AK</div><div><strong>Arun Kumar</strong><small>2 items · Delivery</small></div><b>₹486</b></div>
              <div className="order-progress"><i /><i /><i /></div>
              <div className="order-labels"><span>Confirmed</span><span>Preparing</span><span>On the way</span></div>
            </div>
            <div className="activity-line"><span><i /> Payment verified</span><small>Just now</small></div>
          </div>
        </div>
      </div>
      <div className="api-window">
        <div className="api-top"><Server size={14} /><span>Spring Boot API</span><i>●</i></div>
        <div className="api-code"><span>POST</span> /api/orders</div>
        <div className="api-response"><Check size={12} /> 201 Created <small>42 ms</small></div>
      </div>
      <div className="scene-tag scene-tag-cloud"><Cloud size={15} /> Deployed on AWS</div>
      <div className="scene-caption"><span>01</span> ONE CONNECTED SYSTEM</div>
    </div>
  );
}

function ProjectVisual({ type }: { type: string }) {
  const food = type === "Food ordering platform";
  return (
    <div className={food ? "project-visual food" : "project-visual shop"} aria-hidden="true">
      <div className="pv-browser"><span><i /><i /><i /></span><small>{food ? "northstar-food.com" : "storefront.com"}</small><LockKeyhole size={11} /></div>
      <div className="pv-body">
        <div className="pv-nav"><b>{food ? "NORTHSTAR" : "CART /"}</b><span>Menu&nbsp;&nbsp;&nbsp; Orders&nbsp;&nbsp;&nbsp; Account</span><i /></div>
        {food ? (
          <>
            <div className="food-title"><small>GOOD FOOD, DELIVERED.</small><strong>What are you<br />craving today?</strong></div>
            <div className="food-grid">{["Rice bowl", "South Indian", "Fresh salad"].map((item, i) => <div key={item}><span className={`food-art art-${i + 1}`} /><b>{item}</b><small>₹{[240, 180, 160][i]}</small></div>)}</div>
            <div className="floating-cart"><span>Your order</span><b>2 items</b><strong>Checkout <ArrowRight size={12} /></strong></div>
          </>
        ) : (
          <>
            <div className="shop-title"><small>THE NEW COLLECTION</small><strong>Objects for<br />everyday living.</strong><span>Shop collection <ArrowRight size={12} /></span></div>
            <div className="product-art"><div className="product-chair" /><span>01 / FORM & FUNCTION</span></div>
            <div className="shop-pill">Free delivery · Secure checkout</div>
          </>
        )}
      </div>
    </div>
  );
}

function Index() {
  const [activeStory, setActiveStory] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      }),
      { threshold: 0.12 },
    );
    document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (paused) return;
    const timer = window.setTimeout(() => setActiveStory((current) => (current + 1) % stories.length), 6500);
    return () => window.clearTimeout(timer);
  }, [activeStory, paused]);

  const send = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const message = String(data.get("message") ?? "");
    window.location.href = `mailto:letstalkvenky@gmail.com?subject=${encodeURIComponent("Portfolio enquiry")}&body=${encodeURIComponent(message)}`;
  };

  const story = stories[activeStory] ?? stories[0];

  return (
    <div className="portfolio">
      <div className="announcement">
        <span>OPEN TO JAVA FULL-STACK OPPORTUNITIES</span>
        <a href="#contact">LET’S TALK <ArrowUpRight size={12} /></a>
      </div>

      <div className="hero-shell">
        <nav className="site-nav" aria-label="Main navigation">
          <a className="wordmark" href="#top" aria-label="Venkatesh, back to top">Venkatesh<Asterisk size={24} strokeWidth={2.2} /></a>
          <div className="nav-links">
            <a href="#work">WORK</a><a href="#projects">PROJECTS</a><a href="#experience">EXPERIENCE</a><a href="#skills">SKILLS</a>
          </div>
          <a className="nav-contact" href="#contact">Contact me <ArrowUpRight size={15} /></a>
        </nav>

        <main id="top">
          <section className="hero">
            <div className="hero-copy">
              <div className="eyebrow"><span /> JAVA FULL-STACK DEVELOPER · MADURAI</div>
              <h1>Build software<br />that works in<br /><em>the real world.</em></h1>
              <p>I’m Venkatesh. I build dependable digital products with Spring Boot, React and AWS—from the database to the final interaction.</p>
              <div className="hero-actions">
                <a className="button button-dark" href="#projects">EXPLORE MY WORK <span><ArrowUpRight size={16} /></span></a>
                <a className="text-link" href="mailto:letstalkvenky@gmail.com">letstalkvenky@gmail.com</a>
              </div>
            </div>
            <HeroSystem />
          </section>
        </main>
      </div>

      <section className="stack-band" aria-label="Core technology stack">
        <p>ONE DEVELOPER ACROSS THE COMPLETE STACK</p>
        <div className="stack-logos"><span>Java</span><span>Spring Boot</span><span>React</span><span>MySQL</span><span>AWS</span></div>
        <div className="stats-grid">
          {stats.map(([value, label]) => <div key={label}><strong>{value}</strong><span>{label}</span></div>)}
        </div>
      </section>

      <section className="workflow section-pad" id="work">
        <div className="section-heading reveal">
          <div><span className="kicker">COMMON WORKFLOW</span><h2>From first request<br />to final release.</h2></div>
          <p>Good software is more than a collection of features. Every part needs to communicate clearly, fail gracefully and stay easy to change.</p>
        </div>
        <div className="workflow-frame reveal" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
          <div className="story-tabs" role="tablist" aria-label="Project workflows">
            {stories.map((item, index) => (
              <button key={item.name} role="tab" aria-selected={activeStory === index} className={activeStory === index ? "active" : ""} onClick={() => setActiveStory(index)}>
                <span>0{index + 1}</span><div><small>{item.label}</small><strong>{item.name}</strong></div><ChevronRight size={18} />
                {activeStory === index && <i className="tab-timer" />}
              </button>
            ))}
          </div>
          <div className="story-detail" role="tabpanel" key={story.name}>
            <div className="story-title"><span className="kicker">{story.label} / CASE FLOW</span><h3>{story.title}</h3><p>{story.description}</p></div>
            <div className="story-steps">
              {story.steps.map(([title, description], index) => (
                <div className="story-step" key={title} style={{ animationDelay: `${index * 100}ms` }}><span>{index + 1}</span><div><strong>{title}</strong><p>{description}</p></div>{index < story.steps.length - 1 && <i />}</div>
              ))}
            </div>
            <div className="story-metric"><strong>{story.metric}</strong><span>{story.metricLabel}</span><Check size={20} /></div>
          </div>
        </div>
      </section>

      <section className="principles section-pad" id="skills">
        <div className="principles-orbit" aria-hidden="true"><span>JAVA</span><i /><i /><i /></div>
        <div className="section-heading dark reveal">
          <div><span className="kicker">ENGINEERING PRINCIPLES</span><h2>Strong foundations.<br /><em>Fewer surprises.</em></h2></div>
          <p>I care about the parts users never see: clean architecture, thoughtful data models, clear security and code the next developer can understand.</p>
        </div>
        <div className="principle-list">
          {[
            [Code2, "Clean REST APIs", "Layered controllers, services and repositories keep responsibilities clear and features straightforward to extend."],
            [ShieldCheck, "Secure by default", "JWT authentication and role-based authorization are designed into every journey from the beginning."],
            [Database, "Thoughtful data design", "MySQL schemas and optimized queries built around reliable, high-volume real-world workflows."],
            [Cloud, "Deployed, not just built", "React on S3, Spring Boot on EC2 and MySQL on RDS—running in the cloud, not only on a laptop."],
          ].map(([Icon, title, description], index) => {
            const PrincipleIcon = Icon as typeof Code2;
            return <div className="principle-row reveal" key={String(title)}><span className="principle-number">0{index + 1}</span><PrincipleIcon /><h3>{String(title)}</h3><p>{String(description)}</p><ArrowUpRight className="principle-arrow" /></div>;
          })}
        </div>
      </section>

      <section className="projects section-pad" id="projects">
        <div className="section-heading reveal">
          <div><span className="kicker">SELECTED PROJECTS</span><h2>Real applications.<br />Built end to end.</h2></div>
          <p>Two full-stack products that bring together responsive interfaces, secure Java services, relational data and cloud infrastructure.</p>
        </div>
        <div className="project-list">
          {projects.map((project) => (
            <article className="project-card reveal" key={project.number}>
              <ProjectVisual type={project.type} />
              <div className="project-copy">
                <span className="kicker">CASE STUDY {project.number}</span>
                <h3>{project.title}</h3><p>{project.description}</p>
                <ul>{project.bullets.map((bullet) => <li key={bullet}><Check size={15} />{bullet}</li>)}</ul>
                <div className="project-tags">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
                <details><summary>Read the case study <span>+</span></summary><div className="case-detail"><strong>The challenge</strong><p>{project.problem}</p><strong>The outcome</strong><p>{project.result}</p></div></details>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="experience section-pad" id="experience">
        <div className="section-heading reveal">
          <div><span className="kicker">EXPERIENCE</span><h2>Learning. Building.<br />Sharing knowledge.</h2></div>
          <p>Experience across healthcare software, project management tools and technical education, always close to the code and the people using it.</p>
        </div>
        <div className="experience-list">
          {experience.map((item, index) => (
            <article className="experience-row reveal" key={item.company}>
              <span className="experience-index">0{index + 1}</span><span className="experience-period">{item.period}</span>
              <div><h3>{item.role}</h3><strong>{item.company}</strong></div><p>{item.detail}</p><span className="experience-location"><MapPin size={13} />{item.location}</span>
            </article>
          ))}
        </div>
        <div className="education-grid reveal">
          <div><span className="kicker">EDUCATION</span><h3>MCA, Computer Application</h3><p>KLN College of Engineering, Madurai · 2019–2022 · 82.08%</p></div>
          <div><span className="kicker">FOUNDATION</span><h3>B.Sc., Electronics & Communication</h3><p>Sourashtra College of Arts and Science, Madurai · 2015–2018</p></div>
          <div><span className="kicker">CERTIFICATION</span><h3>Java with DSA</h3><p>Coding Ninjas · Recursion, dynamic programming and OOP in Java</p></div>
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div className="contact-orbit" aria-hidden="true"><Asterisk /></div>
        <div className="contact-inner reveal">
          <span className="kicker">HAVE A PROJECT OR ROLE IN MIND?</span>
          <h2>Let’s build something<br /><em>reliable together.</em></h2>
          <p>Tell me what you’re working on. I’ll get back to you directly.</p>
          <form className="contact-form" onSubmit={send}><Mail size={18} /><input name="message" aria-label="Your message" placeholder="What would you like to talk about?" required /><button type="submit">SEND EMAIL <ArrowUpRight size={16} /></button></form>
          <div className="contact-direct"><a href="mailto:letstalkvenky@gmail.com"><Mail size={14} />letstalkvenky@gmail.com</a><a href="tel:+919080136034"><Phone size={14} />+91 90801 36034</a><span><MapPin size={14} />Madurai, Tamil Nadu</span></div>
        </div>
      </section>

      <footer className="site-footer">
        <a className="wordmark" href="#top">Venkatesh<Asterisk size={24} /></a>
        <p>Java full-stack developer building dependable software for the real world.</p>
        <div><a href="#projects">Projects</a><a href="#experience">Experience</a><a href="#contact">Contact</a><button type="button" onClick={() => window.print()}><Download size={14} /> Save CV</button></div>
        <span>© 2026 Venkatesh Babu T G</span>
      </footer>
    </div>
  );
}
