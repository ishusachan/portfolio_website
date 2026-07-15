import { ArrowUpRight, Braces, Download, Mail, Network, Radar, ShieldCheck, Terminal } from "lucide-react";

const projects = [
  {
    index: "01",
    title: "phishing-detector",
    date: "DEC 2024",
    description: "A Python-based detection script that processes suspicious URLs, queries live domain health data, and records known phishing sites for review.",
    highlights: [
      "Built predictive URL analysis with scikit-learn and pandas",
      "Implemented sequential and multi-threaded VirusTotal API lookups",
      "Added persistent logging for websites flagged as phishing",
    ],
    tools: ["Python", "VirusTotal API", "scikit-learn", "pandas"],
    icon: Braces,
  },
  {
    index: "02",
    title: "mitm-emulation",
    date: "JUL 2024",
    description: "A controlled man-in-the-middle simulation designed to study attack behavior and identify suspicious network traffic.",
    highlights: [
      "Emulated a MITM attack using Ettercap",
      "Captured and analyzed traffic in Wireshark",
      "Documented breach indicators and mitigation strategies",
    ],
    tools: ["Ettercap", "Wireshark", "Traffic Analysis"],
    icon: Network,
  },
];

const capabilities = [
  { title: "offensive_security", text: "Penetration testing, vulnerability assessment, ethical hacking, and web security.", icon: Terminal },
  { title: "network_defense", text: "Packet inspection, MITM detection, security analysis, and SIEM fundamentals.", icon: Radar },
  { title: "security_tooling", text: "Wireshark, Nmap, Metasploit, Burp Suite, and OWASP ZAP.", icon: ShieldCheck },
];

const certifications = [
  ["Certified Ethical Hacker (CEH)", "EC-Council"],
  ["Bug Bounty Hunting", "EC-Council"],
  ["Advent of Cyber 2024", "TryHackMe"],
  ["Linux 100 Fundamental", "TCM Security"],
  ["Foundation of Cybersecurity", "Google / Coursera"],
  ["Ethical Hacking", "Technophilia Skill Development"],
  ["Introduction to Cybercrime", "Simplilearn"],
];

function Prompt({ command }: { command: string }) {
  return (
    <div className="mb-8 flex flex-wrap items-center gap-2 text-xs tracking-wide sm:text-sm">
      <span className="text-accent">ishu@sachan</span>
      <span className="text-muted">:</span>
      <span className="text-foreground">~</span>
      <span className="text-muted">$</span>
      <span className="text-foreground/90">{command}</span>
    </div>
  );
}

function WindowBar({ title }: { title: string }) {
  return (
    <div className="terminal-titlebar flex items-center gap-2 px-4 py-2.5">
      <span className="terminal-dot bg-red" aria-hidden="true" />
      <span className="terminal-dot bg-amber" aria-hidden="true" />
      <span className="terminal-dot bg-accent" aria-hidden="true" />
      <span className="ml-3 text-[11px] tracking-wide text-muted">{title}</span>
    </div>
  );
}

export function PortfolioContent() {
  return (
    <>
      <section className="relative flex min-h-[760px] items-center border-b border-line px-4 pb-16 pt-28 md:min-h-screen md:px-8 md:pb-20 md:pt-32">
        <div className="pointer-events-none absolute inset-0 bg-grid opacity-60" />
        <div className="relative mx-auto w-full max-w-7xl">
          <div className="terminal-window">
            <WindowBar title="ishu@sachan: ~/portfolio — bash — 96x32" />
            <div className="p-5 sm:p-8 md:p-12">
              <div className="mb-6 flex items-center gap-2.5 text-xs tracking-wide">
                <span className="relative flex size-2" aria-hidden="true">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60" />
                  <span className="relative inline-flex size-2 rounded-full bg-accent" />
                </span>
                <span className="text-accent">status:</span>
                <span className="text-muted">available for cybersecurity opportunities</span>
              </div>

              <div className="space-y-1 text-xs text-muted sm:text-sm">
                <p><span className="text-accent">$</span> whoami</p>
                <p className="pl-4 text-foreground">ishu_sachan</p>
                <p className="pt-2"><span className="text-accent">$</span> cat role.txt</p>
              </div>

              <h1 className="mt-4 text-balance text-4xl font-bold leading-[1.05] tracking-tight text-foreground sm:text-6xl lg:text-7xl">
                Securing systems.
                <br />
                <span className="text-accent text-glow">Understanding</span> machines.
                <span className="cursor-blink" aria-hidden="true" />
              </h1>

              <p className="mt-7 max-w-2xl text-pretty text-sm leading-relaxed text-muted sm:text-base">
                <span className="text-accent"># </span>
                I&apos;m Ishu Sachan, a cybersecurity-focused engineer building practical skills in ethical hacking, threat detection, and network analysis — with an industrial instrumentation background that keeps security grounded in how real systems operate.
              </p>

              <div className="mt-9 flex flex-wrap gap-3">
                <a
                  href="#work"
                  className="btn-glow inline-flex h-11 items-center gap-2 bg-accent px-5 text-xs font-semibold tracking-wider text-accent-foreground transition-colors hover:bg-accent-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground"
                >
                  ./explore_work.sh
                </a>
                <a
                  href="/ishu-sachan-resume.pdf"
                  download
                  className="inline-flex h-11 items-center gap-2 border border-line px-5 text-xs font-semibold tracking-wider text-foreground transition-colors hover:border-accent hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <Download aria-hidden="true" className="size-4" /> download resume
                </a>
              </div>

              <div className="mt-10 border-t border-line pt-6">
                <p className="text-[11px] tracking-widest text-accent">CURRENTLY_RUNNING</p>
                <p className="mt-2 text-sm font-semibold text-foreground">GET — EEI Maintenance · BKT Tires</p>
                <p className="mt-1 text-xs text-muted">Bhuj, Gujarat — PLCs, instruments, sensors, and preventive machine maintenance.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="work" className="scroll-mt-16 border-b border-line px-4 py-20 md:px-8 md:py-28">
        <div className="mx-auto max-w-7xl">
          <Prompt command="ls -la ~/projects" />
          <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <h2 className="max-w-2xl text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Projects built to inspect, detect, and understand threats.
            </h2>
            <p className="max-w-sm text-sm leading-relaxed text-muted">
              Hands-on security work combining attack emulation, network investigation, API integration, and Python automation.
            </p>
          </div>
          <div className="grid gap-6 lg:grid-cols-2">
            {projects.map((project) => {
              const Icon = project.icon;
              return (
                <article key={project.title} className="terminal-window panel-hover group flex flex-col">
                  <WindowBar title={`${project.title}.py — ${project.date}`} />
                  <div className="flex flex-1 flex-col p-6 md:p-8">
                    <div className="flex items-start justify-between">
                      <span className="text-xs text-muted">[{project.index}]</span>
                      <Icon aria-hidden="true" className="size-6 text-accent transition-[filter] group-hover:icon-glow" />
                    </div>
                    <h3 className="mt-10 text-xl font-bold tracking-tight text-foreground sm:text-2xl">
                      <span className="text-accent/70">~/</span>{project.title}
                    </h3>
                    <p className="mt-4 max-w-lg text-sm leading-relaxed text-muted">{project.description}</p>
                    <ul className="mt-6 flex flex-col gap-2.5">
                      {project.highlights.map((item) => (
                        <li key={item} className="flex gap-2.5 text-sm leading-relaxed text-foreground/85">
                          <span className="text-accent">&gt;</span>
                          {item}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-auto flex flex-wrap gap-2 pt-8">
                      {project.tools.map((tool) => (
                        <span key={tool} className="border border-line px-2.5 py-1 text-[11px] tracking-wide text-muted">
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-surface px-4 py-20 md:px-8 md:py-28">
        <div className="mx-auto max-w-7xl">
          <Prompt command="man capabilities" />
          <div className="grid gap-px overflow-hidden border border-line bg-line md:grid-cols-3">
            {capabilities.map(({ title, text, icon: Icon }, index) => (
              <article key={title} className="panel-hover group bg-surface p-6 md:p-8">
                <div className="flex items-center justify-between">
                  <Icon aria-hidden="true" className="size-6 text-accent transition-[filter] group-hover:icon-glow" />
                  <span className="text-xs text-muted">0{index + 1}</span>
                </div>
                <h3 className="mt-10 text-lg font-bold text-foreground">
                  <span className="text-accent/70">--</span>{title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{text}</p>
              </article>
            ))}
          </div>
          <div className="mt-8">
            <p className="mb-3 text-xs tracking-wide text-muted"><span className="text-accent">$</span> echo $LANGUAGES</p>
            <div className="flex flex-wrap gap-2">
              {["Python", "Bash", "C Programming", "JavaScript", "HTML & CSS"].map((skill) => (
                <span key={skill} className="border border-accent/40 bg-accent/5 px-3 py-2 text-xs text-accent">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="experience" className="scroll-mt-16 border-b border-line px-4 py-20 md:px-8 md:py-28">
        <div className="mx-auto max-w-7xl">
          <Prompt command="git log --oneline experience/" />
          <div className="grid gap-12 lg:grid-cols-[0.7fr_1.3fr]">
            <h2 className="text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Security thinking, industrial context.
            </h2>
            <div className="flex flex-col">
              <article className="border-t border-line py-8">
                <div className="grid gap-5 sm:grid-cols-[150px_1fr]">
                  <p className="text-xs leading-relaxed text-accent">JUL 2025 — PRESENT<br />BHUJ, GUJARAT</p>
                  <div>
                    <p className="text-sm text-muted">BKT Tires</p>
                    <h3 className="mt-1 text-xl font-bold text-foreground">GET — EEI Maintenance</h3>
                    <p className="mt-4 text-sm leading-relaxed text-muted">
                      Electrical, electronics, and instrumentation maintenance role handling PLCs, instruments, and sensors while supporting preventive maintenance of machines.
                    </p>
                  </div>
                </div>
              </article>
              <article className="border-y border-line py-8">
                <div className="grid gap-5 sm:grid-cols-[150px_1fr]">
                  <p className="text-xs leading-relaxed text-accent">JUL — AUG 2024<br />REMOTE</p>
                  <div>
                    <p className="text-sm text-muted">Technophilia Solutions</p>
                    <h3 className="mt-1 text-xl font-bold text-foreground">Cybersecurity Training &amp; Internship</h3>
                    <p className="mt-4 text-sm leading-relaxed text-muted">
                      Developed practical knowledge in penetration testing, vulnerability assessment, and risk management. Analyzed simulated MITM traffic in Wireshark, documented breach paths, and proposed mitigation strategies.
                    </p>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </div>
      </section>

      <section id="credentials" className="scroll-mt-16 border-b border-line px-4 py-20 md:px-8 md:py-28">
        <div className="mx-auto max-w-7xl">
          <Prompt command="cat education.md && ls certs/" />
          <div className="grid gap-14 lg:grid-cols-2">
            <div>
              <p className="text-xs tracking-widest text-muted">## EDUCATION</p>
              <h2 className="mt-4 text-2xl font-bold tracking-tight text-foreground">
                B.Tech in Instrumentation &amp; Control Engineering
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-muted">
                Institute of Engineering and Rural Technology<br />Prayagraj, India
              </p>
              <p className="mt-5 text-xs text-accent">NOV 2021 — JUN 2025</p>
            </div>
            <div>
              <p className="mb-4 text-xs tracking-widest text-muted"># certs/</p>
              <div className="border-t border-line">
                {certifications.map(([name, issuer]) => (
                  <div key={name} className="flex items-center justify-between gap-5 border-b border-line py-3.5">
                    <span className="flex items-center gap-2 text-sm font-semibold text-foreground">
                      <span className="text-accent">&gt;</span>{name}
                    </span>
                    <span className="text-right text-[11px] text-muted">{issuer}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="scroll-mt-16 px-4 py-20 md:px-8 md:py-28">
        <div className="mx-auto max-w-7xl">
          <Prompt command="./connect.sh --contact" />
          <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
            <div>
              <h2 className="max-w-3xl text-balance text-4xl font-bold leading-tight tracking-tight text-foreground sm:text-6xl">
                Let&apos;s build more <span className="text-accent text-glow">secure</span> systems.
              </h2>
              <p className="mt-6 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
                <span className="text-accent"># </span>
                I&apos;m interested in cybersecurity opportunities where curiosity, hands-on analysis, and engineering discipline matter.
              </p>
            </div>
            <a
              href="mailto:sachanishu55@gmail.com"
              className="group inline-flex items-center gap-3 self-start border border-line px-4 py-3 text-base font-semibold text-foreground transition-colors hover:border-accent hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent lg:self-auto"
            >
              <Mail aria-hidden="true" className="size-5 text-accent" />
              sachanishu55@gmail.com
              <ArrowUpRight aria-hidden="true" className="size-5 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
            </a>
          </div>
          <footer className="mt-20 flex flex-col gap-3 border-t border-line pt-6 text-[11px] tracking-wider text-muted sm:flex-row sm:items-center sm:justify-between">
            <span><span className="text-accent">ishu@sachan</span>:~$ exit — © 2026</span>
            <a href="#top" className="transition-colors hover:text-accent">scroll_to_top ↑</a>
          </footer>
        </div>
      </section>
    </>
  );
}
