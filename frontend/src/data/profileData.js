export const arrangementOptions = [
  { value: "on-site", label: "On site" },
  { value: "hybrid-remote", label: "Hybrid or remote" },
  { value: "remote", label: "Remote only" },
];

const baseWorkExperience = [
  {
    id: "work-1",
    jobTitle: "",
    company: "",
    startDate: "",
    endDate: "",
    description: "",
  },
];

const baseEducation = [
  {
    id: "edu-1",
    school: "",
    degree: "",
    fieldOfStudy: "",
    graduationYear: "",
  },
];

export function createId(prefix = "item") {
  const randomPart =
    typeof crypto !== "undefined" && crypto.randomUUID
      ? crypto.randomUUID()
      : Math.random().toString(36).slice(2);

  return `${prefix}-${randomPart}`;
}

export function createDefaultProfile(overrides = {}) {
  const safeOverrides =
    overrides && typeof overrides === "object" ? overrides : {};

  return {
    fullName: "Ahmed Ragab",
    email: "s-ahmed.ragab@zewailcity.edu.eg",
    currentRole: "Software Engineer",
    location: "Giza, Egypt",
    portfolio: "https://r4g4b.gitbook.io",
    linkedin: "linkedin.com/ahmed-ragab12",
    publicProfile: false,
    targetRole: "Exploit Developer",
    arrangement: "hybrid-remote",
    memberSince: "October 2026",
    updatedAt: null,
    ...safeOverrides,
    workExperience: (safeOverrides.workExperience ?? baseWorkExperience).map(
      (entry) => ({ ...entry }),
    ),
    education: (safeOverrides.education ?? baseEducation).map((entry) => ({
      ...entry,
    })),
  };
}

export function createWorkEntry() {
  return {
    id: createId("work"),
    jobTitle: "",
    company: "",
    startDate: "",
    endDate: "",
    description: "",
  };
}

export function createEducationEntry() {
  return {
    id: createId("edu"),
    school: "",
    degree: "",
    fieldOfStudy: "",
    graduationYear: "",
  };
}

export function getProfileCompleteness(profile) {
  const checks = [
    Boolean(profile.fullName?.trim()),
    Boolean(profile.email?.trim()),
    Boolean(profile.currentRole?.trim()),
    Boolean(profile.location?.trim()),
    Boolean(profile.portfolio?.trim() || profile.linkedin?.trim()),
    Boolean(profile.targetRole?.trim()),
    Boolean(
      profile.workExperience?.some(
        (entry) => entry.jobTitle?.trim() && entry.company?.trim(),
      ),
    ),
    Boolean(
      profile.education?.some(
        (entry) => entry.school?.trim() && entry.degree?.trim(),
      ),
    ),
  ];

  return Math.round((checks.filter(Boolean).length / checks.length) * 100);
}
