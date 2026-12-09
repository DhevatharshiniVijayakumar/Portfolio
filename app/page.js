import fs from "node:fs";
import path from "node:path";
import Image from "next/image";
import {
  profile,
  stats,
  about,
  focus,
  projects,
  skills,
  achievements,
  codingProfiles,
  education,
  certifications,
} from "../lib/data";
import Assistant, { TalkButton } from "./components/Assistant";
import { ScrollProgress, Spotlight, RoleTyper } from "./components/Effects";
import {
  ThemeToggle,
  NavLinks,
  PaletteButton,
  CountUp,
  Reveal,
  ParticleField,
  Tilt,
  CommandPalette,
  ContactForm,
} from "./components/Extras";

const navItems = [
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "achievements", label: "Achievements" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

const orbitInner = ["Python", "Flutter", "ESP32", "FastAPI"];
const orbitOuter = ["C++", "SQLite", "Streamlit", "DSA", "REST API"];

function Heading({ id, title, lede }) {
  return (
    <div className="heading" data-reveal>
      <h2 id={id}>{title}</h2>
      {lede && <p>{lede}</p>}
    </div>
  );
}

export default function Home() {
  const hasPhoto = fs.existsSync(
    path.join(process.cwd(), "public", "photo.jpg")
  );
  const marquee = [
    ...new Set([
      ...skills.flatMap((g) => g.items),
      ...projects.flatMap((p) => p.stack),
    ]),
  ];

  return (
    <>
      <ScrollProgress />
      <Spotlight />
      <Tilt />
      <Reveal />
      <CommandPalette
        sections={navItems}
        email={profile.email}
        links={profile.links}
      />
      <div className="aurora" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>

      <nav className="nav" aria-label="Main">
        <div className="wrap nav-inner">
          <a className="brand" href="#top" aria-label="Back to top">
            <span className="mark">DV</span>
            <span className="brand-name">{profile.name}</span>
          </a>
          <NavLinks items={navItems} hide="contact" />
          <div className="nav-tools">
            <PaletteButton />
            <ThemeToggle />
            <a className="btn small" href="#contact">Contact</a>
          </div>
        </div>
      </nav>

      <main id="top">
        <header className="hero">
          <ParticleField />
          <div className="wrap hero-grid">
            <div className="hero-text">
              <p className="badge">
                <span className="dot" aria-hidden="true" />
                {profile.availability}
              </p>
              <h1>
                Hi, I&apos;m
                <span className="name">{profile.name}</span>
              </h1>
              <p className="role">
                <RoleTyper />
              </p>
              <p className="lead">{profile.tagline}</p>
              <div className="actions">
                <TalkButton className="btn primary talk">
                  <span className="talk-dot" aria-hidden="true" />
                  Talk to my AI
                </TalkButton>
                <a className="btn" href="#projects">View projects</a>
                <a className="btn" href={profile.links.resume} download>
                  Resume
                </a>
              </div>
              <div className="social">
                <a href={profile.links.github}>GitHub</a>
                <a href={profile.links.linkedin}>LinkedIn</a>
                <a href={`mailto:${profile.email}`}>Email</a>
              </div>
            </div>

            <div className="portrait" aria-hidden={!hasPhoto}>
              <div className="orbit o1" aria-hidden="true">
                {orbitInner.map((t, i) => (
                  <span
                    className="chip"
                    key={t}
                    style={{ "--a": `${(360 / orbitInner.length) * i}deg` }}
                  >
                    <em>{t}</em>
                  </span>
                ))}
              </div>
              <div className="orbit o2" aria-hidden="true">
                {orbitOuter.map((t, i) => (
                  <span
                    className="chip"
                    key={t}
                    style={{ "--a": `${(360 / orbitOuter.length) * i + 20}deg` }}
                  >
                    <em>{t}</em>
                  </span>
                ))}
              </div>
              <div className="ring">
                {hasPhoto ? (
                  <Image
                    className="photo"
                    src="/photo.jpg"
                    alt={`Portrait of ${profile.name}`}
                    width={480}
                    height={480}
                    priority
                  />
                ) : (
                  <span className="photo initials">DV</span>
                )}
              </div>
            </div>
          </div>

          <div className="wrap">
            <dl className="stats">
              {stats.map((s) => (
                <div key={s.label}>
                  <dt><CountUp value={s.value} /></dt>
                  <dd>{s.label}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="marquee" aria-hidden="true">
            <div className="track">
              {[...marquee, ...marquee].map((t, i) => (
                <span key={t + i}>{t}</span>
              ))}
            </div>
          </div>
        </header>

        <section aria-labelledby="about">
          <div className="wrap">
            <Heading id="about" title="About me" />
            <div className="about">
              <div className="about-text" data-reveal>
                {about.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
              <ul className="focus">
                {focus.map((f) => (
                  <li className="spot" data-reveal key={f.title}>
                    <h3>{f.title}</h3>
                    <p>{f.text}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section aria-labelledby="projects">
          <div className="wrap">
            <Heading
              id="projects"
              title="Projects"
              lede="Two projects where I took an idea from problem to working prototype."
            />
            <div className="projects">
              {projects.map((p, idx) => (
                <article className="project spot" data-reveal data-tilt key={p.title}>
                  <header>
                    <div>
                      <span className="pnum">0{idx + 1}</span>
                      <h3>{p.title}</h3>
                      <div className="sub">{p.subtitle}</div>
                    </div>
                    <span className="year">{p.year}</span>
                  </header>
                  <p className="desc">{p.description}</p>
                  <ul className="points">
                    {p.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                  <ul className="tags" aria-label="Technologies used">
                    {p.stack.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ul>
                  <a className="link" href={p.github}>View on GitHub</a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section aria-labelledby="skills">
          <div className="wrap">
            <Heading id="skills" title="Technical skills" />
            <div className="skills">
              {skills.map((g) => (
                <div className="skill-card spot" data-reveal key={g.group}>
                  <h3>{g.group}</h3>
                  <ul>
                    {g.items.map((i) => (
                      <li key={i}>{i}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section aria-labelledby="achievements">
          <div className="wrap">
            <Heading id="achievements" title="Achievements and coding" />
            <div className="awards">
              {achievements.map((a) => (
                <div className="award spot" data-reveal key={a.title}>
                  <b>{a.title}</b>
                  <span>{a.detail}</span>
                  <small>{a.note}</small>
                </div>
              ))}
            </div>
            <div className="coding">
              {codingProfiles.map((c) => (
                <a className="code-card spot" data-reveal href={c.href} key={c.name}>
                  <span className="code-name">{c.name}</span>
                  <span className="code-value">{c.value}</span>
                  <span className="code-unit">{c.unit}</span>
                  {c.extra && <span className="code-extra">{c.extra}</span>}
                </a>
              ))}
            </div>
          </div>
        </section>

        <section aria-labelledby="education">
          <div className="wrap two-col">
            <div>
              <Heading id="education" title="Education" />
              <ol className="timeline">
                {education.map((e) => (
                  <li data-reveal key={e.level}>
                    <div className="tl-head">
                      <b>{e.level}</b>
                      <span className="score">{e.score}</span>
                    </div>
                    <div className="school">{e.school}</div>
                    <div className="yrs">{e.years}</div>
                  </li>
                ))}
              </ol>
            </div>
            <div>
              <Heading id="certifications" title="Certifications" />
              <ul className="certs">
                {certifications.map((c) => (
                  <li className="spot" data-reveal key={c.name}>
                    <b>{c.name}</b>
                    <span>{c.issuer}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section id="contact" aria-labelledby="contact-h">
          <div className="wrap">
            <div className="cta" data-reveal>
              <div className="cta-grid">
              <div>
              <h2 id="contact-h">Let&apos;s work together</h2>
              <p>
                I&apos;m looking for internships and projects in IoT, mobile and
                AI/ML. Send me an email, or ask my AI assistant anything about
                my work.
              </p>
              <div className="actions">
                <a className="btn primary" href={`mailto:${profile.email}`}>
                  Email me
                </a>
                <TalkButton className="btn talk">
                  <span className="talk-dot" aria-hidden="true" />
                  Talk to my AI
                </TalkButton>
                <a className="btn" href={profile.links.resume} download>
                  Download resume
                </a>
              </div>
              <ul className="contact-list">
                <li>
                  <span>Email</span>
                  <a href={`mailto:${profile.email}`}>{profile.email}</a>
                </li>
                <li>
                  <span>Phone</span>
                  <a href={`tel:${profile.phone.replace(/\s/g, "")}`}>
                    {profile.phone}
                  </a>
                </li>
                <li>
                  <span>GitHub</span>
                  <a href={profile.links.github}>Profile</a>
                </li>
                <li>
                  <span>LinkedIn</span>
                  <a href={profile.links.linkedin}>Profile</a>
                </li>
              </ul>
              </div>
              <ContactForm email={profile.email} />
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="wrap foot">
          <span>
            © {new Date().getFullYear()} {profile.name}
          </span>
          <a href="#top">Back to top</a>
        </div>
      </footer>

      <Assistant photo={hasPhoto} />
    </>
  );
}
