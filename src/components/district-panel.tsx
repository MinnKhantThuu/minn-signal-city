import {
  ArrowRight,
  ArrowUpRight,
  Code2,
  ContactRound,
  Mail,
} from 'lucide-react';
import { forwardRef } from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  districts,
  education,
  experience,
  profile,
  type District,
} from '@/data/portfolio';

type DistrictPanelProps = {
  district: District;
  onNext: () => void;
};

export const DistrictPanel = forwardRef<HTMLElement, DistrictPanelProps>(
  function DistrictPanel({ district, onNext }, ref) {
    return (
      <article
        ref={ref}
        className="district-panel"
        aria-labelledby="district-title"
      >
        <div className="district-panel-header">
          <div>
            <span className="district-index">District {district.number} / {districts.length.toString().padStart(2, '0')}</span>
            <p>{district.eyebrow}</p>
          </div>
          <div className="district-stat">
            <strong>{district.stat}</strong>
            <span>{district.statLabel}</span>
          </div>
        </div>

        <h2 id="district-title">{district.title}</h2>
        <p className="district-description">{district.description}</p>

        {district.id === 'transit' ? (
          <ol className="timeline-list">
            {experience.map((item) => (
              <li key={`${item.company}-${item.period}`}>
                <span>{item.period}</span>
                <div>
                  <strong>{item.role}</strong>
                  <p>{item.company} · {item.location}</p>
                </div>
              </li>
            ))}
          </ol>
        ) : null}

        {district.id === 'observatory' ? (
          <ul className="education-list">
            {education.map((item) => (
              <li key={item.qualification}>
                <span>{item.status}</span>
                <strong>{item.qualification}</strong>
                <p>{item.institution}</p>
              </li>
            ))}
          </ul>
        ) : null}

        {district.id === 'launch' ? (
          <div className="contact-grid">
            <a href={profile.links.github} target="_blank" rel="noreferrer">
              <Code2 aria-hidden="true" />
              <span>GitHub<small>@MinnKhantThuu</small></span>
            </a>
            <a href={profile.links.linkedin} target="_blank" rel="noreferrer">
              <ContactRound aria-hidden="true" />
              <span>LinkedIn<small>minn-khant-thu</small></span>
            </a>
            <a href={profile.links.email}>
              <Mail aria-hidden="true" />
              <span>Email<small>Start a conversation</small></span>
            </a>
          </div>
        ) : null}

        <div className="district-tags">
          {district.tags.map((tag, index) => (
            <Badge key={tag} variant={index === 0 ? 'default' : 'outline'}>
              {tag}
            </Badge>
          ))}
        </div>

        <div className="district-actions">
          {district.link ? (
            <Button asChild variant="outline">
              <a href={district.link.href} target="_blank" rel="noreferrer">
                {district.link.label} <ArrowUpRight aria-hidden="true" />
              </a>
            </Button>
          ) : null}
          <Button variant="ghost" onClick={onNext}>
            Next district <ArrowRight aria-hidden="true" />
          </Button>
        </div>
      </article>
    );
  },
);
