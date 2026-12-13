export type ExperienceEntry = {
  id: string;
  role: string;
  organization: string | null;
  organizationUrl: string | null;
  mode: string | null;
  outcome: string | null;
  start: string | null; // YYYY-MM-DD
  end: string | "present" | null; // YYYY-MM-DD | "present"
  period: string | null; // free-text fallback when exact dates are unknown
  responsibilities: string[];
  certificate: {
    src: string;
    alt: string;
    width: number;
    height: number;
  } | null;
  published: boolean;
};

// Newest first.
export const experience: ExperienceEntry[] = [
  {
    id: "python-django-intern",
    role: "Python Django Development Intern",
    organization: "IT Together",
    organizationUrl: null,
    mode: "Remote",
    start: "2026-02-04",
    end: "2026-05-04",
    period: null,
    outcome:
      "Successfully completed the Python Django Development Internship and gained practical experience working on backend web development projects.",
    responsibilities: [
      "Python backend development",
      "Django and Django REST Framework development",
      "RESTful API development",
      "Database management using PostgreSQL, MySQL, and SQLite",
      "Authentication, authorization, testing, and debugging",
    ],
    certificate: {
      src: "/certificates/it-together-internship.webp",
      alt: "Certificate of Internship: Python Django Development Internship at IT Together, 4 February 2026 to 4 May 2026.",
      width: 1240,
      height: 1632,
    },
    published: true,
  },
];
