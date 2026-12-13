import {
  sendContactEmail,
  type ContactEmailData,
  type GmailConfig,
} from "@/lib/contact-email";

export const runtime = "nodejs";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PROJECT_OPTIONS: readonly string[] = [
  "نظام ويب",
  "تطبيق موبايل",
  "أنظمة ذكاء اصطناعي وأتمتة",
  "فكرة جديدة",
];
const START_OPTIONS: readonly string[] = [
  "في أقرب وقت ممكن",
  "خلال 30 يوم",
  "خلال شهرين",
  "حاليًا بدرس الفكرة فقط",
];

type FieldName = keyof ContactEmailData;
type FieldErrors = Partial<Record<FieldName, string>>;
type ValidationResult =
  | { success: true; data: ContactEmailData }
  | { success: false; fieldErrors: FieldErrors };

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isEmail(value: string) {
  return value.length <= 254 && EMAIL_PATTERN.test(value);
}

function validateSubmission(body: Record<string, unknown>): ValidationResult {
  const fieldErrors: FieldErrors = {};
  const data: ContactEmailData = {
    name: "",
    email: "",
    phone: "",
    projectType: "",
    startTime: "",
    details: "",
  };

  const fields: Array<{
    name: FieldName;
    label: string;
    maxLength: number;
  }> = [
    { name: "name", label: "الاسم", maxLength: 120 },
    { name: "email", label: "البريد الإلكتروني", maxLength: 254 },
    { name: "phone", label: "رقم الهاتف أو واتساب", maxLength: 40 },
    { name: "projectType", label: "نوع المشروع", maxLength: 80 },
    { name: "startTime", label: "موعد البدء", maxLength: 80 },
    { name: "details", label: "تفاصيل المشروع", maxLength: 5000 },
  ];

  for (const field of fields) {
    const value = body[field.name];

    if (typeof value !== "string" || !value.trim()) {
      fieldErrors[field.name] = `${field.label} مطلوب.`;
      continue;
    }

    const trimmed = value.trim();
    if (trimmed.length > field.maxLength) {
      fieldErrors[field.name] = `${field.label} أطول من المسموح.`;
      continue;
    }

    data[field.name] = trimmed;
  }

  if (data.email && !isEmail(data.email)) {
    fieldErrors.email = "اكتب بريدًا إلكترونيًا صحيحًا.";
  }
  if (data.projectType && !PROJECT_OPTIONS.includes(data.projectType)) {
    fieldErrors.projectType = "اختار نوع مشروع صحيح.";
  }
  if (data.startTime && !START_OPTIONS.includes(data.startTime)) {
    fieldErrors.startTime = "اختار موعد بدء صحيح.";
  }

  return Object.keys(fieldErrors).length > 0
    ? { success: false, fieldErrors }
    : { success: true, data };
}

function getGmailConfig(): GmailConfig | null {
  const username = process.env.GMAIL_USER?.trim();
  const appPassword = process.env.GMAIL_APP_PASSWORD?.replace(/\s/g, "");
  const recipient = process.env.CONTACT_RECEIVER_EMAIL?.trim();

  if (
    !username ||
    !isEmail(username) ||
    !appPassword ||
    appPassword.length !== 16 ||
    !recipient ||
    !isEmail(recipient)
  ) {
    return null;
  }

  return { username, appPassword, recipient };
}

function jsonError(message: string, status: number, extra?: object) {
  return Response.json({ ok: false, message, ...extra }, { status });
}

function methodNotAllowed() {
  return Response.json(
    { ok: false, message: "هذا المسار يقبل طلبات POST فقط." },
    { status: 405, headers: { Allow: "POST" } },
  );
}

export const GET = methodNotAllowed;
export const PUT = methodNotAllowed;
export const PATCH = methodNotAllowed;
export const DELETE = methodNotAllowed;

export async function POST(request: Request) {
  const contentLength = Number(request.headers.get("content-length"));
  if (Number.isFinite(contentLength) && contentLength > 16_000) {
    return jsonError("حجم الطلب أكبر من المسموح.", 413);
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return jsonError("تعذر قراءة بيانات الطلب.", 400);
  }

  if (!isRecord(body)) {
    return jsonError("بيانات الطلب غير صحيحة.", 400);
  }

  if (typeof body.website === "string" && body.website.trim()) {
    return Response.json({ ok: true, message: "تم استلام طلبك." });
  }

  const validation = validateSubmission(body);
  if (!validation.success) {
    return jsonError("راجع البيانات المدخلة وحاول مرة أخرى.", 400, {
      fieldErrors: validation.fieldErrors,
    });
  }

  const config = getGmailConfig();
  if (!config) {
    return jsonError("خدمة الإرسال غير مهيأة حاليًا.", 503);
  }

  try {
    await sendContactEmail(validation.data, config);
    return Response.json({ ok: true, message: "تم إرسال طلبك بنجاح." });
  } catch (error) {
    console.error(
      "Contact form email delivery failed:",
      error instanceof Error ? error.message : "Unknown error",
    );
    return jsonError("تعذر إرسال الطلب الآن. حاول مرة أخرى لاحقًا.", 502);
  }
}
