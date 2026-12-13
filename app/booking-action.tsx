"use client";

import { ArrowUpLeft, WhatsappLogo, X } from "@phosphor-icons/react";
import Link from "next/link";
import { motion } from "framer-motion";
import uiverseStyles from "./booking-action.module.css";
import {
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
  type MouseEvent,
} from "react";

// غيّر الرقم هنا بصيغة دولية بدون + أو أصفار بادئة.
export const WHATSAPP_NUMBER = "20103334967";
export const CONTACT_DISPLAY_PHONE = "0103334967";

type FormValues = {
  name: string;
  phone: string;
  projectType: string;
  startTime: string;
  details: string;
};

type FieldName = keyof FormValues;
type FormErrors = Partial<Record<FieldName, string>>;

const initialValues: FormValues = {
  name: "",
  phone: "",
  projectType: "",
  startTime: "",
  details: "",
};

const spring = { type: "spring", stiffness: 420, damping: 26 } as const;

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {};

  if (!values.name.trim()) {
    errors.name = "الاسم مطلوب.";
  }

  if (!values.phone.trim()) {
    errors.phone = "رقم التليفون مطلوب.";
  }

  if (!values.projectType) {
    errors.projectType = "اختار نوع المشروع.";
  }

  if (!values.startTime) {
    errors.startTime = "اختار موعد البدء.";
  }

  if (!values.details.trim()) {
    errors.details = "اكتب تفاصيل مشروعك.";
  }

  return errors;
}

type BookingActionProps = {
  label?: string;
  fullWidth?: boolean;
  className?: string;
};

export function BookingAction({
  label = "اشتغل معايا",
  fullWidth = true,
  className = "",
}: BookingActionProps = {}) {
  const [open, setOpen] = useState(false);
  const [values, setValues] = useState<FormValues>(initialValues);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [whatsappUrl, setWhatsappUrl] = useState("");

  const dialogRef = useRef<HTMLDialogElement>(null);
  const redirectTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const nameRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) {
      return;
    }

    if (open && !dialog.open) {
      dialog.showModal();
    }

    if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  useEffect(() => {
    return () => {
      if (redirectTimerRef.current) {
        clearTimeout(redirectTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!open) {
      if (redirectTimerRef.current) {
        clearTimeout(redirectTimerRef.current);
        redirectTimerRef.current = null;
      }
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const frame = window.requestAnimationFrame(() => {
      nameRef.current?.focus();
    });

    return () => {
      window.cancelAnimationFrame(frame);
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  function handleChange(
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) {
    const field = event.target.name as FieldName;
    const value = event.target.value;

    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => {
      if (!current[field]) {
        return current;
      }

      const next = { ...current };
      delete next[field];
      return next;
    });
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const nextErrors = validate(values);

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      const firstField = Object.keys(nextErrors)[0];
      window.requestAnimationFrame(() => {
        document.getElementById(`booking-${firstField}`)?.focus();
      });
      return;
    }

    const message = [
      "مرحباً مازن،",
      `اسمي ${values.name.trim()}.`,
      `رقم التليفون: ${values.phone.trim()}.`,
      `نوع المشروع: ${values.projectType}.`,
      `موعد البدء: ${values.startTime}.`,
      "",
      "تفاصيل المشروع:",
      values.details.trim(),
    ].join("\n");

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(`انا مليت الفورم\n${message}`)}`;
    setWhatsappUrl(url);
    setSubmitted(true);

    redirectTimerRef.current = setTimeout(() => {
      window.location.assign(url);
    }, 1800);
  }

  function handleDialogClose() {
    setOpen(false);
    setValues(initialValues);
    setErrors({});
    setSubmitted(false);
    setWhatsappUrl("");
    if (redirectTimerRef.current) {
      clearTimeout(redirectTimerRef.current);
      redirectTimerRef.current = null;
    }
  }

  function handleBackdropClick(event: MouseEvent<HTMLDialogElement>) {
    if (event.target !== event.currentTarget) {
      return;
    }

    const dialog = event.currentTarget;
    const bounds = dialog.getBoundingClientRect();
    const clickedInside =
      event.clientX >= bounds.left &&
      event.clientX <= bounds.right &&
      event.clientY >= bounds.top &&
      event.clientY <= bounds.bottom;

    if (!clickedInside) {
      setOpen(false);
    }
  }

  return (
    <>
      <Link
        href="/work-with-me"
        className={`${uiverseStyles.uiverseButton} ${
          fullWidth ? uiverseStyles.fullWidth : uiverseStyles.autoWidth
        } ${className}`}
        aria-label={label}
      >
        <span className={uiverseStyles.buttonText}>{label}</span>
        <ArrowUpLeft size={17} weight="bold" aria-hidden="true" />
      </Link>

      <dialog
        ref={dialogRef}
        className="booking-dialog"
        aria-labelledby="booking-title"
        onClick={handleBackdropClick}
        onCancel={(event) => {
          event.preventDefault();
          setOpen(false);
        }}
        onClose={handleDialogClose}
      >
        <div className="px-6 pb-6 pt-3 md:p-6">
          <div
            aria-hidden="true"
            className="mx-auto mb-3 h-1 w-10 rounded-full bg-slate-200 md:hidden"
          />

          <h2 id="booking-title" className="sr-only">
            اشتغل معايا
          </h2>

          <button
            type="button"
            aria-label="إغلاق"
            className="absolute left-4 top-4 inline-flex size-8 items-center justify-center rounded-lg text-zinc-500 transition duration-300 ease-base hover:bg-slate-100 hover:text-ink active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
            onClick={() => setOpen(false)}
          >
            <X size={18} weight="bold" aria-hidden="true" />
          </button>

          <form className={uiverseStyles.bookingCard} noValidate onSubmit={handleSubmit}>
            <div className={uiverseStyles.cardTitle}>ابدأ مشروعك</div>

            <div className={uiverseStyles.cardBody}>
              <section className={uiverseStyles.formSection}>
                <span className={uiverseStyles.sectionLabel}>بيانات التواصل</span>
                <div className={uiverseStyles.fieldGrid}>
                  <div className={uiverseStyles.fieldGroup}>
                    <label htmlFor="booking-name">الاسم</label>
                    <input
                      ref={nameRef}
                      id="booking-name"
                      name="name"
                      type="text"
                      required
                      autoComplete="name"
                      placeholder="اسمك الكامل"
                      value={values.name}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.name)}
                    />
                    {errors.name ? <p className={uiverseStyles.fieldError}>{errors.name}</p> : null}
                  </div>

                  <div className={uiverseStyles.fieldGroup}>
                    <label htmlFor="booking-phone">رقم التليفون</label>
                    <input
                      id="booking-phone"
                      name="phone"
                      type="tel"
                      required
                      inputMode="tel"
                      dir="ltr"
                      autoComplete="tel"
                      placeholder="0100 000 0000"
                      value={values.phone}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.phone)}
                    />
                    {errors.phone ? <p className={uiverseStyles.fieldError}>{errors.phone}</p> : null}
                  </div>
                </div>
              </section>

              <hr className={uiverseStyles.divider} />

              <section className={uiverseStyles.formSection}>
                <span className={uiverseStyles.sectionLabel}>نوع المشروع</span>
                <div className={uiverseStyles.projectOptions}>
                  {["نظام ويب", "تطبيق موبايل", "ذكاء اصطناعي / أتمتة", "فكرة جديدة"].map((option) => (
                    <button
                      key={option}
                      type="button"
                      className={`${uiverseStyles.projectOption} ${values.projectType === option ? uiverseStyles.projectOptionActive : ""}`}
                      aria-pressed={values.projectType === option}
                      onClick={() => {
                        setValues((current) => ({ ...current, projectType: option }));
                        setErrors((current) => {
                          const next = { ...current };
                          delete next.projectType;
                          return next;
                        });
                      }}
                    >
                      {option}
                    </button>
                  ))}
                </div>
                {errors.projectType ? <p className={uiverseStyles.fieldError}>{errors.projectType}</p> : null}
              </section>

              <hr className={uiverseStyles.divider} />

              <section className={uiverseStyles.formSection}>
                <span className={uiverseStyles.sectionLabel}>هتبدأ إمتى؟</span>
                <div className={uiverseStyles.startOptions}>
                  {["في أقرب وقت ممكن", "خلال 30 يوم", "خلال شهرين", "حاليًا بدرس الفكرة فقط"].map((option) => (
                    <button
                      key={option}
                      type="button"
                      className={`${uiverseStyles.projectOption} ${values.startTime === option ? uiverseStyles.projectOptionActive : ""}`}
                      aria-pressed={values.startTime === option}
                      onClick={() => {
                        setValues((current) => ({ ...current, startTime: option }));
                        setErrors((current) => {
                          const next = { ...current };
                          delete next.startTime;
                          return next;
                        });
                      }}
                    >
                      {option}
                    </button>
                  ))}
                </div>
                {errors.startTime ? <p className={uiverseStyles.fieldError}>{errors.startTime}</p> : null}
              </section>

              <hr className={uiverseStyles.divider} />

              <section className={uiverseStyles.formSection}>
                <label className={uiverseStyles.sectionLabel} htmlFor="booking-details">
                  تفاصيل المشروع
                </label>
                <textarea
                  id="booking-details"
                  name="details"
                  required
                  rows={4}
                  placeholder="احكي باختصار المشكلة أو النتيجة اللي محتاج تحققها..."
                  value={values.details}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.details)}
                />
                {errors.details ? <p className={uiverseStyles.fieldError}>{errors.details}</p> : null}
              </section>
            </div>

            <div className={uiverseStyles.cardFooter}>
              <div className={uiverseStyles.footerMeta}>
                <span>جاهز للبدء</span>
                <strong>نرتب الخطوة الجاية معاك</strong>
              </div>
              <motion.button
                type="submit"
                whileHover={{ scale: 1.015 }}
                whileTap={{ scale: 0.98 }}
                transition={spring}
                className={uiverseStyles.submitButton}
              >
                <WhatsappLogo size={18} weight="fill" aria-hidden="true" />
                {submitted ? "تم تجهيز الطلب" : "إبعت طلبي"}
              </motion.button>
            </div>

            {submitted ? (
              <div className={uiverseStyles.successNotice} role="status" aria-live="polite">
                <strong>أهلاً بك يا {values.name.trim()}، تم استلام طلبك بنجاح</strong>
                {whatsappUrl ? (
                  <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                    فتح واتساب يدويًا
                  </a>
                ) : null}
              </div>
            ) : null}
          </form>
        </div>
      </dialog>
    </>
  );
}
