"use client";

/*
From Uiverse.io by SSpisso - https://uiverse.io/SSpisso/kind-cobra-45
MIT License, Copyright (c) mi-series, mi-series (Md Mainul Islam Satabddo), SSpisso
*/

import { ArrowLeft, WhatsappLogo } from "@phosphor-icons/react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
} from "react";
import { WHATSAPP_URL } from "../../lib/site";
import { sendContactRequest } from "../../lib/web3forms";
import styles from "./work-with-me.module.css";

const PROJECT_OPTIONS = [
  "نظام ويب",
  "تطبيق موبايل",
  "أنظمة ذكاء اصطناعي وأتمتة",
  "فكرة جديدة",
] as const;

const START_OPTIONS = [
  "في أقرب وقت ممكن",
  "خلال 30 يوم",
  "خلال شهرين",
  "حاليًا بدرس الفكرة فقط",
] as const;

// Keep the confirmation visible briefly, then open WhatsApp with the request.
const WHATSAPP_OPEN_DELAY_MS = 1500;

type FormValues = {
  name: string;
  email: string;
  phone: string;
  projectType: string;
  startTime: string;
  details: string;
};

type FieldName = keyof FormValues;
type FormErrors = Partial<Record<FieldName, string>>;

const initialValues: FormValues = {
  name: "",
  email: "",
  phone: "",
  projectType: "",
  startTime: "",
  details: "",
};

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {};
  if (!values.name.trim()) errors.name = "الاسم مطلوب.";
  if (!values.email.trim()) {
    errors.email = "البريد الإلكتروني مطلوب.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = "اكتب بريدًا إلكترونيًا صحيحًا.";
  }
  if (!values.phone.trim()) errors.phone = "رقم التليفون أو الواتساب مطلوب.";
  if (!values.projectType) errors.projectType = "اختار نوع المشروع.";
  if (!values.startTime) errors.startTime = "اختار موعد البدء.";
  if (!values.details.trim()) errors.details = "اكتب تفاصيل المشروع أو الحاجة المطلوبة.";
  return errors;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isFieldName(value: string): value is FieldName {
  return Object.prototype.hasOwnProperty.call(initialValues, value);
}

export default function WorkWithMePage() {
  const [values, setValues] = useState<FormValues>(initialValues);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedName, setSubmittedName] = useState("");
  const [whatsappUrl, setWhatsappUrl] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionError, setSubmissionError] = useState("");
  const redirectTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (redirectTimerRef.current) clearTimeout(redirectTimerRef.current);
    };
  }, []);

  function handleChange(event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    const field = event.target.name;
    if (!isFieldName(field)) return;
    const value = event.target.value;
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => {
      if (!current[field]) return current;
      const next = { ...current };
      delete next[field];
      return next;
    });
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isSubmitting) return;
    const nextErrors = validate(values);
    setSubmissionError("");

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      const firstField = Object.keys(nextErrors)[0];
      window.requestAnimationFrame(() => {
        document.getElementById(`work-${firstField}`)?.focus();
      });
      return;
    }

    const name = values.name.trim();
    const formData = new FormData(event.currentTarget);
    const message = [
      "أنا مليت الفورم",
      `الاسم: ${name}`,
      `البريد الإلكتروني: ${values.email.trim()}`,
      `رقم التليفون / الواتساب: ${values.phone.trim()}`,
      `موعد البدء: ${values.startTime}`,
      `نوع المشروع: ${values.projectType}`,
      "تفاصيل المشروع:",
      values.details.trim(),
    ].join("\n");

    const url = `${WHATSAPP_URL}?text=${encodeURIComponent(message)}`;
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...values,
          website: formData.get("website"),
        }),
      });
      const responseBody: unknown = await response.json().catch(() => null);

      if (!response.ok) {
        if (isRecord(responseBody)) {
          const fieldErrors = responseBody.fieldErrors;
          if (isRecord(fieldErrors)) {
            const serverErrors: FormErrors = {};
            for (const [field, error] of Object.entries(fieldErrors)) {
              if (isFieldName(field) && typeof error === "string") {
                serverErrors[field] = error;
              }
            }
            setErrors(serverErrors);
          }
          setSubmissionError(
            typeof responseBody.message === "string"
              ? responseBody.message
              : "تعذر إرسال الطلب الآن. حاول مرة أخرى.",
          );
        } else {
          setSubmissionError("تعذر إرسال الطلب الآن. حاول مرة أخرى.");
        }
        return;
      }

      if (!isRecord(responseBody) || responseBody.ok !== true) {
        setSubmissionError("تعذر تأكيد إرسال الطلب. حاول مرة أخرى.");
        return;
      }

      // 1) Send the validated request to Web3Forms, which delivers it to Gmail.
      const sendResult = await sendContactRequest({
        name,
        email: values.email.trim(),
        phone: values.phone.trim(),
        projectType: values.projectType,
        startTime: values.startTime,
        details: values.details.trim(),
      });

      if (!sendResult.success) {
        setSubmissionError(sendResult.message);
        return;
      }

      // 2) Show the confirmation state for the user.
      setSubmittedName(name);
      setWhatsappUrl(url);

      // 3) Then open the WhatsApp message with the same request details.
      if (redirectTimerRef.current) clearTimeout(redirectTimerRef.current);
      redirectTimerRef.current = setTimeout(() => {
        window.location.assign(url);
      }, WHATSAPP_OPEN_DELAY_MS);
    } catch {
      setSubmissionError("تعذر الاتصال بالخدمة. تحقق من اتصالك وحاول مرة أخرى.");
    } finally {
      setIsSubmitting(false);
    }
  }

  function resetForm() {
    if (redirectTimerRef.current) {
      clearTimeout(redirectTimerRef.current);
      redirectTimerRef.current = null;
    }
    setValues(initialValues);
    setErrors({});
    setSubmittedName("");
    setWhatsappUrl("");
    setSubmissionError("");
    setIsSubmitting(false);
  }

  return (
    <main className={styles.page}>
      <Link href="/" className={styles.backLink}>
        <ArrowLeft size={18} weight="bold" aria-hidden="true" />
        العودة للرئيسية
      </Link>

      <div className={styles.shell}>
        <motion.header
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className={styles.header}
        >
          <span className={styles.eyebrow}>PROJECT REQUEST</span>
          <h1>ابدأ مشروعك واملأ الفورم</h1>
          <p>اكتب طلبك ببساطة، وهيوصلنا جاهز مع بياناتك ومتى حابب تبدأ.</p>
        </motion.header>

        {submittedName ? (
          <motion.section
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className={styles.successCard}
            role="status"
            aria-live="polite"
          >
            <div>
              <span className={styles.successLabel}>تم الاستلام</span>
              <h2>أهلاً بك يا {submittedName}، تم استلام طلبك بنجاح</h2>
              <p>تم إرسال طلبك بالبريد الإلكتروني. رسالة واتساب جاهزة هتفتح خلال لحظات.</p>
            </div>
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className={styles.whatsappButton}>
              <WhatsappLogo size={19} weight="fill" aria-hidden="true" />
              راسلنا على الواتساب
            </a>
            <button type="button" onClick={resetForm} className={styles.resetButton}>إرسال طلب جديد</button>
          </motion.section>
        ) : (
          <motion.form
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className={styles.formCard}
            noValidate
            onSubmit={handleSubmit}
          >
            <div className={styles.cardTitle}>تفاصيل الطلب</div>

            <div className={styles.cardBody}>
              <section className={styles.section}>
                <span className={styles.sectionLabel}>بيانات التواصل</span>
                <div className={styles.fieldGrid}>
                  <div className={styles.fieldGroup}>
                    <label htmlFor="work-name">الاسم</label>
                    <input id="work-name" name="name" required autoComplete="name" value={values.name} onChange={handleChange} placeholder="اسمك الكامل" aria-invalid={Boolean(errors.name)} />
                    {errors.name ? <p className={styles.fieldError}>{errors.name}</p> : null}
                  </div>
                  <div className={styles.fieldGroup}>
                    <label htmlFor="work-email">البريد الإلكتروني</label>
                    <input id="work-email" name="email" type="email" required inputMode="email" dir="ltr" autoComplete="email" value={values.email} onChange={handleChange} placeholder="name@example.com" aria-invalid={Boolean(errors.email)} />
                    {errors.email ? <p className={styles.fieldError}>{errors.email}</p> : null}
                  </div>
                  <div className={styles.fieldGroup}>
                    <label htmlFor="work-phone">رقم التليفون / واتساب</label>
                    <input id="work-phone" name="phone" required type="tel" inputMode="tel" dir="ltr" autoComplete="tel" value={values.phone} onChange={handleChange} placeholder="0100 000 0000" aria-invalid={Boolean(errors.phone)} />
                    {errors.phone ? <p className={styles.fieldError}>{errors.phone}</p> : null}
                  </div>
                </div>
                <div className={styles.honeypot} aria-hidden="true">
                  <label htmlFor="work-website">اترك هذا الحقل فارغًا</label>
                  <input id="work-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
                </div>
              </section>

              <hr className={styles.divider} />

              <section className={styles.section}>
                <span className={styles.sectionLabel}>نوع المشروع</span>
                <div className={styles.optionsGrid}>
                  {PROJECT_OPTIONS.map((option) => (
                    <button key={option} id={option === PROJECT_OPTIONS[0] ? "work-projectType" : undefined} type="button" className={`${styles.option} ${values.projectType === option ? styles.optionActive : ""}`} aria-pressed={values.projectType === option} onClick={() => { setValues((current) => ({ ...current, projectType: option })); setErrors((current) => { const next = { ...current }; delete next.projectType; return next; }); }}>
                      {option}
                    </button>
                  ))}
                </div>
                {errors.projectType ? <p className={styles.fieldError}>{errors.projectType}</p> : null}
              </section>

              <hr className={styles.divider} />

              <section className={styles.section}>
                <span className={styles.sectionLabel}>هتبدأ إمتى؟</span>
                <div className={styles.optionsGrid}>
                  {START_OPTIONS.map((option) => (
                    <button key={option} id={option === START_OPTIONS[0] ? "work-startTime" : undefined} type="button" className={`${styles.option} ${values.startTime === option ? styles.optionActive : ""}`} aria-pressed={values.startTime === option} onClick={() => { setValues((current) => ({ ...current, startTime: option })); setErrors((current) => { const next = { ...current }; delete next.startTime; return next; }); }}>
                      {option}
                    </button>
                  ))}
                </div>
                {errors.startTime ? <p className={styles.fieldError}>{errors.startTime}</p> : null}
              </section>

              <hr className={styles.divider} />

              <section className={styles.section}>
                <label htmlFor="work-details" className={styles.sectionLabel}>تفاصيل المشروع أو الحاجة المطلوبة</label>
                <textarea id="work-details" name="details" required rows={5} value={values.details} onChange={handleChange} placeholder="احكي باختصار المشكلة أو النتيجة اللي محتاج تحققها" aria-invalid={Boolean(errors.details)} />
                {errors.details ? <p className={styles.fieldError}>{errors.details}</p> : null}
              </section>
            </div>

            <div className={styles.cardFooter}>
              <div className={styles.footerMeta}><span>جاهز للبدء</span><strong>نرتب الخطوة الجاية معاك</strong></div>
              <motion.button type="submit" disabled={isSubmitting} aria-busy={isSubmitting} whileHover={isSubmitting ? undefined : { scale: 1.015 }} whileTap={isSubmitting ? undefined : { scale: 0.98 }} className={styles.submitButton}>
                <WhatsappLogo size={18} weight="fill" aria-hidden="true" />
                {isSubmitting ? "جارٍ الإرسال..." : "إبعت طلبي"}
              </motion.button>
            </div>
            {submissionError ? (
              <p className={styles.errorNotice} role="alert">
                {submissionError}
              </p>
            ) : null}
          </motion.form>
        )}
      </div>
    </main>
  );
}
