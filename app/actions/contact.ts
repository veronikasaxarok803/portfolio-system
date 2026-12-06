"use server";

import { Resend } from "resend";

export type ContactField = "name" | "email" | "message";
export type ContactValues = Record<ContactField, string>;
/** Код помилки: текст для нього бере форма зі словника відповідної мови. */
export type ContactErrorCode = "nameRequired" | "emailRequired" | "emailInvalid" | "messageRequired" | "messageTooLong";
export type ContactErrors = Partial<Record<ContactField, ContactErrorCode>>;

export type ContactState = {
  /** idle — ще не надсилали; invalid — є помилки; success — пройшло; failure — збій. */
  status: "idle" | "invalid" | "success" | "failure";
  errors: ContactErrors;
  /** Введені значення повертаємо назад, щоб React не стер поля після action. */
  values: ContactValues;
  /** Лічильник надсилань: за його зміною форма переносить фокус на зведення помилок. */
  attempt: number;
};

const MAX_MESSAGE_LENGTH = 1000;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Назва пастки нейтральна й не схожа на поля контактів, щоб автозаповнення її не торкалося.
const TRAP_FIELD = "x_check";

const MAIL_FROM = "Portfolio <onboarding@resend.dev>";
// Пошта акаунта Resend: у тестовому режимі (відправник onboarding@resend.dev) Resend пропускає листи лише на неї.
const MAIL_TO = "veronikamorozenko495@gmail.com";

function read(formData: FormData, key: string): string {
  const value = formData.get(key);
  return typeof value === "string" ? value : "";
}

/**
 * Перевіряє поля заявки на сервері й надсилає лист через Resend.
 * Будь-який збій (немає ключа, виняток, error у відповіді Resend) повертає status "failure" з усім введеним.
 * Пробіли на початку й у кінці значень ігноруються при перевірці.
 */
export async function submitContact(previous: ContactState, formData: FormData): Promise<ContactState> {
  const attempt = previous.attempt + 1;
  const values: ContactValues = {
    name: read(formData, "name"),
    email: read(formData, "email"),
    message: read(formData, "message"),
  };

  // Пастка для ботів: якщо заповнена, відповідаємо як на успіх, але нічого не робимо.
  if (read(formData, TRAP_FIELD) !== "") {
    return { status: "success", errors: {}, values, attempt };
  }

  const name = values.name.trim();
  const email = values.email.trim();
  const message = values.message.trim();

  const errors: ContactErrors = {};
  if (name === "") errors.name = "nameRequired";
  if (email === "") errors.email = "emailRequired";
  else if (!EMAIL_PATTERN.test(email)) errors.email = "emailInvalid";
  if (message === "") errors.message = "messageRequired";
  else if (message.length > MAX_MESSAGE_LENGTH) errors.message = "messageTooLong";

  if (Object.keys(errors).length > 0) {
    return { status: "invalid", errors, values, attempt };
  }

  try {
    // Клієнт створюємо тут, а не на рівні файлу: ключ читається лише під час надсилання.
    const resend = new Resend(process.env.RESEND_API_KEY);
    const { error } = await resend.emails.send({
      from: MAIL_FROM,
      to: MAIL_TO,
      replyTo: email,
      // Переноси рядків у темі прибираємо, щоб ім'я не могло підмінити заголовки.
      subject: `New request from ${name.replace(/[\r\n]+/g, " ")}`,
      text: [`Name: ${name}`, `Email: ${email}`, "", "Message:", message].join("\n"),
    });
    if (error) throw new Error(`${error.name}: ${error.message}`);
  } catch (error) {
    // Лише текст помилки, без ключа й без значень полів.
    console.error("Contact form: sending failed:", error instanceof Error ? error.message : error);
    return { status: "failure", errors: {}, values, attempt };
  }

  return { status: "success", errors: {}, values, attempt };
}
