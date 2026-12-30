import ExternalArrow from "./ExternalArrow";
import TechnicalActivities from "./TechnicalActivities";
import BenchmarkGrid from "./BenchmarkGrid";
import SiteLink from "./SiteLink";
import Image from "next/image";
import type { CSSProperties } from "react";
import { homeContent, HomeSectionKey } from "@/data/homepage";
import { links } from "@/data/portfolio";
import BenchmarkFigure from "./BenchmarkFigure";
import HeroBackground from "./HeroBackground";
import { heroVariant } from "@/data/hero-variant";
import GPUKernelLab from "./gpu-lab/GPUKernelLab";

type Content<K extends HomeSectionKey> = (typeof homeContent)[K];
function SectionHeading({
  id,
  title,
  description,
  anchor = true,
}: {
  id: string;
  title: string;
  description?: string;
  anchor?: boolean;
}) {
  return (
    <div
      className="section-heading"
      id={anchor ? id : undefined}
      tabIndex={anchor ? -1 : undefined}
    >
      <h2 id={`${id}-title`}>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}
function Tags({ items }: { items: readonly string[] }) {
  return (
    <ul className="tags" aria-label="Technologies">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}
function ProjectRow({
  project,
}: {
  project: {
    title: string;
    desc: string;
    tech: readonly string[];
    link: string;
  };
}) {
  return (
    <article className="project-card">
      <h3>
        <SiteLink href={project.link}>{project.title}</SiteLink>
      </h3>
      <p>{project.desc}</p>
      <Tags items={project.tech} />
    </article>
  );
}
export function Hero({ content: c }: { content: Content<"hero"> }) {
  const performance = (
    <div className="hero-performance">
      {heroVariant !== "gpu-lab" && <BenchmarkGrid />}
      <div className="performance-project">
        <h2>{c.performance.title}</h2>
        <p>{c.performance.subtitle}</p>
      </div>
      <BenchmarkFigure benchmark={c.performance.benchmark} />
    </div>
  );
  return (
    <section
      className="hero"
      id={c.id}
      tabIndex={-1}
      aria-labelledby={`${c.id}-title`}
      data-hero-variant={heroVariant}
    >
      <HeroBackground variant={heroVariant} />
      <div className="hero-topline">
        <p className="eyebrow">
          {c.name} <span>{c.role}</span>
        </p>
        <SiteLink className="availability" href={links.email}>
          <span />
          {c.availability}
        </SiteLink>
      </div>
      <div className="hero-grid">
        <div className="hero-copy">
          <h1 id={`${c.id}-title`}>
            {c.headline} <em>{c.headlineAccent}</em>
          </h1>
          <p className="hero-description">{c.description}</p>
          <p className="hero-location">
            {c.education} <span>/</span> {c.location}
          </p>
          <div className="hero-actions">
            <SiteLink className="button button-primary" href={c.cta.href}>
              {c.cta.label} <span aria-hidden="true">↓</span>
            </SiteLink>
            <SiteLink className="button button-secondary" href={links.github}>
              GitHub
            </SiteLink>
          </div>
        </div>
        {heroVariant === "gpu-lab" ? <GPUKernelLab benchmark={c.performance.benchmark}>{performance}</GPUKernelLab> : performance}
      </div>
      <div className="credibility" aria-label="Profile highlights">
        {c.metrics.map((metric) => (
          <SiteLink href={metric.href} key={metric.label}>
            <strong className={metric.value.length > 10 ? "metric-focus" : ""}>
              {metric.value} {metric.suffix && <span>{metric.suffix}</span>}
            </strong>
            <p>{metric.label}</p>
          </SiteLink>
        ))}
      </div>
    </section>
  );
}
export function FeaturedEngineering({
  content: c,
}: {
  content: Content<"featured">;
}) {
  return (
    <section
      className="section featured-section"
      aria-labelledby={`${c.id}-title`}
    >
      <div className="featured-grid" id="fastinfer" tabIndex={-1}>
        <div className="featured-left">
          <div className="section-heading" id={c.id} tabIndex={-1}>
            <p className="eyebrow">{c.title}</p>
            <h2 id={`${c.id}-title`}>{c.project.title}</h2>
          </div>
          <p className="featured-description">{c.project.description}</p>
          <p className="featured-description">{c.project.evaluation}</p>
          <Tags items={c.project.technologies} />
          <ul className="engineering-principles">
            {c.principles.map((principle) => (
              <li key={principle.title}>
                <strong>{principle.title}</strong> {principle.description}
              </li>
            ))}
          </ul>
          <div className="featured-links">
            <SiteLink className="text-link" href={c.project.link}>
              {c.cta}
            </SiteLink>
            <SiteLink className="text-link" href={c.project.notes.href}>
              {c.project.notes.label}
            </SiteLink>
          </div>
        </div>
        <BenchmarkFigure benchmark={c.project.decodeBenchmark} glass />
      </div>
    </section>
  );
}
export function Experience({ content: c }: { content: Content<"experience"> }) {
  return (
    <section className="section" aria-labelledby={`${c.id}-title`}>
      <div className="experience-layout" id={c.id} tabIndex={-1}>
        <div className="experience-rail">
          <SectionHeading {...c} anchor={false} />
          <div className="experience-glance">
            <p className="eyebrow">{c.glance.title}</p>
            <dl>
              {c.glance.items.map((item) => (
                <div key={item.label}>
                  <dt>{item.label}</dt>
                  <dd>{item.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
        <div className="experience-list">
          <section
            className="professional-experience"
            aria-labelledby="professional-experience-title"
          >
            <h3
              id="professional-experience-title"
              className="experience-subheading"
            >
              {c.professionalTitle}
            </h3>
            {c.entries.map((job) => (
              <article
                className="experience-entry"
                key={`${job.company}-${job.role}`}
              >
                <div className="experience-content">
                  <div className="experience-top">
                    <p className="eyebrow company">
                      {job.companyUrl ? (
                        <SiteLink href={job.companyUrl}>{job.company}</SiteLink>
                      ) : (
                        job.company
                      )}
                    </p>
                    <span className="employment-type">
                      {job.type.toUpperCase()}
                    </span>
                  </div>
                  <h4>{job.role}</h4>
                  <p className="job-date">
                    {job.duration}
                    {job.location && ` / ${job.location}`}
                  </p>
                  {job.description && (
                    <p className="job-description">{job.description}</p>
                  )}
                  {job.bullets.length > 0 && (
                    <ul className="job-bullets">
                      {job.bullets.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                  )}
                  {job.technologies.length > 0 && (
                    <Tags items={job.technologies} />
                  )}
                </div>
              </article>
            ))}
          </section>
          <TechnicalActivities content={c.studentOrganizations} />
        </div>
      </div>
    </section>
  );
}
export function SelectedProjects({
  content: c,
}: {
  content: Content<"projects">;
}) {
  return (
    <section className="section" aria-labelledby={`${c.id}-title`}>
      <SectionHeading {...c} />
      <div className="projects-grid">
        {c.entries.map((project) => (
          <ProjectRow key={project.title} project={project} />
        ))}
      </div>
      <SiteLink className="text-link more-projects-link" href={c.cta.href}>
        {c.cta.label}
      </SiteLink>
    </section>
  );
}
export function Algorithms({ content: c }: { content: Content<"algorithms"> }) {
  return (
    <section className="algorithms section" aria-labelledby={`${c.id}-title`}>
      <div>
        <SectionHeading {...c} />
        <SiteLink className="text-link" href={c.cta.href}>
          {c.cta.label}
        </SiteLink>
      </div>
      <div className="rating-panel">
        <div className="knight-label">
          <span
            className="knight-emblem"
            style={{ "--knight-mask": `url("${c.badge}")` } as CSSProperties}
          >
            <span className="knight-emblem-surface">
              <Image
                src={c.badge}
                alt=""
                width={56}
                height={56}
                className="knight-emblem-image"
              />
              <span className="knight-reflection" aria-hidden="true" />
            </span>
          </span>
          <span>{c.rank}</span>
        </div>
        <strong>{c.rating}</strong>
        <p className="eyebrow">{c.ratingLabel}</p>
        <p className="rating-ranking">{c.ranking}</p>
      </div>
    </section>
  );
}
export function EngineeringNotes({
  content: c,
}: {
  content: Content<"notes">;
}) {
  return (
    <section
      className="section notes-section"
      aria-labelledby={`${c.id}-title`}
    >
      <SectionHeading {...c} />
      {c.entries.map((note) => (
        <div className="notes-preview" key={note.title}>
          <span className="note-glyph" aria-hidden="true">
            <ExternalArrow />
          </span>
          <div>
            <h3>{note.title}</h3>
            <p>{note.description}</p>
            <SiteLink className="text-link" href={note.cta.href}>
              {note.cta.label}
            </SiteLink>
          </div>
          <span className="eyebrow notes-format">
            {note.tags.join(" / ").toUpperCase()}
          </span>
        </div>
      ))}
    </section>
  );
}
export function About({ content: c }: { content: Content<"about"> }) {
  return (
    <section
      className="section about-section"
      aria-labelledby={`${c.id}-title`}
    >
      <div className="about-grid">
        <div className="portrait-wrap">
          <Image
            src={c.photo.src}
            alt={c.photo.alt}
            width={640}
            height={640}
            sizes="(max-width: 700px) 90vw, 360px"
            className="portrait"
          />
        </div>
        <div>
          <SectionHeading {...c} />
          {c.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <SiteLink
            className="button button-secondary about-contact"
            href={c.cta.href}
          >
            {c.cta.label}
          </SiteLink>
          <section
            className="about-interests"
            aria-labelledby="about-interests-title"
          >
            <h3 id="about-interests-title">{c.interests.label}</h3>
            <p>{c.interests.description}</p>
          </section>
        </div>
      </div>
    </section>
  );
}

export function Education({ content: c }: { content: Content<"education"> }) {
  return (
    <section
      className="section education-section"
      aria-labelledby={`${c.id}-title`}
    >
      <div className="education-columns">
        <div>
          <SectionHeading {...c} />
          <div className="education-details">
            {c.education.map((education) => (
              <article className="education-entry" key={education.university}>
                <h3>{education.university}</h3>
                <p>{education.degree}</p>
                <p className="mono">
                  {education.duration} · GPA {education.gpa}
                </p>
                <p className="coursework">{education.coursework.join(" / ")}</p>
              </article>
            ))}
          </div>
        </div>
        <div className="technical-skills">
          <h3>{c.skillsLabel}</h3>
          <div className="skill-groups">
            {c.skills.map((stack) => (
              <div
                className={`skill-group${stack.featured ? " skill-group-featured" : ""}`}
                key={stack.category}
              >
                <h4>{stack.category}</h4>
                <ul className="skill-list" role="list">
                  {stack.items.map((skill) => (
                    <li key={skill}>{skill}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
