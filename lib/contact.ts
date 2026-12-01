import { CONTACT_EMAIL } from "@/lib/constants";

export const ROLES = [
  "Capital markets",
  "Secondary marketing",
  "Lock desk",
  "Pricing",
  "Technology / ops",
  "Other",
] as const;

export const MONTHLY_VOLUMES = [
  "Under $50M",
  "$50-200M",
  "$200-500M",
  "$500M+",
] as const;

export const CHANNELS = ["Retail", "Wholesale", "Correspondent"] as const;

export type Role = (typeof ROLES)[number];
export type MonthlyVolume = (typeof MONTHLY_VOLUMES)[number];
export type Channel = (typeof CHANNELS)[number];

export const FIELD_LIMITS = {
  fullName: 100,
  email: 254,
  company: 160,
  nmlsId: 12,
  pricingStack: 200,
  message: 1500,
} as const;

export const USER_FIELDS = [
  "fullName",
  "email",
  "company",
  "nmlsId",
  "role",
  "monthlyVolume",
  "channels",
  "pricingStack",
  "message",
] as const;

export type UserField = (typeof USER_FIELDS)[number];

export type ContactFormValues = {
  fullName: string;
  email: string;
  company: string;
  nmlsId: string;
  role: string;
  monthlyVolume: string;
  channels: string[];
  pricingStack: string;
  message: string;
  companyWebsite: string;
};

export type ContactSubmission = {
  fullName: string;
  email: string;
  company: string;
  nmlsId: string;
  role: Role;
  monthlyVolume: MonthlyVolume;
  channels: Channel[];
  pricingStack: string;
  message: string;
};

export type FieldErrors = Partial<Record<UserField, string>>;

export const SEND_FAILURE_MESSAGE = `We couldn't send your request. Please try again, or email ${CONTACT_EMAIL}.`;
export const RATE_LIMIT_MESSAGE = "Please wait a few minutes and try again.";
export const VALIDATION_MESSAGE = "Please correct the highlighted fields.";

const EMAIL_PATTERN =
  /^[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]+@[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?(?:\.[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?)+$/;

const NMLS_PATTERN = /^\d{1,12}$/;

export function emptyContactForm(): ContactFormValues {
  return {
    fullName: "",
    email: "",
    company: "",
    nmlsId: "",
    role: "",
    monthlyVolume: "",
    channels: [],
    pricingStack: "",
    message: "",
    companyWebsite: "",
  };
}

export function validateContactForm(values: ContactFormValues): FieldErrors {
  const errors: FieldErrors = {};
  const fullName = cleanLine(values.fullName);
  const email = cleanLine(values.email);
  const company = cleanLine(values.company);
  const nmlsId = cleanLine(values.nmlsId);
  const pricingStack = cleanLine(values.pricingStack);
  const message = cleanMessage(values.message);

  if (!fullName) {
    errors.fullName = "Enter your full name.";
  } else if (fullName.length > FIELD_LIMITS.fullName) {
    errors.fullName = `Full name must be ${FIELD_LIMITS.fullName} characters or fewer.`;
  }

  if (!email || email.length > FIELD_LIMITS.email || !EMAIL_PATTERN.test(email)) {
    errors.email = "Enter a valid work email.";
  }

  if (!company) {
    errors.company = "Enter your company or lender name.";
  } else if (company.length > FIELD_LIMITS.company) {
    errors.company = `Company name must be ${FIELD_LIMITS.company} characters or fewer.`;
  }

  if (nmlsId && !NMLS_PATTERN.test(nmlsId)) {
    errors.nmlsId = "Enter the numeric NMLS company ID, or leave this blank.";
  }

  if (!isRole(values.role)) {
    errors.role = "Select your role.";
  }

  if (!isMonthlyVolume(values.monthlyVolume)) {
    errors.monthlyVolume = "Select a monthly loan volume.";
  }

  if (!Array.isArray(values.channels) || values.channels.length === 0) {
    errors.channels = "Select at least one channel.";
  } else if (
    values.channels.length > CHANNELS.length ||
    values.channels.some((channel) => !isChannel(channel))
  ) {
    errors.channels = "Select a valid channel.";
  }

  if (pricingStack.length > FIELD_LIMITS.pricingStack) {
    errors.pricingStack = `Keep this to ${FIELD_LIMITS.pricingStack} characters or fewer.`;
  }

  if (!message) {
    errors.message = "Tell us what you would like to discuss.";
  } else if (message.length > FIELD_LIMITS.message) {
    errors.message = `Keep this to ${FIELD_LIMITS.message} characters or fewer.`;
  }

  return errors;
}

export type ParseResult =
  | { ok: true; honeypot: true }
  | { ok: true; honeypot: false; submission: ContactSubmission }
  | { ok: false; fields: FieldErrors };

export function parseContactRequest(body: unknown): ParseResult {
  if (!isRecord(body)) {
    return { ok: false, fields: {} };
  }

  if (isHoneypot(body.companyWebsite)) {
    return { ok: true, honeypot: true };
  }

  const fullName = readString(body.fullName);
  const email = readString(body.email);
  const company = readString(body.company);
  const nmlsId = readString(body.nmlsId);
  const role = readString(body.role);
  const monthlyVolume = readString(body.monthlyVolume);
  const pricingStack = readString(body.pricingStack);
  const message = readString(body.message);
  const channels = readChannels(body.channels);

  const typeErrors: FieldErrors = {};
  if (!fullName.ok) typeErrors.fullName = "Enter your full name.";
  if (!email.ok) typeErrors.email = "Enter a valid work email.";
  if (!company.ok) typeErrors.company = "Enter your company or lender name.";
  if (!nmlsId.ok) typeErrors.nmlsId = "Enter the numeric NMLS company ID, or leave this blank.";
  if (!role.ok) typeErrors.role = "Select your role.";
  if (!monthlyVolume.ok) typeErrors.monthlyVolume = "Select a monthly loan volume.";
  if (!pricingStack.ok) {
    typeErrors.pricingStack = `Keep this to ${FIELD_LIMITS.pricingStack} characters or fewer.`;
  }
  if (!message.ok) typeErrors.message = "Tell us what you would like to discuss.";
  if (!channels.ok) typeErrors.channels = "Select at least one channel.";

  if (
    !fullName.ok ||
    !email.ok ||
    !company.ok ||
    !nmlsId.ok ||
    !role.ok ||
    !monthlyVolume.ok ||
    !pricingStack.ok ||
    !message.ok ||
    !channels.ok
  ) {
    return { ok: false, fields: typeErrors };
  }

  const values: ContactFormValues = {
    fullName: fullName.value,
    email: email.value,
    company: company.value,
    nmlsId: nmlsId.value,
    role: role.value,
    monthlyVolume: monthlyVolume.value,
    channels: channels.value,
    pricingStack: pricingStack.value,
    message: message.value,
    companyWebsite: "",
  };

  const errors = validateContactForm(values);
  if (Object.keys(errors).length > 0) {
    return { ok: false, fields: errors };
  }

  return {
    ok: true,
    honeypot: false,
    submission: {
      fullName: cleanLine(values.fullName),
      email: cleanLine(values.email).toLowerCase(),
      company: cleanLine(values.company),
      nmlsId: cleanLine(values.nmlsId),
      role: values.role as Role,
      monthlyVolume: values.monthlyVolume as MonthlyVolume,
      channels: CHANNELS.filter((channel) => values.channels.includes(channel)),
      pricingStack: cleanLine(values.pricingStack),
      message: cleanMessage(values.message),
    },
  };
}

export function submissionRows(
  submission: ContactSubmission,
  audience: "internal" | "lender",
): Array<[string, string]> {
  return [
    ["Full name", submission.fullName],
    ["Work email", submission.email],
    ["Company / lender name", submission.company],
    ["NMLS company ID", submission.nmlsId || "Not provided"],
    ["Role", submission.role],
    ["Monthly loan volume", submission.monthlyVolume],
    ["Channels", submission.channels.join(", ")],
    ["Current pricing engine and/or LOS", submission.pricingStack || "Not provided"],
    [
      audience === "internal" ? "What they'd like to discuss" : "What you'd like to discuss",
      submission.message,
    ],
  ];
}

export function isEmailAddress(value: string): boolean {
  return value.length <= FIELD_LIMITS.email && EMAIL_PATTERN.test(value);
}

function isRole(value: string): value is Role {
  return (ROLES as readonly string[]).includes(value);
}

function isMonthlyVolume(value: string): value is MonthlyVolume {
  return (MONTHLY_VOLUMES as readonly string[]).includes(value);
}

function isChannel(value: string): value is Channel {
  return (CHANNELS as readonly string[]).includes(value);
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isHoneypot(value: unknown): boolean {
  if (value === undefined || value === null || value === "") return false;
  if (typeof value === "string") return value.length > 0;
  return true;
}

function readString(value: unknown): { ok: true; value: string } | { ok: false } {
  if (value === undefined || value === null) return { ok: true, value: "" };
  if (typeof value !== "string") return { ok: false };
  return { ok: true, value };
}

function readChannels(value: unknown): { ok: true; value: string[] } | { ok: false } {
  if (value === undefined || value === null) return { ok: false };
  if (!Array.isArray(value) || !value.every((item) => typeof item === "string")) {
    return { ok: false };
  }
  return { ok: true, value };
}

function cleanLine(value: string): string {
  return value.replace(/[\u0000-\u001F\u007F]/g, "").trim();
}

function cleanMessage(value: string): string {
  return value
    .replace(/\r\n/g, "\n")
    .replace(/\r/g, "")
    .replace(/[\u0000-\u0009\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .trim();
}
