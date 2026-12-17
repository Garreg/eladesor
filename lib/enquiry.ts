export type EnquiryFields = {
  name: string;
  email: string;
  organisation: string;
  message: string;
  leaveBlank: string;
  submissionId: string;
};

export type FieldName = "name" | "email" | "organisation" | "message";

export type FieldErrors = Partial<Record<FieldName, string>>;

export type EnquiryResult =
  | { ok: true; status: "sent" }
  | { ok: false; status: "unconfigured"; message: string }
  | { ok: false; status: "invalid"; errors: FieldErrors }
  | { ok: false; status: "limited"; message: string }
  | { ok: false; status: "error"; message: string };

export const unconfiguredMessage =
  "Not sent. Email delivery is not set up on this preview yet, so this enquiry was not delivered.";

export const sentMessage = "Sent. Your enquiry is with the group.";

export const errorMessage = "Not sent. Please try again shortly.";

export const limitedMessage =
  "Not sent. Too many enquiries from this network. Please wait a few minutes and try again.";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateEnquiry(fields: EnquiryFields): FieldErrors {
  const errors: FieldErrors = {};
  const name = fields.name.trim();
  const email = fields.email.trim();
  const organisation = fields.organisation.trim();
  const message = fields.message.trim();

  if (name.length < 2) errors.name = "Enter your name.";
  else if (name.length > 80) errors.name = "Use 80 characters or fewer.";

  if (!emailPattern.test(email) || email.length > 254) {
    errors.email = "Enter a valid email address.";
  }

  if (organisation.length > 120) {
    errors.organisation = "Use 120 characters or fewer.";
  }

  if (message.length < 10) errors.message = "Enter a message of at least 10 characters.";
  else if (message.length > 2000) errors.message = "Use 2000 characters or fewer.";

  return errors;
}

export function hasErrors(errors: FieldErrors): boolean {
  return Object.keys(errors).length > 0;
}

function text(value: FormDataEntryValue | null): string {
  return typeof value === "string" ? value : "";
}

export function fieldsFromUnknown(input: Record<string, unknown>): EnquiryFields {
  const read = (key: string) => (typeof input[key] === "string" ? input[key] : "");
  return {
    name: read("name"),
    email: read("email"),
    organisation: read("organisation"),
    message: read("message"),
    leaveBlank: read("leaveBlank") || read("leave_blank"),
    submissionId: read("submissionId") || read("submission_id"),
  };
}

export function fieldsFromFormData(form: FormData): EnquiryFields {
  return {
    name: text(form.get("name")),
    email: text(form.get("email")),
    organisation: text(form.get("organisation")),
    message: text(form.get("message")),
    leaveBlank: text(form.get("leave_blank")),
    submissionId: text(form.get("submission_id")),
  };
}

export function oneLine(value: string): string {
  return value.replace(/[\r\n\u0000]+/g, " ").trim();
}

const uuidPattern =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export function submissionKey(value: string): string {
  const id = uuidPattern.test(value.trim()) ? value.trim() : crypto.randomUUID();
  return `enquiry/${id}`;
}
