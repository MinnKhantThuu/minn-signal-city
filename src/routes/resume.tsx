import { Link, createFileRoute } from '@tanstack/react-router';
import {
  ArrowLeft,
  ArrowUpRight,
  Code2,
  ContactRound,
  GraduationCap,
  Mail,
  MapPin,
  RadioTower,
  Sparkles,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  districts,
  education,
  experience,
  profile,
} from '@/data/portfolio';

export const Route = createFileRoute('/resume')({
  head: () => ({
    meta: [
      { title: 'Resume — Minn Khant Thu' },
      {
        name: 'description',
        content:
          'Experience, selected systems, technical capabilities, and education for Minn Khant Thu, Senior Flutter Developer.',
      },
    ],
  }),
  component: ResumePage,
});

const selectedSystems = districts.filter((district) =>
  ['broadcast', 'laboratory', 'commerce'].includes(district.id),
);

function ResumePage() {
  return (
    <main className="resume-shell">
      <div className="resume-aurora" aria-hidden="true" />

      <nav className="resume-nav" aria-label="Resume navigation">
        <Link to="/" className="resume-back-link">
          <ArrowLeft aria-hidden="true" /> Back to Signal City
        </Link>
        <span>Semantic view · No 3D required</span>
      </nav>

      <header className="resume-hero">
        <div className="resume-hero-copy">
          <p className="resume-eyebrow"><Sparkles aria-hidden="true" /> Product engineer · Bangkok</p>
          <h1>{profile.name}</h1>
          <h2>{profile.role}</h2>
          <p className="resume-lede">
            I build mobile product experiences and the systems behind them—from Flutter interfaces and hardware integrations to React administration, Node.js services, and production delivery.
          </p>
          <div className="resume-actions">
            <Button asChild>
              <a href={profile.links.linkedin} target="_blank" rel="noreferrer">
                <ContactRound aria-hidden="true" /> Connect on LinkedIn
              </a>
            </Button>
            <Button asChild variant="outline">
              <a href={profile.links.github} target="_blank" rel="noreferrer">
                <Code2 aria-hidden="true" /> View GitHub
              </a>
            </Button>
          </div>
        </div>

        <aside className="resume-signal-card" aria-label="Profile snapshot">
          <div className="resume-avatar-mark">MK</div>
          <dl>
            <div>
              <dt>Base</dt>
              <dd><MapPin aria-hidden="true" /> {profile.location}</dd>
            </div>
            <div>
              <dt>Focus</dt>
              <dd>Mobile products + connected systems</dd>
            </div>
            <div>
              <dt>Current signal</dt>
              <dd><span className="status-light" /> Signal channel open</dd>
            </div>
          </dl>
        </aside>
      </header>

      <div className="resume-layout">
        <aside className="resume-sidebar">
          <section aria-labelledby="capabilities-title">
            <p className="resume-section-index">01 / Capabilities</p>
            <h2 id="capabilities-title">A practical full-product stack.</h2>
            <div className="resume-tag-cloud">
              {districts
                .flatMap((district) => district.tags)
                .filter((tag, index, all) => all.indexOf(tag) === index)
                .slice(0, 18)
                .map((tag, index) => (
                  <Badge key={tag} variant={index < 5 ? 'default' : 'outline'}>{tag}</Badge>
                ))}
            </div>
          </section>

          <section aria-labelledby="contact-title">
            <p className="resume-section-index">02 / Contact</p>
            <h2 id="contact-title">Keep the signal open.</h2>
            <div className="resume-contact-list">
              <a href={profile.links.email}>
                <Mail aria-hidden="true" />
                <span>Email<small>Start a conversation</small></span>
              </a>
              <a href={profile.links.linkedin} target="_blank" rel="noreferrer">
                <ContactRound aria-hidden="true" />
                <span>LinkedIn<small>minn-khant-thu</small></span>
              </a>
              <a href={profile.links.github} target="_blank" rel="noreferrer">
                <Code2 aria-hidden="true" />
                <span>GitHub<small>@MinnKhantThuu</small></span>
              </a>
            </div>
          </section>
        </aside>

        <div className="resume-main-column">
          <section className="resume-section" aria-labelledby="experience-title">
            <div className="resume-section-heading">
              <div>
                <p className="resume-section-index">03 / Experience</p>
                <h2 id="experience-title">Built through production work.</h2>
              </div>
              <span>2021 → now</span>
            </div>
            <ol className="resume-timeline">
              {experience.map((item) => (
                <li key={`${item.company}-${item.period}`}>
                  <div className="timeline-node" aria-hidden="true" />
                  <p>{item.period}</p>
                  <div>
                    <h3>{item.role}</h3>
                    <strong>{item.company}</strong>
                    <span>{item.location}</span>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <section className="resume-section" aria-labelledby="systems-title">
            <div className="resume-section-heading">
              <div>
                <p className="resume-section-index">04 / Selected systems</p>
                <h2 id="systems-title">The surface and what powers it.</h2>
              </div>
              <RadioTower aria-hidden="true" />
            </div>
            <div className="resume-project-grid">
              {selectedSystems.map((district) => (
                <article key={district.id}>
                  <span>{district.number} · {district.eyebrow}</span>
                  <h3>{district.title}</h3>
                  <p>{district.description}</p>
                  <div className="resume-project-tags">
                    {district.tags.map((tag) => <Badge key={tag} variant="outline">{tag}</Badge>)}
                  </div>
                  {district.link ? (
                    <a href={district.link.href} target="_blank" rel="noreferrer">
                      {district.link.label} <ArrowUpRight aria-hidden="true" />
                    </a>
                  ) : null}
                </article>
              ))}
            </div>
          </section>

          <section className="resume-section" aria-labelledby="education-title">
            <div className="resume-section-heading">
              <div>
                <p className="resume-section-index">05 / Education</p>
                <h2 id="education-title">Learning beside the build loop.</h2>
              </div>
              <GraduationCap aria-hidden="true" />
            </div>
            <div className="resume-education-grid">
              {education.map((item) => (
                <article key={item.qualification}>
                  <span>{item.status}</span>
                  <h3>{item.qualification}</h3>
                  <p>{item.institution}</p>
                </article>
              ))}
            </div>
            <a
              className="credential-link"
              href="https://www.coursera.org/account/accomplishments/professional-cert/Y58HQNUJE3WX"
              target="_blank"
              rel="noreferrer"
            >
              Meta Android Developer Professional Certificate · October 2024
              <ArrowUpRight aria-hidden="true" />
            </a>
          </section>
        </div>
      </div>

      <footer className="resume-footer">
        <div>
          <span className="status-light" /> Signal channel ready
        </div>
        <p>Designed as a living map of {profile.name}&apos;s product journey.</p>
        <Link to="/">Re-enter Signal City <ArrowUpRight aria-hidden="true" /></Link>
      </footer>
    </main>
  );
}
