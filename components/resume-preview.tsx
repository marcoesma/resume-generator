"use client";

import type { ResumeDraft, TemplateType } from "@/lib/types";

interface ResumePreviewProps {
  data: ResumeDraft;
  template: TemplateType;
}

export function ResumePreview({ data, template }: ResumePreviewProps) {
  const { basics, skills, experience, education, certifications } = data;

  const formatDate = (dateStr: string | null, isCurrent?: boolean): string => {
    if (isCurrent || !dateStr) return "Present";
    const [year, month] = dateStr.split("-");
    const date = new Date(parseInt(year), parseInt(month) - 1);
    return date.toLocaleDateString("en-US", { month: "short", year: "numeric" });
  };

  const formatLocation = (location: {
    city: string;
    state: string;
    country: string;
  }) => `${location.city}, ${location.country}`;

  const basePageStyle: React.CSSProperties = {
    width: "190mm",
    maxWidth: "190mm",
    minHeight: "277mm",
    margin: "0 auto",
    padding: "16mm 12mm",
    backgroundColor: "#ffffff",
    color: "#000000",
    boxSizing: "border-box",
    fontFamily: "Arial, Helvetica, sans-serif",
    textAlign: "left",
  };

  if (template === "style1") {
    return (
      <div id="resume-preview" style={{ ...basePageStyle, fontSize: "12px", lineHeight: "1.45" }}>
        <header style={{ marginBottom: "28px" }}>
          <div style={{ display: "flex", alignItems: "baseline", gap: "14px", flexWrap: "wrap" }}>
            <h1 style={{ fontSize: "28px", fontWeight: 700, margin: 0 }}>
              {basics.full_name}
            </h1>
            <h2 style={{ fontSize: "18px", fontWeight: 700, margin: 0 }}>
              {basics.headline}
            </h2>
          </div>

          <div style={{ marginTop: "22px", fontSize: "11px", display: "flex", flexWrap: "wrap", gap: "5px" }}>
            <span>{formatLocation(basics.location)}</span>
            <span>|</span>
            <span>{basics.phone}</span>
            <span>|</span>
            <span>{basics.email}</span>
            {basics.linkedin && (
              <>
                <span>|</span>
                <a href={basics.linkedin} style={{ color: "#0000ee", textDecoration: "underline" }}>
                  Linkedin
                </a>
              </>
            )}
          </div>
        </header>

        <SectionTitle title="Summary" />
        <section style={{ marginBottom: "24px" }}>
          {basics.summary.split("\n\n").map((paragraph, idx) => (
            <p key={idx} style={{ marginBottom: "10px" }}>{paragraph}</p>
          ))}
        </section>

        <SectionTitle title="Education" />
        <section style={{ marginBottom: "24px" }}>
          {education.map((edu, idx) => (
            <div key={idx} style={{ marginBottom: "12px" }}>
              <div style={{ fontWeight: 700 }}>{edu.degree} in {edu.field_of_study}</div>
              <div>{edu.institution}</div>
              <div>{formatDate(edu.start_date)} - {formatDate(edu.end_date)}</div>
            </div>
          ))}
        </section>

        <SectionTitle title="Skills" />
        <ul style={{ margin: "0 0 28px 22px", padding: 0 }}>
          {skills.map((skillGroup, idx) => (
            <li key={idx} style={{ marginBottom: "4px" }}>
              <strong>{skillGroup.category}: </strong>
              {skillGroup.items.join(", ")}
            </li>
          ))}
        </ul>

        <SectionTitle title="Experience" />
        {experience.map((exp, idx) => (
          <div
            key={idx}
            className="page-break-inside-avoid"
            style={{
              marginBottom: "28px",
            }}
          >
            <h3 style={{ fontSize: "13px", fontWeight: 700, margin: 0 }}>{exp.position}</h3>
            <div style={{ fontWeight: 700 }}>{exp.company} - {exp.location}</div>
            <div style={{ marginBottom: "10px" }}>
              {formatDate(exp.start_date)} - {formatDate(exp.end_date, exp.is_current)}
            </div>
            <ul style={{ margin: "0 0 0 22px", padding: 0 }}>
              {exp.highlights.map((highlight, highlightIdx) => (
                <li
                  key={highlightIdx}
                  style={{
                    marginBottom: "4px",
                    breakInside: "avoid",
                    pageBreakInside: "avoid",
                  }}
                >{highlight}</li>
              ))}
            </ul>
          </div>
        ))}

        {certifications?.length > 0 && (
          <>
            <SectionTitle title="Certifications" />
            <ul style={{ margin: "0 0 0 22px", padding: 0 }}>
              {certifications.map((cert, idx) => (
                <li key={idx} style={{ marginBottom: "4px" }}>
                  {cert.name} | {cert.issuer} | {cert.date}
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
    );
  }

  if (template === "style2") {
    return (
      <div id="resume-preview" style={{ ...basePageStyle, padding: "12mm 13mm", fontSize: "12px", color: "#4b5563" }}>
        <header style={{ display: "grid", gridTemplateColumns: "1fr auto", gap: "20px", marginBottom: "28px" }}>
          <div>
            <h1 style={{ fontSize: "28px", letterSpacing: "3px", fontWeight: 700, margin: 0, color: "#374151" }}>
              {basics.full_name}
            </h1>
            <h2 style={{ fontSize: "13px", letterSpacing: "2px", fontWeight: 700, marginTop: "12px", color: "#6b7280" }}>
              {basics.headline}
            </h2>
          </div>

          <div style={{ fontSize: "12px", textAlign: "right", lineHeight: "1.9", color: "#000000" }}>
            <div>{basics.phone} <strong style={{ letterSpacing: "2px", color: "#6b7280" }}> PHONE</strong></div>
            <div>{formatLocation(basics.location)} <strong style={{ letterSpacing: "2px", color: "#6b7280" }}> ADDRESS</strong></div>
            <div>{basics.email} <strong style={{ letterSpacing: "2px", color: "#6b7280" }}> EMAIL</strong></div>
          </div>
        </header>

        <hr style={{ border: 0, borderTop: "1px solid #6b7280", marginBottom: "24px" }} />

        <SpacedTitle title="SUMMARY" />
        <p style={{ lineHeight: "1.45", marginBottom: "24px" }}>{basics.summary}</p>

        <SpacedTitle title="KEY SKILLS" />
        <ul style={{ margin: "0 0 32px 18px", padding: 0, lineHeight: "1.45" }}>
          {skills.map((skillGroup, idx) => (
            <li key={idx} style={{ marginBottom: "8px" }}>
              <strong>{skillGroup.category}: </strong>
              {skillGroup.items.join(", ")}
            </li>
          ))}
        </ul>

        <SpacedTitle title="EDUCATION" />
        {education.map((edu, idx) => (
          <div key={idx} style={{ marginBottom: "16px" }}>
            <div style={{ fontWeight: 700, color: "#374151" }}>
              {edu.degree} in {edu.field_of_study}
            </div>
            <div>{formatDate(edu.start_date)} - {formatDate(edu.end_date)} | {edu.institution}</div>
          </div>
        ))}

        <SpacedTitle title="EXPERIENCE" />
        {experience.map((exp, idx) => (
          <div key={idx} style={{ marginBottom: "24px", breakInside: "avoid" }}>
            <h3 style={{ margin: 0, fontSize: "13px", fontWeight: 700, color: "#374151" }}>{exp.position}</h3>
            <div style={{ marginBottom: "10px" }}>
              {formatDate(exp.start_date)} - {formatDate(exp.end_date, exp.is_current)} | {exp.company} | {exp.location}
            </div>
            <ul style={{ margin: "0 0 0 18px", padding: 0 }}>
              {exp.highlights.map((highlight, highlightIdx) => (
                <li key={highlightIdx} style={{ marginBottom: "5px" }}>{highlight}</li>
              ))}
            </ul>
          </div>
        ))}

        {certifications?.length > 0 && (
          <>
            <SpacedTitle title="CERTIFICATIONS" />
            <ul style={{ margin: "0 0 0 18px", padding: 0 }}>
              {certifications.map((cert, idx) => (
                <li key={idx}>{cert.name} | {cert.issuer} | {cert.date}</li>
              ))}
            </ul>
          </>
        )}
      </div>
    );
  }

  if (template === "style3") {
    return (
      <div id="resume-preview" style={{ ...basePageStyle, padding: "0", fontSize: "10px", lineHeight: "1.35" }}>
        <div style={{ backgroundColor: "#e5e5e5", padding: "12mm 14mm" }}>
          <h1 style={{ margin: 0, fontSize: "22px", letterSpacing: "2px", color: "#333333" }}>
            {basics.full_name.toUpperCase()}
          </h1>
          <h2 style={{ margin: "8px 0 10px", fontSize: "13px", fontWeight: 400 }}>
            {basics.headline}
          </h2>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "6px 30px", fontSize: "9px" }}>
            <div>✉ {basics.email}</div>
            <div>☎ {basics.phone}</div>
            <div>📍 {formatLocation(basics.location)}</div>
            <div>in Linkedin</div>
          </div>
        </div>

        <div style={{ padding: "8mm 14mm" }}>
          <CenteredLineTitle title="SUMMARY" />
          <p style={{ marginBottom: "12px" }}>{basics.summary}</p>

          <CenteredLineTitle title="SKILLS & TOOLS" />
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px 28px", marginBottom: "14px" }}>
            {skills.map((skillGroup, idx) => (
              <div key={idx}>
                <strong>{skillGroup.category}</strong>
                <br />
                {skillGroup.items.join(", ")}
              </div>
            ))}
          </div>

          <CenteredLineTitle title="EDUCATION" />
          {education.map((edu, idx) => (
            <div key={idx} style={{ display: "grid", gridTemplateColumns: "90px 1fr", gap: "12px", marginBottom: "12px" }}>
              <div>{formatDate(edu.start_date)} – {formatDate(edu.end_date)}</div>
              <div>
                <strong>{edu.degree} in {edu.field_of_study}</strong>
                <br />
                {edu.institution}
              </div>
            </div>
          ))}

          <CenteredLineTitle title="PROFESSIONAL EXPERIENCE" />
          {experience.map((exp, idx) => (
            <div key={idx} style={{ display: "grid", gridTemplateColumns: "90px 1fr", gap: "12px", marginBottom: "14px", breakInside: "avoid" }}>
              <div>
                {formatDate(exp.start_date)} - {formatDate(exp.end_date, exp.is_current)}
                <br />
                {exp.location}
              </div>
              <div>
                <strong>{exp.company}</strong>
                <br />
                {exp.position}
                <ul style={{ margin: "4px 0 0 0", paddingLeft: "10px" }}>
                  {exp.highlights.map((highlight, highlightIdx) => (
                    <li key={highlightIdx}>{highlight}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}

          {certifications?.length > 0 && (
            <>
              <CenteredLineTitle title="CERTIFICATIONS" />
              {certifications.map((cert, idx) => (
                <div key={idx}>{cert.name} | {cert.issuer} | {cert.date}</div>
              ))}
            </>
          )}
        </div>
      </div>
    );
  }

  return (
    <div
      id="resume-preview"
      style={{
        ...basePageStyle,
        padding: "14mm",
        fontFamily: "Georgia, serif",
        fontSize: "12px",
        lineHeight: "1.5",
      }}
    >
      <header style={{ borderBottom: "2px solid #94a3b8", paddingBottom: "16px", marginBottom: "24px" }}>
        <h1 style={{ fontSize: "32px", fontWeight: 400, color: "#1f2937", margin: 0 }}>
          {basics.full_name}
        </h1>
        <p style={{ fontFamily: "Courier New, monospace", fontSize: "12px", fontWeight: 700, marginTop: "12px" }}>
          {basics.headline.toUpperCase()}
        </p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", fontSize: "12px", color: "#374151" }}>
          <span>{formatLocation(basics.location)}</span>
          <span>|</span>
          <span>{basics.email}</span>
          {basics.linkedin && (
            <>
              <span>|</span>
              <a href={basics.linkedin} style={{ color: "#1d4ed8", textDecoration: "underline" }}>
                Linkedin
              </a>
            </>
          )}
        </div>
      </header>

      <BlueSection title="Professional Summary" />
      <div style={{ marginBottom: "22px" }}>
        {basics.summary.split("\n\n").map((paragraph, idx) => (
          <p key={idx}>{paragraph}</p>
        ))}
      </div>

      <BlueSection title="Technical Skills" />
      <div style={{ marginBottom: "22px" }}>
        {skills.map((skillGroup, idx) => (
          <p key={idx}>
            <strong>{skillGroup.category}: </strong>
            {skillGroup.items.join(", ")}
          </p>
        ))}
      </div>

      <BlueSection title="Professional Experience" />
      {experience.map((exp, idx) => (
        <div key={idx} style={{ marginBottom: "20px", breakInside: "avoid" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr auto", gap: "12px" }}>
            <div>
              <strong>{exp.position}</strong>
              <div>{exp.company} — {exp.location}</div>
            </div>
            <div>{formatDate(exp.start_date)} – {formatDate(exp.end_date, exp.is_current)}</div>
          </div>
          <ul style={{ listStyle: "none", padding: 0, margin: "10px 0 0 0" }}>
            {exp.highlights.map((highlight, highlightIdx) => (
              <li key={highlightIdx} style={{ display: "grid", gridTemplateColumns: "18px 1fr", marginBottom: "6px" }}>
                <span>–</span>
                <span>{highlight}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}

      <BlueSection title="Education" />
      {education.map((edu, idx) => (
        <div key={idx} style={{ marginBottom: "12px" }}>
          <strong>{edu.institution}</strong>
          <div>{edu.degree} in {edu.field_of_study}</div>
          <div>{formatDate(edu.start_date)} – {formatDate(edu.end_date)}</div>
        </div>
      ))}

      {certifications?.length > 0 && (
        <>
          <BlueSection title="Certifications" />
          {certifications.map((cert, idx) => (
            <div key={idx}>
              <strong>{cert.name}</strong> — {cert.issuer} | {cert.date}
            </div>
          ))}
        </>
      )}
    </div>
  );
}

function SectionTitle({ title }: { title: string }) {
  return (
    <h2 style={{ fontSize: "20px", fontWeight: 700, margin: "0 0 18px 0" }}>
      {title}
    </h2>
  );
}

function SpacedTitle({ title }: { title: string }) {
  return (
    <h2
      style={{
        fontSize: "15px",
        letterSpacing: "5px",
        fontWeight: 700,
        color: "#111827",
        margin: "24px 0 14px",
      }}
    >
      {title}
    </h2>
  );
}

function CenteredLineTitle({ title }: { title: string }) {
  return (
    <div style={{ borderTop: "1px solid #999", borderBottom: "1px solid #999", textAlign: "center", fontWeight: 700, letterSpacing: "1px", margin: "12px 0 8px", padding: "2px 0" }}>
      {title}
    </div>
  );
}

function BlueSection({ title }: { title: string }) {
  return (
    <h2 style={{ fontSize: "17px", fontWeight: 700, color: "#475569", margin: "0 0 12px 0" }}>
      {title}
    </h2>
  );
}