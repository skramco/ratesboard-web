import { isEmailAddress } from "@/lib/contact";

export const INVESTOR_TYPES = [
  "Bank",
  "Credit union",
  "Independent mortgage company",
  "Aggregator",
  "Non-QM investor",
  "Other",
] as const;

export const ACTIVE_SELLERS = ["1 to 25", "26 to 100", "101 to 300", "More than 300"] as const;

export const PRODUCTS = [
  "Conventional",
  "FHA",
  "VA",
  "USDA",
  "Jumbo",
  "Non-QM",
  "Second liens and HELOC",
] as const;

export const BUY_CHANNELS = ["Best efforts", "Mandatory", "Bulk", "Non-delegated"] as const;

export const RATE_SHEET_METHODS = [
  "Email to sellers",
  "Seller portal download",
  "File feed or API",
  "Through another pricing engine",
  "More than one of these",
] as const;

export const INVESTOR_LIMITS = {
  company: 160,
  fullName: 100,
  title: 120,
  email: 254,
  phone: 40,
  invite: 1500,
} as const;

export const INVESTOR_FIELDS = [
  "company",
  "investorType",
  "activeSellers",
  "products",
  "channels",
  "fullName",
  "title",
  "email",
  "phone",
  "rateSheetMethod",
  "invite",
  "consent",
] as const;

export type InvestorField = (typeof INVESTOR_FIELDS)[number];
export type InvestorErrors = Partial<Record<InvestorField, string>>;

export type InvestorFormValues = {
  company: string;
  investorType: string;
  activeSellers: string;
  products: string[];
  channels: string[];
  fullName: string;
  title: string;
  email: string;
  phone: string;
  rateSheetMethod: string;
  invite: string;
  consent: boolean;
  companyWebsite: string;
};

export type InvestorSubmission = Omit<InvestorFormValues, "companyWebsite" | "consent">;

export function emptyInvestorForm(): InvestorFormValues {
  return {
    company: "",
    investorType: "",
    activeSellers: "",
    products: [],
    channels: [],
    fullName: "",
    title: "",
    email: "",
    phone: "",
    rateSheetMethod: RATE_SHEET_METHODS[0],
    invite: "",
    consent: false,
    companyWebsite: "",
  };
}

export function validateInvestorForm(values: InvestorFormValues): InvestorErrors {
  const errors: InvestorErrors = {};
  const company = cleanLine(values.company);
  const fullName = cleanLine(values.fullName);
  const title = cleanLine(values.title);
  const email = cleanLine(values.email);
  const phone = cleanLine(values.phone);
  const invite = cleanText(values.invite);

  if (!company) errors.company = "Enter your company name.";
  else if (company.length > INVESTOR_LIMITS.company) {
    errors.company = `Company name must be ${INVESTOR_LIMITS.company} characters or fewer.`;
  }

  if (!oneOf(INVESTOR_TYPES, values.investorType)) errors.investorType = "Choose an investor type.";
  if (!oneOf(ACTIVE_SELLERS, values.activeSellers)) errors.activeSellers = "Choose a range.";

  if (!validList(PRODUCTS, values.products)) errors.products = "Choose at least one product.";
  if (!validList(BUY_CHANNELS, values.channels)) errors.channels = "Choose at least one way you buy.";

  if (!fullName) errors.fullName = "Enter your name.";
  else if (fullName.length > INVESTOR_LIMITS.fullName) {
    errors.fullName = `Name must be ${INVESTOR_LIMITS.fullName} characters or fewer.`;
  }

  if (title.length > INVESTOR_LIMITS.title) {
    errors.title = `Keep this to ${INVESTOR_LIMITS.title} characters or fewer.`;
  }

  if (!email || !isEmailAddress(email)) errors.email = "Enter a valid work email.";

  if (phone.length > INVESTOR_LIMITS.phone || (phone && !/^[0-9+().\-\s x]+$/i.test(phone))) {
    errors.phone = "Enter a phone number, or leave this blank.";
  }

  if (!oneOf(RATE_SHEET_METHODS, values.rateSheetMethod)) {
    errors.rateSheetMethod = "Choose how you send rate sheets.";
  }

  if (invite.length > INVESTOR_LIMITS.invite) {
    errors.invite = `Keep this to ${INVESTOR_LIMITS.invite} characters or fewer.`;
  }

  if (values.consent !== true) {
    errors.consent = "Confirm you can represent this company.";
  }

  return errors;
}

export type InvestorParseResult =
  | { ok: true; honeypot: true }
  | { ok: true; honeypot: false; submission: InvestorSubmission }
  | { ok: false; fields: InvestorErrors };

export function parseInvestorRequest(body: unknown): InvestorParseResult {
  if (typeof body !== "object" || body === null || Array.isArray(body)) {
    return { ok: false, fields: {} };
  }
  const record = body as Record<string, unknown>;

  const website = record.companyWebsite;
  if (website !== undefined && website !== null && website !== "") {
    return { ok: true, honeypot: true };
  }

  const values: InvestorFormValues = {
    company: str(record.company),
    investorType: str(record.investorType),
    activeSellers: str(record.activeSellers),
    products: list(record.products),
    channels: list(record.channels),
    fullName: str(record.fullName),
    title: str(record.title),
    email: str(record.email),
    phone: str(record.phone),
    rateSheetMethod: str(record.rateSheetMethod),
    invite: str(record.invite),
    consent: record.consent === true,
    companyWebsite: "",
  };

  const errors = validateInvestorForm(values);
  if (Object.keys(errors).length > 0) return { ok: false, fields: errors };

  return {
    ok: true,
    honeypot: false,
    submission: {
      company: cleanLine(values.company),
      investorType: values.investorType,
      activeSellers: values.activeSellers,
      products: PRODUCTS.filter((item) => values.products.includes(item)),
      channels: BUY_CHANNELS.filter((item) => values.channels.includes(item)),
      fullName: cleanLine(values.fullName),
      title: cleanLine(values.title),
      email: cleanLine(values.email).toLowerCase(),
      phone: cleanLine(values.phone),
      rateSheetMethod: values.rateSheetMethod,
      invite: cleanText(values.invite),
    },
  };
}

export function investorRows(submission: InvestorSubmission): Array<[string, string]> {
  return [
    ["Company", submission.company],
    ["Investor type", submission.investorType],
    ["Active sellers today", submission.activeSellers],
    ["Products", submission.products.join(", ")],
    ["How they buy", submission.channels.join(", ")],
    ["Name", submission.fullName],
    ["Title", submission.title || "Not provided"],
    ["Work email", submission.email],
    ["Phone", submission.phone || "Not provided"],
    ["Rate sheets sent by", submission.rateSheetMethod],
    ["Sellers to invite", submission.invite || "None listed"],
  ];
}

function oneOf(options: readonly string[], value: string): boolean {
  return options.includes(value);
}

function validList(options: readonly string[], value: string[]): boolean {
  return (
    Array.isArray(value) &&
    value.length > 0 &&
    value.length <= options.length &&
    value.every((item) => options.includes(item))
  );
}

function str(value: unknown): string {
  return typeof value === "string" ? value : "";
}

function list(value: unknown): string[] {
  return Array.isArray(value) ? value.filter((item): item is string => typeof item === "string") : [];
}

function cleanLine(value: string): string {
  return value.replace(/[\u0000-\u001F\u007F]/g, "").trim();
}

function cleanText(value: string): string {
  return value
    .replace(/\r\n/g, "\n")
    .replace(/\r/g, "")
    .replace(/[\u0000-\u0009\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .trim();
}
