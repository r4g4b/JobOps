const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function isValidEmail(value) {
  return EMAIL_PATTERN.test(String(value ?? "").trim());
}

export function isValidUrlLike(value) {
  const trimmed = String(value ?? "").trim();
  if (!trimmed) return true;

  try {
    const withProtocol = /^https?:\/\//i.test(trimmed)
      ? trimmed
      : `https://${trimmed}`;
    const url = new URL(withProtocol);
    return Boolean(url.hostname && url.hostname.includes("."));
  } catch {
    return false;
  }
}

export function getPasswordIssue(password) {
  if (!password) return "Enter a password.";
  if (password.length < 8) return "Use at least 8 characters.";
  if (!/[A-Za-z]/.test(password) || !/\d/.test(password)) {
    return "Include at least one letter and one number.";
  }
  return "";
}

export function getPasswordStrength(password = "") {
  let score = 0;

  if (password.length >= 8) score += 1;
  if (/[A-Z]/.test(password) && /[a-z]/.test(password)) score += 1;
  if (/\d/.test(password)) score += 1;
  if (/[^A-Za-z0-9]/.test(password) || password.length >= 12) score += 1;

  const labels = ["Too short", "Weak", "Fair", "Good", "Strong"];
  const tones = [
    "bg-gray-200 dark:bg-gray-700",
    "bg-red-500",
    "bg-amber-500",
    "bg-emerald-500",
    "bg-emerald-600",
  ];

  return {
    score,
    label: labels[score],
    tone: tones[score],
  };
}

export function validateRegister(values) {
  const errors = {};
  const fullName = String(values.fullName ?? "").trim();
  const email = String(values.email ?? "").trim();

  if (!fullName) {
    errors.fullName = "Enter your full name.";
  } else if (fullName.length < 2) {
    errors.fullName = "Your name needs at least 2 characters.";
  }

  if (!email) {
    errors.email = "Enter your email address.";
  } else if (!isValidEmail(email)) {
    errors.email = "Enter a valid email address, such as name@example.com.";
  }

  const passwordIssue = getPasswordIssue(values.password);
  if (passwordIssue) errors.password = passwordIssue;

  if (!values.confirmPassword) {
    errors.confirmPassword = "Confirm your password.";
  } else if (values.confirmPassword !== values.password) {
    errors.confirmPassword = "The passwords do not match.";
  }

  if (!values.acceptedTerms) {
    errors.acceptedTerms =
      "Accept the Terms of Service and Privacy Policy to continue.";
  }

  return errors;
}

export function validateProfile(values) {
  const errors = {};

  if (!String(values.fullName ?? "").trim()) {
    errors.fullName = "Enter your full name.";
  }

  if (!String(values.email ?? "").trim()) {
    errors.email = "Enter your email address.";
  } else if (!isValidEmail(values.email)) {
    errors.email = "Enter a valid email address.";
  }

  if (String(values.portfolio ?? "").trim() && !isValidUrlLike(values.portfolio)) {
    errors.portfolio = "Enter a valid URL, such as https://your-site.com.";
  }

  if (String(values.linkedin ?? "").trim() && !isValidUrlLike(values.linkedin)) {
    errors.linkedin = "Enter a valid LinkedIn URL or handle.";
  }

  const workErrors = {};
  (values.workExperience ?? []).forEach((entry) => {
    const hasContent = ["jobTitle", "company", "startDate", "endDate", "description"].some(
      (field) => String(entry[field] ?? "").trim(),
    );

    if (!hasContent) return;

    const entryErrors = {};
    if (!String(entry.jobTitle ?? "").trim()) {
      entryErrors.jobTitle = "Add the job title.";
    }
    if (!String(entry.company ?? "").trim()) {
      entryErrors.company = "Add the company name.";
    }
    if (Object.keys(entryErrors).length) workErrors[entry.id] = entryErrors;
  });

  if (Object.keys(workErrors).length) errors.workExperience = workErrors;

  const educationErrors = {};
  (values.education ?? []).forEach((entry) => {
    const hasContent = ["school", "degree", "fieldOfStudy", "graduationYear"].some(
      (field) => String(entry[field] ?? "").trim(),
    );

    if (!hasContent) return;

    const entryErrors = {};
    if (!String(entry.school ?? "").trim()) {
      entryErrors.school = "Add the school or university.";
    }
    if (!String(entry.degree ?? "").trim()) {
      entryErrors.degree = "Add the degree.";
    }
    if (Object.keys(entryErrors).length) educationErrors[entry.id] = entryErrors;
  });

  if (Object.keys(educationErrors).length) errors.education = educationErrors;

  return errors;
}

export function validateEmailChange(email) {
  if (!String(email ?? "").trim()) return "Enter your email address.";
  if (!isValidEmail(email)) return "Enter a valid email address.";
  return "";
}

export function validatePasswordChange(values) {
  const errors = {};

  if (!values.currentPassword) {
    errors.currentPassword = "Enter your current password.";
  }

  const passwordIssue = getPasswordIssue(values.newPassword);
  if (passwordIssue) errors.newPassword = passwordIssue;

  if (!values.confirmPassword) {
    errors.confirmPassword = "Confirm your new password.";
  } else if (values.confirmPassword !== values.newPassword) {
    errors.confirmPassword = "The passwords do not match.";
  }

  return errors;
}
