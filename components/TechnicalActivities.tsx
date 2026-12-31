import type { technicalActivities } from "@/data/activities";
import SiteLink from "./SiteLink";

export default function TechnicalActivities({
  content,
}: {
  content: typeof technicalActivities;
}) {
  return (
    <section
      className="student-organizations"
      aria-labelledby="student-organizations-title"
    >
      <h3 id="student-organizations-title" className="experience-subheading">
        {content.title}
      </h3>
      <div className="student-organization-grid">
        {content.entries.map((organization) => (
          <article className="student-organization" key={organization.organization}>
            <h4>
              <SiteLink href={organization.organizationUrl}>
                {[organization.organization, organization.institution]
                  .filter(Boolean)
                  .join(" · ")}
              </SiteLink>
            </h4>
            <p className="organization-meta">
              {[organization.role, organization.type, organization.dates]
                .filter(Boolean)
                .join(" · ")}
            </p>
            {organization.responsibilities?.length ? (
              <ul
                className="organization-responsibilities"
                aria-label="Leadership responsibilities"
              >
                {organization.responsibilities.map((responsibility) => (
                  <li key={responsibility}>{responsibility}</li>
                ))}
              </ul>
            ) : null}
            {organization.description && (
              <p className="organization-description">{organization.description}</p>
            )}
            {organization.technicalMetadata?.length ? (
              <p className="organization-metadata">
                {organization.technicalMetadata.join(" · ")}
              </p>
            ) : null}
          </article>
        ))}
      </div>
    </section>
  );
}
