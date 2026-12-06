"use client";

import { useActionState, useEffect, useRef } from "react";
import { submitContact, type ContactState } from "../actions/contact";
import { Button } from "../components/Button";
import { FormField } from "../components/FormField";

const initialState: ContactState = {
  status: "idle",
  errors: {},
  values: { name: "", email: "", message: "" },
  attempt: 0,
};

const SUCCESS_TEXT = "Повідомлення надіслано. Відповім на вашу пошту протягом одного робочого дня.";
const FAILURE_TEXT =
  "Повідомлення не надіслалося через збій на сайті. Спробуйте ще раз або напишіть мені на veronikamorozenko495@gmail.com.";

const ids = {
  name: "contact-name",
  email: "contact-email",
  message: "contact-message",
  hint: "contact-message-hint",
  summaryTitle: "contact-errors-title",
} as const;

const fieldOrder = ["name", "email", "message"] as const;

function valuesFrom(formData: FormData) {
  const read = (key: string) => {
    const value = formData.get(key);
    return typeof value === "string" ? value : "";
  };
  return { name: read("name"), email: read("email"), message: read("message") };
}

export default function ContactForm() {
  const submitting = useRef(false);
  const summaryRef = useRef<HTMLElement>(null);

  const [state, formAction, isPending] = useActionState(async (previous: ContactState, formData: FormData) => {
    // Повторне надсилання, поки попереднє не завершилось, скасовуємо.
    if (submitting.current) return previous;
    submitting.current = true;
    try {
      return await submitContact(previous, formData);
    } catch {
      return { status: "failure", errors: {}, values: valuesFrom(formData), attempt: previous.attempt + 1 } as ContactState;
    } finally {
      submitting.current = false;
    }
  }, initialState);

  const errorFields = fieldOrder.filter((field) => state.errors[field]);
  const hasErrors = state.status === "invalid" && errorFields.length > 0;

  // Після кожного надсилання з помилками фокус переходить на зведення.
  useEffect(() => {
    if (hasErrors) summaryRef.current?.focus();
  }, [hasErrors, state.attempt]);

  const statusText = state.status === "success" ? SUCCESS_TEXT : state.status === "failure" ? FAILURE_TEXT : "";

  return (
    <div className="contact-form w-full max-w-170 rounded-card border border-ink bg-canvas p-6">
      <div role="status">
        {statusText && (
          <p className={`font-body text-body ${state.status === "failure" ? "mb-6 text-danger" : "text-ink"}`}>{statusText}</p>
        )}
      </div>

      {state.status !== "success" && (
        <form action={formAction} noValidate className="flex flex-col gap-6">
          {hasErrors && (
            <section
              ref={summaryRef}
              tabIndex={-1}
              aria-labelledby={ids.summaryTitle}
              className="flex flex-col gap-3 rounded-card border border-danger bg-surface p-4 outline-offset-2 focus-visible:outline-2 focus-visible:outline-ink"
            >
              <h2 id={ids.summaryTitle} className="font-display text-subheading text-ink">
                Перевірте форму
              </h2>
              <ul className="flex flex-col gap-2 font-ui text-label">
                {errorFields.map((field) => (
                  <li key={field}>
                    <a
                      href={`#${ids[field]}`}
                      className="text-danger underline outline-offset-2 focus-visible:outline-2 focus-visible:outline-ink"
                    >
                      {state.errors[field]}
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <FormField
            id={ids.name}
            name="name"
            label="Ім'я"
            type="text"
            autoComplete="name"
            defaultValue={state.values.name}
            error={Boolean(state.errors.name)}
            errorText={state.errors.name}
          />
          <FormField
            id={ids.email}
            name="email"
            label="Пошта"
            type="email"
            autoComplete="email"
            defaultValue={state.values.email}
            error={Boolean(state.errors.email)}
            errorText={state.errors.email}
          />
          <div className="flex flex-col gap-2">
            <FormField
              id={ids.message}
              name="message"
              label="Повідомлення"
              multiline
              defaultValue={state.values.message}
              aria-describedby={ids.hint}
              error={Boolean(state.errors.message)}
              errorText={state.errors.message}
            />
            {!state.errors.message && (
              <p id={ids.hint} className="font-ui text-label text-ink-muted">
                до 1000 символів
              </p>
            )}
          </div>

          {/* Пастка для ботів: поза екраном, поза Tab, прихована від скрінрідерів. */}
          <div aria-hidden="true" className="sr-only">
            <FormField name="x_check" label="Не заповнюйте це поле" type="text" tabIndex={-1} autoComplete="off" />
          </div>

          <div className="flex flex-col gap-3">
            <Button variant="secondary" size="lg" type="submit" disabled={isPending} className="w-full justify-between! border-ink">
              <span>{isPending ? "Надсилаю…" : "Надіслати повідомлення"}</span>
              <span className="font-body text-arrow" aria-hidden="true">
                ↗
              </span>
            </Button>
            <p className="font-ui text-label text-ink-muted">Відповім протягом одного робочого дня.</p>
          </div>
        </form>
      )}
    </div>
  );
}
