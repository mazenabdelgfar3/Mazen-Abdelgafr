import "server-only";

export type ContactEmailData = {
  name: string;
  email: string;
  phone: string;
  projectType: string;
  startTime: string;
  details: string;
};

export type Web3FormsConfig = {
  accessKey: string;
};

export async function sendContactEmail(
  data: ContactEmailData,
  config: Web3FormsConfig,
) {
  const timestamp = new Intl.DateTimeFormat("ar-EG", {
    dateStyle: "long",
    timeStyle: "short",
    timeZone: "Africa/Cairo",
  }).format(new Date());

  const response = await fetch("https://api.web3forms.com/submit", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      access_key: config.accessKey,
      from_name: "Mazen Abdelgfar | Contact Form",
      subject: "طلب مشروع جديد من نموذج التواصل",
      name: data.name,
      email: data.email,
      phone: data.phone,
      replyto: data.email,
      message: [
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
      ].join("\n"),
    }),
  });

  let result: unknown;
  try {
    result = await response.json();
  } catch {
    throw new Error("Email provider returned an invalid response.");
  }

  if (
    !response.ok ||
    typeof result !== "object" ||
    result === null ||
    !("success" in result) ||
    result.success !== true
  ) {
    throw new Error(`Email provider rejected the request (HTTP ${response.status}).`);
  }
}
