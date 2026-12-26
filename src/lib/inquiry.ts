import { site } from "@/content/site";
import { inquirySchema, topics, type Inquiry, type InquiryState } from "@/validators/inquiry";

const FIELDS = ["name", "email", "phone", "topic", "service", "item", "budget", "date", "message", "company_site"] as const;

/** Form service address (Formspree or similar) that forwards enquiries to the studio's inbox. */
const ENDPOINT = process.env.NEXT_PUBLIC_FORM_ENDPOINT;

/**
 * Contact / booking / order enquiry, sent from the browser because GitHub
 * Pages has no server. Validates with the shared Zod schema, then posts to
 * NEXT_PUBLIC_FORM_ENDPOINT. Without one it says so instead of losing the message.
 */
export async function sendInquiry(_prev: InquiryState, formData: FormData): Promise<InquiryState> {
  const values = Object.fromEntries(FIELDS.map((f) => [f, String(formData.get(f) ?? "")])) as Record<
    (typeof FIELDS)[number],
    string
  >;

  const parsed = inquirySchema.safeParse(values);
  if (!parsed.success) {
    const fieldErrors: InquiryState["fieldErrors"] = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0] as keyof Inquiry;
      if (!fieldErrors[key]) fieldErrors[key] = issue.message;
    }
    // A filled honeypot looks like success to the bot but sends nothing.
    if (fieldErrors.company_site) return { status: "success", message: "Thanks — we'll be in touch." };
    return { status: "error", message: "Please check the highlighted fields.", fieldErrors, values };
  }

  if (!ENDPOINT) {
    return {
      status: "error",
      message: `This form isn't connected yet, so your message was not sent. Please email ${site.contact.email} instead.`,
      values,
    };
  }

  const data = parsed.data;
  const topic = topics.find((t) => t.value === data.topic)?.label ?? data.topic;

  try {
    await deliver(data, topic);
  } catch (err) {
    console.error("[inquiry] delivery failed", err);
    return {
      status: "error",
      message: "Something went wrong sending your message. Please try again, or email us directly.",
      values,
    };
  }

  return {
    status: "success",
    message: `Thanks, ${data.name.split(" ")[0]}! We've got your message and will reply within one working day.`,
  };
}

async function deliver(d: Inquiry, topic: string) {
  const fields: Partial<Inquiry> = { ...d };
  delete fields.company_site;
  const res = await fetch(ENDPOINT!, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({ ...fields, topic, _subject: `${topic}: ${d.name}` }),
  });
  if (!res.ok) throw new Error(`Form service replied ${res.status}`);
}
