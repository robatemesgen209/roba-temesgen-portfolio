import {
  ArrowRight,
  ArrowUpRight,
  BrainCircuit,
  Code2,
  Database,
  GitBranch,
  Mail,
  Server,
  Terminal,
} from "lucide-react";
const skills = [
  {
    icon: BrainCircuit,
    title: "AI & Machine Learning",
    description: "Building predictive models and intelligent systems.",
    technologies: ["Python", "Scikit-learn", "XGBoost", "PyTorch", "Pandas"],
  },
  {
    icon: Code2,
    title: "Frontend Development",
    description: "Creating responsive and interactive applications.",
    technologies: ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind"],
  },
  {
    icon: Server,
    title: "Backend Engineering",
    description: "Developing APIs and application infrastructure.",
    technologies: ["FastAPI", "Django", "REST APIs", "Python"],
  },
  {
    icon: Database,
    title: "Data & Infrastructure",
    description: "Managing data and deploying software systems.",
    technologies: ["SQL", "PostgreSQL", "Git", "GitHub", "Docker"],
  },
];

const projects = [
  {
    number: "01",
    title: "Credit Card Fraud Detection",
    category: "MACHINE LEARNING",
    description:
      "A cost-sensitive XGBoost fraud detection project designed to identify suspicious transactions and support human analyst review.",
    technologies: ["Python", "XGBoost", "Scikit-learn", "Streamlit"],
    github:
      "https://github.com/robatemesgen209/credit-card-fraud-detection",
  },
  {
    number: "02",
    title: "ATM Predictive Maintenance",
    category: "BANKING TECHNOLOGY",
    description:
      "A predictive maintenance application designed to analyze historical ATM incidents and forecast maintenance requirements across banking districts.",
    technologies: ["Python", "Pandas", "Machine Learning", "Streamlit"],
    github:
      "https://github.com/robatemesgen209/atm_predictive_maintenance",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#080b12] text-white">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 border-b border-white/10 bg-[#080b12]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <a href="#" className="text-2xl font-bold">
            ROBA<span className="text-cyan-400">.</span>
          </a>

          <div className="hidden gap-8 text-sm text-gray-400 md:flex">
            <a href="#about" className="hover:text-cyan-400">About</a>
            <a href="#skills" className="hover:text-cyan-400">Skills</a>
            <a href="#projects" className="hover:text-cyan-400">Projects</a>
            <a href="#contact" className="hover:text-cyan-400">Contact</a>
          </div>

          <a
            href="#contact"
            className="rounded-lg border border-cyan-400/50 px-4 py-2 text-sm text-cyan-300 hover:bg-cyan-400 hover:text-black"
          >
            Let's connect <ArrowUpRight className="ml-1 inline" size={15} />
          </a>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute -right-40 -top-40 h-96 w-96 rounded-full bg-cyan-500/10 blur-[120px]" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-6 py-28 md:grid-cols-[1.3fr_0.7fr] md:py-36">
          <div>
            <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/5 px-4 py-2 text-xs text-cyan-300">
              <span className="h-2 w-2 rounded-full bg-cyan-400" />
              AI ENGINEERING · SOFTWARE DEVELOPMENT
            </div>

            <p className="mb-4 text-sm uppercase tracking-[0.3em] text-gray-400">
              Hello, I'm Roba Temesgen
            </p>

            <h1 className="text-5xl font-bold leading-tight tracking-tight md:text-7xl">
              Building
              <span className="block text-cyan-400">Intelligent</span>
              Digital Solutions.
            </h1>

            <p className="mt-7 max-w-2xl text-lg leading-8 text-gray-400">
              Full-Stack AI Engineer & Web Developer focused on
              machine learning, intelligent software, and practical
              technology solutions for business.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="#projects"
                className="rounded-lg bg-cyan-400 px-6 py-3 font-semibold text-black hover:bg-cyan-300"
              >
                Explore my work <ArrowRight className="ml-2 inline" size={17} />
              </a>

              <a
                href="#contact"
                className="rounded-lg border border-white/20 px-6 py-3 hover:border-cyan-400"
              >
                Contact me
              </a>
            </div>

            <div className="mt-12 flex gap-6 text-gray-400">
              <a
  href="https://github.com/robatemesgen209"
  target="_blank"
  rel="noopener noreferrer"
  className="hover:text-cyan-400 flex items-center gap-2"
>
  <GitBranch size={22} />
  <span>GitHub</span>
</a>

<a
  href="https://www.linkedin.com/in/roba-temesgen-1923662a0/"
  target="_blank"
  rel="noopener noreferrer"
  className="hover:text-cyan-400 flex items-center gap-2"
>
  <span className="font-bold text-lg">in</span>
  <span>LinkedIn</span>
</a>
<a
  href="tel:+251938479186"
  className="text-gray-300 hover:text-cyan-400 transition"
>
  +251 938 479 186
</a>
            </div>
          </div>

          {/* Developer card */}
          <div className="mx-auto w-full max-w-sm rounded-2xl border border-cyan-400/20 bg-[#101725] p-7 shadow-2xl shadow-cyan-950/30">
            <div className="mb-8 flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-400/10 text-cyan-400">
                <Terminal size={25} />
              </div>
              <div>
                <p className="font-semibold">Developer Profile</p>
                <p className="text-xs text-gray-500">Engineering mindset</p>
              </div>
            </div>

            <div className="space-y-5 font-mono text-sm">
              <p className="text-gray-500">// What I build</p>
              <p><span className="text-cyan-400">const</span> expertise = [</p>
              <p className="pl-5 text-green-400">"AI & Machine Learning",</p>
              <p className="pl-5 text-green-400">"Full-Stack Applications",</p>
              <p className="pl-5 text-green-400">"Banking Technology",</p>
              <p className="pl-5 text-green-400">"Intelligent Automation"</p>
              <p>];</p>
            </div>

            <div className="mt-9 border-t border-white/10 pt-6">
              <p className="text-xs uppercase tracking-widest text-gray-500">
                Current focus
              </p>
              <p className="mt-2 font-medium text-cyan-300">
                Building practical AI-powered products.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="border-t border-white/10 bg-[#0c111b] px-6 py-24">
        <div className="mx-auto max-w-5xl">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-400">
            About me
          </p>
          <h2 className="mt-5 text-3xl font-bold md:text-5xl">
            Engineering solutions.
            <span className="block text-gray-500">Solving real problems.</span>
          </h2>
          <p className="mt-8 max-w-3xl text-lg leading-8 text-gray-400">
            I am developing my expertise across software engineering,
            artificial intelligence, and data-driven systems. My
            interests include banking technology, operational
            intelligence, predictive analytics, and building software
            that addresses real business challenges.
          </p>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="mx-auto max-w-7xl px-6 py-24">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-400">
          Technical expertise
        </p>
        <h2 className="mt-4 text-3xl font-bold md:text-5xl">
          My technology stack
        </h2>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {skills.map((skill) => {
            const Icon = skill.icon;
            return (
              <div
                key={skill.title}
                className="rounded-xl border border-white/10 bg-[#101725] p-6 transition hover:-translate-y-1 hover:border-cyan-400/40"
              >
                <Icon className="mb-5 text-cyan-400" size={29} />
                <h3 className="mb-3 font-semibold">{skill.title}</h3>
                <p className="mb-5 text-sm leading-6 text-gray-500">
                  {skill.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {skill.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md bg-white/5 px-3 py-2 text-xs text-gray-400"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="border-y border-white/10 bg-[#0c111b] px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-400">
            Selected work
          </p>
          <h2 className="mt-4 text-3xl font-bold md:text-5xl">
            Projects that solve problems.
          </h2>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {projects.map((project) => (
              <article
                key={project.number}
                className="rounded-2xl border border-white/10 bg-[#101725] p-8 transition hover:border-cyan-400/40"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-sm text-cyan-400">
                    /{project.number}
                  </span>
                  <GitBranch className="text-gray-400" size={20} />
                </div>

                <p className="mt-10 text-xs font-semibold tracking-[0.2em] text-cyan-400">
                  {project.category}
                </p>
                <h3 className="mt-3 text-2xl font-bold">{project.title}</h3>
                <p className="mt-4 leading-7 text-gray-400">
                  {project.description}
                </p>

                <div className="mt-7 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-white/10 px-3 py-1.5 text-xs text-gray-400"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-cyan-400 hover:text-cyan-300"
                >
                  View GitHub repository <ArrowUpRight size={16} />
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="px-6 py-24">
        <div className="mx-auto max-w-4xl rounded-2xl border border-cyan-400/20 bg-[#101725] p-10 text-center md:p-16">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-400">
            Let's work together
          </p>
          <h2 className="mt-5 text-3xl font-bold md:text-5xl">
            Have a problem worth solving?
          </h2>
          <p className="mx-auto mt-6 max-w-xl leading-7 text-gray-400">
            I am interested in opportunities involving AI engineering,
            full-stack software development, and banking technology.
          </p>
          <a
            href="https://github.com/robatemesgen209"
            target="_blank"
            rel="noreferrer"
            className="mt-9 inline-flex items-center gap-2 rounded-lg bg-cyan-400 px-7 py-3 font-semibold text-black hover:bg-cyan-300"
          >
            Connect on GitHub <ArrowUpRight size={17} />
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 px-6 py-8">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 text-sm text-gray-500 md:flex-row">
          <p>© 2026 Roba Temesgen. All rights reserved.</p>
          <p>Designed & built with Next.js and TypeScript.</p>
        </div>
      </footer>
    </main>
  );
}
