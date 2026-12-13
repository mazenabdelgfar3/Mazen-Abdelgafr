export type ContactRequest = {
  name: string;
  email: string;
  phone: string;
  projectType: string;
  startTime: string;
  details: string;
};

export type ContactSendResult =
  | { success: true }
  | { success: false; message: string };

// Web3Forms access keys are public by design and are meant to be used from the
// browser. Server-side submissions are rejected unless a paid plan safelists
// the server IP, so the browser talks to Web3Forms directly.
const ACCESS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY?.trim();

function buildMessage(data: ContactRequest) {
  const timestamp = new Intl.DateTimeFormat("ar-EG", {
    dateStyle: "long",
    timeStyle: "short",
    timeZone: "Africa/Cairo",
  }).format(new Date());

  return [
    "طلب مشروع جديد",
    "",
    `الاسم: ${data.name}`,
    `البريد الإلكتروني: ${data.email}`,
    `رقم الهاتف / واتساب: ${data.phone}`,
    `نوع المشروع: ${data.projectType}`,
    `موعد البدء: ${data.startTime}`,
    `وقت الإرسال: ${timestamp} (القاهرة)`,
    "",
    "تفاصيل المشروع:",
    data.details,
  ].join("\n");
}

export async function sendContactRequest(
  data: ContactRequest,
): Promise<ContactSendResult> {
  if (!ACCESS_KEY) {
    return { success: false, message: "خدمة الإرسال غير مهيأة حاليًا." };
  }

  let response: Response;
  try {
    response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        access_key: ACCESS_KEY,
        from_name: "Mazen Abdelgfar | Contact Form",
        subject: "طلب مشروع جديد من نموذج التواصل",
        name: data.name,
        email: data.email,
        phone: data.phone,
        replyto: data.email,
        message: buildMessage(data),
      }),
    });
  } catch {
    return {
      success: false,
      message: "تعذر الاتصال بخدمة الإرسال. تحقق من اتصالك وحاول مرة أخرى.",
    };
  }

  const result: unknown = await response.json().catch(() => null);

  if (
    response.ok &&
    typeof result === "object" &&
    result !== null &&
    "success" in result &&
    result.success === true
  ) {
    return { success: true };
  }

  return {
    success: false,
    message: "تعذر إرسال الطلب الآن. حاول مرة أخرى لاحقًا.",
  };
}
