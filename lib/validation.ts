import type { ResumeDraft } from "./types";

// Secret validation code
const VALID_CODE = "X3X6G547D67H35G4A2S45D23D234F52H3453AS452E345R245Y2345H3JGS";

export interface ValidationResult {
  isValid: boolean;
  error?: string;
  data?: ResumeDraft;
}

/**
 * Validates the JSON input and checks for required fields and secret code
 */
export function validateResumeJSON(input: string): ValidationResult {
  // Check for empty input
  if (!input || input.trim() === "") {
    return { isValid: false, error: "Input is empty. Please paste your JSON resume." };
  }

  // Try to parse JSON
  let parsed: unknown;
  try {
    parsed = JSON.parse(input);
  } catch {
    return { isValid: false, error: "Invalid JSON format. Please check your syntax." };
  }

  // Check if parsed is an object
  if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
    return { isValid: false, error: "JSON must be an object." };
  }

  const data = parsed as Record<string, unknown>;

  // Check for code field
  if (!("code" in data) || typeof data.code !== "string") {
    return { isValid: false, error: "Missing required field: code" };
  }

  // Validate the secret code
  if (data.code !== VALID_CODE) {
    return { isValid: false, error: "Invalid validation code. Access denied." };
  }

  // Check for required fields
  const requiredFields = ["basics", "skills", "experience", "education", "coverletter"];
  for (const field of requiredFields) {
    if (!(field in data)) {
      return { isValid: false, error: `Missing required field: ${field}` };
    }
  }

  // Validate basics object
  const basics = data.basics as Record<string, unknown>;
  const requiredBasicsFields = ["full_name", "headline", "email", "phone", "location", "summary"];
  for (const field of requiredBasicsFields) {
    if (!(field in basics)) {
      return { isValid: false, error: `Missing field in basics: ${field}` };
    }
  }

  // Validate location object
  const location = basics.location as Record<string, unknown>;
  if (typeof location !== "object" || location === null) {
    return { isValid: false, error: "Location must be an object with city, state, and country fields." };
  }
  const requiredLocationFields = ["city", "state", "country"];
  for (const field of requiredLocationFields) {
    if (!(field in location) || typeof location[field] !== "string") {
      return { isValid: false, error: `Missing or invalid field in location: ${field}` };
    }
  }

  // Validate skills array
  if (!Array.isArray(data.skills) || data.skills.length === 0) {
    return { isValid: false, error: "Skills must be a non-empty array." };
  }

  // Validate experience array
  if (!Array.isArray(data.experience) || data.experience.length === 0) {
    return { isValid: false, error: "Experience must be a non-empty array." };
  }

  // Validate each experience item has required GPT fields
  for (let i = 0; i < (data.experience as unknown[]).length; i++) {
    const exp = (data.experience as Record<string, unknown>[])[i];
    const requiredExpFields = ["company", "position", "location", "start_date", "highlights"];
    for (const field of requiredExpFields) {
      if (!(field in exp)) {
        return { isValid: false, error: `Missing field in experience[${i}]: ${field}` };
      }
    }
  }

  // Validate education array
  if (!Array.isArray(data.education) || data.education.length === 0) {
    return { isValid: false, error: "Education must be a non-empty array." };
  }

  // Validate each education item has required GPT fields
  for (let i = 0; i < (data.education as unknown[]).length; i++) {
    const edu = (data.education as Record<string, unknown>[])[i];
    const requiredEduFields = ["institution", "degree", "field_of_study", "start_date", "end_date"];
    for (const field of requiredEduFields) {
      if (!(field in edu)) {
        return { isValid: false, error: `Missing field in education[${i}]: ${field}` };
      }
    }
  }

  // Validate coverletter object
  const coverletter = data.coverletter as Record<string, unknown>;
  if (typeof coverletter.content !== "string" || coverletter.content.trim() === "") {
    return { isValid: false, error: "Cover letter content is required." };
  }

  return { isValid: true, data: data as unknown as ResumeDraft };
}

/**
 * Sample resume data for testing (GPT format)
 */
export const sampleResumeData: ResumeDraft = {
  code: "X3X6G547D67H35G4A2S45D23D234F52H3453AS452E345R245Y2345H3JGS",
  meta: {
    target_company: "Tech Innovations Inc.",
    application_date: "2026-05-26",
    validation: {
      timeline_ok: true,
      overlaps: [],
      total_years_experience: 8,
      jd_alignment_score: 92,
      remote_in_my_current_location_availability: true,
      is_fully_remote: true,
      mandatory_languages: ["English"]
    }
  },
  basics: {
    full_name: "Alex Johnson",
    headline: "Senior Software Engineer | Full Stack | React | Node.js | Cloud Architecture",
    email: "alex.johnson@email.com",
    phone: "+1 (555) 123-4567",
    location: {
      city: "San Francisco",
      state: "California",
      country: "USA"
    },
    linkedin: "https://www.linkedin.com/in/alexjohnson/",
    summary: "Senior Software Engineer with 8+ years of experience building scalable web applications and distributed systems. Strong expertise in React, Node.js, TypeScript, cloud architecture, and microservices. Proven track record of leading development teams, mentoring engineers, and delivering high-impact projects at fast-paced startups and Fortune 500 companies. Passionate about clean code, performance optimization, and creating exceptional user experiences."
  },
  skills: [
    {
      category: "Programming Languages",
      items: ["TypeScript", "JavaScript", "Python", "Go", "SQL", "Bash"]
    },
    {
      category: "Frontend Development",
      items: ["React", "Next.js", "Vue.js", "TailwindCSS", "HTML5", "CSS3", "Webpack"]
    },
    {
      category: "Backend Development",
      items: ["Node.js", "Express", "FastAPI", "Django", "REST APIs", "GraphQL", "Microservices"]
    },
    {
      category: "Cloud & DevOps",
      items: ["AWS", "Docker", "Kubernetes", "Terraform", "GitHub Actions", "CI/CD", "Prometheus"]
    },
    {
      category: "Databases",
      items: ["PostgreSQL", "MongoDB", "Redis", "Elasticsearch", "DynamoDB"]
    }
  ],
  experience: [
    {
      company: "TechCorp Inc.",
      position: "Senior Software Engineer",
      location: "San Francisco, CA",
      start_date: "2021-01",
      end_date: null,
      is_current: true,
      highlights: [
        "Led development of microservices architecture serving 10M+ daily active users with 99.9% uptime.",
        "Reduced API response time by 60% through caching strategies, query optimization, and infrastructure improvements.",
        "Mentored team of 5 junior developers, improving team velocity by 40% and establishing code review practices.",
        "Implemented CI/CD pipelines using GitHub Actions and Kubernetes, reducing deployment time from 2 hours to 15 minutes.",
        "Designed and built real-time analytics dashboard processing 1M+ events per minute using Kafka and ClickHouse.",
        "Collaborated with product managers and designers to define technical requirements and deliver features on schedule."
      ]
    },
    {
      company: "StartupXYZ",
      position: "Full Stack Developer",
      location: "Remote",
      start_date: "2018-03",
      end_date: "2020-12",
      is_current: false,
      highlights: [
        "Built customer-facing dashboard used by 500+ enterprise clients with React, TypeScript, and GraphQL.",
        "Developed real-time notification system using WebSockets and Redis pub/sub for instant updates.",
        "Integrated third-party APIs including Stripe, Twilio, and SendGrid for payments and communications.",
        "Collaborated with design team to improve UX, increasing user engagement by 35% and reducing churn.",
        "Implemented automated testing suite achieving 85% code coverage with Jest and Cypress.",
        "Participated in on-call rotation and maintained production systems with zero critical incidents."
      ]
    }
  ],
  education: [
    {
      institution: "University of California, Berkeley",
      degree: "Bachelor of Science (B.S.)",
      field_of_study: "Computer Science",
      start_date: "2014-08",
      end_date: "2018-05"
    }
  ],
  certifications: [
    {
      name: "AWS Solutions Architect – Professional",
      issuer: "Amazon Web Services",
      date: "2023-08"
    },
    {
      name: "Google Cloud Professional Developer",
      issuer: "Google",
      date: "2022-05"
    }
  ],
  coverletter: {
    meta: {
      id: "CL-AJ-2026-001",
      version: "1.0",
      created_at: "2026-05-26T12:00:00Z",
      updated_at: "2026-05-26T12:00:00Z"
    },
    job: {
      company: "Tech Innovations Inc.",
      position: "Senior Software Engineer",
      job_id: null
    },
    applicant: {
      full_name: "Alex Johnson",
      email: "alex.johnson@email.com",
      phone: "+1 (555) 123-4567",
      location: "San Francisco, USA"
    },
    content: "Dear Hiring Team,\n\nI am excited to apply for the Senior Software Engineer position. With more than 8 years of experience in full-stack development and distributed systems, I believe my background aligns strongly with your requirements.\n\nIn my current role at TechCorp Inc., I lead the development of microservices architecture serving over 10 million daily active users. I have been responsible for designing scalable backend systems using Node.js, TypeScript, and AWS while implementing CI/CD pipelines and monitoring practices for production systems.\n\nPreviously at StartupXYZ, I worked on customer-facing applications used by 500+ enterprise clients. Across my career, I have collaborated closely with product managers, designers, and cross-functional teams to deliver reliable and maintainable systems in fast-paced engineering environments.\n\nWhat particularly attracts me to this opportunity is the focus on innovation and building systems at scale. I genuinely enjoy working on challenging technical problems, mentoring other engineers, and transforming ideas into production-ready solutions.\n\nI would welcome the opportunity to contribute my engineering expertise and collaborative mindset to your team.\n\nThank you for your time and consideration. I look forward to discussing the opportunity further.\n\nSincerely,\nAlex Johnson"
  }
};
