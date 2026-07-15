import { ArrowDown, ArrowUpRight, Braces, Download, Mail, Network, Radar, ShieldCheck, Terminal } from "lucide-react";

const projects = [
  {
    index: "01",
    title: "Phishing Detector",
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
    title: "MITM Attack Emulation & Detection",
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
  { title: "Offensive Security", text: "Penetration testing, vulnerability assessment, ethical hacking, and web security.", icon: Terminal },
  { title: "Network Defense", text: "Packet inspection, MITM detection, security analysis, and SIEM fundamentals.", icon: Radar },
  { title: "Security Tooling", text: "Wireshark, Nmap, Metasploit, Burp Suite, and OWASP ZAP.", icon: ShieldCheck },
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

function SectionLabel({ number, children }: { number: string; children: React.ReactNode }) {
  return (
    <div className="mb-8 flex items-center gap-3 font-mono text-xs font-semibold tracking-[0.2em] text-accent">
      <span>{number}</span>
      <span className="h-px w-8 bg-accent" />
      <span>{children}</span>
    </div>
  );
}

export function PortfolioContent() {
  return (
    <>
      <section className="relative flex min-h-[760px] items-center border-b border-line px-5 pb-16 pt-32 md:min-h-screen md:px-8 md:pb-20 md:pt-36">
        <div className="pointer-events-none absolute inset-0 bg-grid opacity-50" />
        <div className="pointer-events-none absolute right-0 top-16 hidden h-full w-1/3 border-l border-line/50 lg:block" />
        <div className="relative mx-auto w-full max-w-7xl">
          <div className="mb-10 flex items-center gap-3 font-mono text-xs tracking-[0.2em] text-accent">
            <span className="relative flex size-2"><span className="absolute inline-flex size-full animate-ping bg-accent opacity-60" /><span className="relative inline-flex size-2 bg-accent" /></span>
            AVAILABLE FOR CYBERSECURITY OPPORTUNITIES
          </div>
          <div className="grid gap-14 lg:grid-cols-[1fr_340px] lg:items-end">
            <div>
              <p className="mb-5 font-mono text-sm tracking-widest text-muted">CYBERSECURITY / ENGINEERING</p>
              <h1 className="max-w-5xl text-balance text-5xl font-semibold leading-[0.98] tracking-[-0.055em] text-foreground sm:text-7xl lg:text-[6.6rem]">
                Securing systems.<br /><span className="text-accent text-glow">Understanding</span> machines.
              </h1>
              <p className="mt-8 max-w-2xl text-pretty text-base leading-relaxed text-muted sm:text-lg">
                I&apos;m Ishu Sachan, a cybersecurity-focused engineer building practical skills in ethical hacking, threat detection, and network analysis—with an industrial instrumentation background that keeps security grounded in how real systems operate.
              </p>
              <div className="mt-10 flex flex-wrap gap-3">
                <a href="#work" className="btn-glow inline-flex h-12 items-center gap-2 bg-accent px-5 font-mono text-xs font-semibold tracking-wider text-accent-foreground transition-colors hover:bg-accent-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground">
                  EXPLORE MY WORK <ArrowDown aria-hidden="true" className="size-4" />
                </a>
                <a href="/ishu-sachan-resume.pdf" download className="inline-flex h-12 items-center gap-2 border border-line px-5 font-mono text-xs font-semibold tracking-wider text-foreground transition-colors hover:border-accent hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent">
                  DOWNLOAD RESUME <Download aria-hidden="true" className="size-4" />
                </a>
              </div>
            </div>
            <aside className="border-l border-accent pl-6">
              <p className="font-mono text-xs tracking-widest text-accent">CURRENTLY</p>
              <p className="mt-3 text-lg font-semibold text-foreground">GET — EEI Maintenance</p>
              <p className="mt-1 text-sm text-muted">BKT Tires · Bhuj, Gujarat</p>
              <p className="mt-5 text-sm leading-relaxed text-muted">Working across PLCs, instruments, sensors, and preventive machine maintenance.</p>
            </aside>
          </div>
        </div>
      </section>

      <section id="work" className="scroll-mt-20 border-b border-line px-5 py-24 md:px-8 md:py-32">
        <div className="mx-auto max-w-7xl">
          <SectionLabel number="01">SELECTED WORK</SectionLabel>
          <div className="mb-14 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <h2 className="max-w-2xl text-balance text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">Projects built to inspect, detect, and understand threats.</h2>
            <p className="max-w-sm text-sm leading-relaxed text-muted">Hands-on security work combining attack emulation, network investigation, API integration, and Python automation.</p>
          </div>
          <div className="grid gap-px bg-line lg:grid-cols-2">
            {projects.map((project) => {
              const Icon = project.icon;
              return (
                <article key={project.title} className="card-elevated group p-6 md:p-9">
                  <div className="flex items-start justify-between">
                    <span className="font-mono text-xs text-muted">{project.index} / {project.date}</span>
                    <Icon aria-hidden="true" className="size-6 text-accent transition-[filter] group-hover:icon-glow" />
                  </div>
                  <h3 className="mt-16 max-w-md text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">{project.title}</h3>
                  <p className="mt-4 max-w-lg text-sm leading-relaxed text-muted">{project.description}</p>
                  <ul className="mt-7 flex flex-col gap-3">
                    {project.highlights.map((item) => <li key={item} className="flex gap-3 text-sm leading-relaxed text-foreground/85"><span className="mt-2 size-1 shrink-0 bg-accent" />{item}</li>)}
                  </ul>
                  <div className="mt-10 flex flex-wrap gap-2">{project.tools.map((tool) => <span key={tool} className="border border-line px-2.5 py-1 font-mono text-[11px] tracking-wide text-muted">{tool}</span>)}</div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-surface px-5 py-24 md:px-8 md:py-32">
        <div className="mx-auto max-w-7xl">
          <SectionLabel number="02">CAPABILITIES</SectionLabel>
          <div className="grid gap-px bg-line md:grid-cols-3">
            {capabilities.map(({ title, text, icon: Icon }, index) => (
              <article key={title} className="group bg-surface p-7 transition-colors hover:bg-surface-2 md:p-9">
                <div className="flex items-center justify-between"><Icon aria-hidden="true" className="size-6 text-accent transition-[filter] group-hover:icon-glow" /><span className="font-mono text-xs text-muted">0{index + 1}</span></div>
                <h3 className="mt-12 text-xl font-semibold text-foreground">{title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{text}</p>
              </article>
            ))}
          </div>
          <div className="mt-10 flex flex-wrap gap-2">
            {['Python', 'Bash', 'C Programming', 'JavaScript', 'HTML & CSS'].map((skill) => <span key={skill} className="border border-accent/40 bg-accent/5 px-3 py-2 font-mono text-xs text-accent">{skill}</span>)}
          </div>
        </div>
      </section>

      <section id="experience" className="scroll-mt-20 border-b border-line px-5 py-24 md:px-8 md:py-32">
        <div className="mx-auto max-w-7xl">
          <SectionLabel number="03">EXPERIENCE</SectionLabel>
          <div className="grid gap-14 lg:grid-cols-[0.7fr_1.3fr]">
            <h2 className="text-balance text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">Security thinking, industrial context.</h2>
            <div className="flex flex-col">
              <article className="border-t border-line py-8">
                <div className="grid gap-5 sm:grid-cols-[150px_1fr]">
                  <p className="font-mono text-xs leading-relaxed text-accent">JUL 2025 — PRESENT<br />BHUJ, GUJARAT</p>
                  <div><p className="text-sm text-muted">BKT Tires</p><h3 className="mt-1 text-2xl font-semibold text-foreground">GET — EEI Maintenance</h3><p className="mt-4 text-sm leading-relaxed text-muted">Electrical, electronics, and instrumentation maintenance role handling PLCs, instruments, and sensors while supporting preventive maintenance of machines.</p></div>
                </div>
              </article>
              <article className="border-y border-line py-8">
                <div className="grid gap-5 sm:grid-cols-[150px_1fr]">
                  <p className="font-mono text-xs leading-relaxed text-accent">JUL — AUG 2024<br />REMOTE</p>
                  <div><p className="text-sm text-muted">Technophilia Solutions</p><h3 className="mt-1 text-2xl font-semibold text-foreground">Cybersecurity Training & Internship</h3><p className="mt-4 text-sm leading-relaxed text-muted">Developed practical knowledge in penetration testing, vulnerability assessment, and risk management. Analyzed simulated MITM traffic in Wireshark, documented breach paths, and proposed mitigation strategies.</p></div>
                </div>
              </article>
            </div>
          </div>
        </div>
      </section>

      <section id="credentials" className="scroll-mt-20 border-b border-line px-5 py-24 md:px-8 md:py-32">
        <div className="mx-auto max-w-7xl">
          <SectionLabel number="04">CREDENTIALS</SectionLabel>
          <div className="grid gap-16 lg:grid-cols-2">
            <div>
              <p className="font-mono text-xs tracking-widest text-muted">EDUCATION</p>
              <h2 className="mt-5 text-3xl font-semibold tracking-tight text-foreground">B.Tech in Instrumentation & Control Engineering</h2>
              <p className="mt-4 text-sm leading-relaxed text-muted">Institute of Engineering and Rural Technology<br />Prayagraj, India</p>
              <p className="mt-6 font-mono text-xs text-accent">NOV 2021 — JUN 2025</p>
            </div>
            <div>
              <p className="mb-5 font-mono text-xs tracking-widest text-muted">CERTIFICATIONS</p>
              <div className="border-t border-line">
                {certifications.map(([name, issuer]) => (
                  <div key={name} className="flex items-center justify-between gap-5 border-b border-line py-4">
                    <span className="text-sm font-semibold text-foreground">{name}</span><span className="text-right font-mono text-[11px] text-muted">{issuer}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="scroll-mt-20 px-5 py-24 md:px-8 md:py-32">
        <div className="mx-auto max-w-7xl">
          <SectionLabel number="05">CONTACT</SectionLabel>
          <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
            <div><h2 className="max-w-3xl text-balance text-5xl font-semibold leading-tight tracking-[-0.04em] text-foreground sm:text-7xl">Let&apos;s build more <span className="text-accent text-glow">secure</span> systems.</h2><p className="mt-6 max-w-xl text-base leading-relaxed text-muted">I&apos;m interested in cybersecurity opportunities where curiosity, hands-on analysis, and engineering discipline matter.</p></div>
            <a href="mailto:sachanishu55@gmail.com" className="group inline-flex items-center gap-4 self-start border-b border-accent pb-2 text-lg font-semibold text-foreground transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent lg:self-auto">
              <Mail aria-hidden="true" className="size-5 text-accent" /> sachanishu55@gmail.com <ArrowUpRight aria-hidden="true" className="size-5 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
            </a>
          </div>
          <footer className="mt-24 flex flex-col gap-3 border-t border-line pt-6 font-mono text-[11px] tracking-wider text-muted sm:flex-row sm:items-center sm:justify-between"><span>ISHU SACHAN © 2026</span><a href="#top" className="transition-colors hover:text-accent">BACK TO TOP ↑</a></footer>
        </div>
      </section>
    </>
  );
}
