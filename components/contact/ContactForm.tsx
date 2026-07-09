"use client";

import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { useState } from "react";
import type { ContactFormValues } from "@/types";
import { services } from "@/lib/content";
import { Button, Card, InputField, SelectField, TextareaField } from "@/components/ui";

type Status = "idle" | "submitting" | "success" | "error";
type Errors = Partial<Record<keyof ContactFormValues, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^[+]?[\d\s-]{7,15}$/;

const initialValues: ContactFormValues = {
  name: "",
  email: "",
  phone: "",
  service: "",
  message: "",
};

function validate(values: ContactFormValues): Errors {
  const errors: Errors = {};
  if (values.name.trim().length < 2) errors.name = "Please enter your name";
  if (!EMAIL_RE.test(values.email)) errors.email = "Enter a valid email address";
  if (!PHONE_RE.test(values.phone.trim())) errors.phone = "Enter a valid phone number";
  if (values.message.trim().length < 10)
    errors.message = "Please add a little more detail (min 10 characters)";
  return errors;
}

/** Validated, accessible contact / lead-capture form. */
export function ContactForm() {
  const [values, setValues] = useState<ContactFormValues>(initialValues);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");

  const update =
    (field: keyof ContactFormValues) =>
    (
      e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
    ) => {
      setValues((prev) => ({ ...prev, [field]: e.target.value }));
      if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
    };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setStatus("submitting");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("success");
      setValues(initialValues);
    } catch {
      setStatus("error");
    }
  };

  return (
    <Card highlight className="p-6 sm:p-8">
      <AnimatePresence mode="wait">
        {status === "success" ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center gap-4 py-10 text-center"
          >
            <span className="grid h-16 w-16 place-items-center rounded-full bg-emerald-500/15 text-emerald-400">
              <CheckCircle2 size={32} aria-hidden />
            </span>
            <h3 className="text-xl font-semibold text-white">Message sent!</h3>
            <p className="max-w-sm text-sm text-foreground-muted">
              Thanks for reaching out. Our team will get back to you within a
              couple of hours during business hours.
            </p>
            <Button variant="secondary" size="sm" onClick={() => setStatus("idle")}>
              Send another message
            </Button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onSubmit={handleSubmit}
            noValidate
            className="flex flex-col gap-5"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <InputField
                id="name"
                label="Full name"
                autoComplete="name"
                value={values.name}
                onChange={update("name")}
                error={errors.name}
                required
              />
              <InputField
                id="phone"
                label="Phone"
                type="tel"
                autoComplete="tel"
                value={values.phone}
                onChange={update("phone")}
                error={errors.phone}
                required
              />
            </div>

            <InputField
              id="email"
              label="Email"
              type="email"
              autoComplete="email"
              value={values.email}
              onChange={update("email")}
              error={errors.email}
              required
            />

            <SelectField
              id="service"
              label="Service you're interested in"
              value={values.service}
              onChange={update("service")}
            >
              <option value="">Select a service (optional)</option>
              {services.map((service) => (
                <option key={service.slug} value={service.title}>
                  {service.title}
                </option>
              ))}
            </SelectField>

            <TextareaField
              id="message"
              label="How can we help?"
              value={values.message}
              onChange={update("message")}
              error={errors.message}
              placeholder="Tell us a little about what you need…"
              required
            />

            {status === "error" ? (
              <p role="alert" className="text-sm text-red-400">
                Something went wrong. Please try again, or contact us directly by
                phone or WhatsApp.
              </p>
            ) : null}

            <Button
              type="submit"
              size="lg"
              fullWidth
              disabled={status === "submitting"}
              leadingIcon={
                status === "submitting" ? (
                  <Loader2 size={18} className="animate-spin" aria-hidden />
                ) : (
                  <Send size={18} aria-hidden />
                )
              }
            >
              {status === "submitting" ? "Sending…" : "Send message"}
            </Button>

            <p className="text-center text-xs text-foreground-subtle">
              We respect your privacy. Your details are only used to respond to
              your enquiry.
            </p>
          </motion.form>
        )}
      </AnimatePresence>
    </Card>
  );
}
