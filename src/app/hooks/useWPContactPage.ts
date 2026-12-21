import { useEffect, useState } from "react";
import { ClientError, gql } from "graphql-request";
import { cms } from "../lib/cms";

// ── Types ─────────────────────────────────────────────────────────────────────

export interface CMSContactForm {
  formId: number | null;
  formTitle: string;
  formEyebrow: string;
  formDescription: string;
  recipientEmail: string;
  submitButtonText: string;
  successMessage: string;
}

export interface ContactFormSubmission {
  name: string;
  email: string;
  message: string;
  website?: string;
  turnstileToken: string;
  newsletter: boolean;
}

export interface ContactFormSubmitResult {
  success: boolean;
  message: string;
  submissionId: number;
}

// ── Static fallback — matches current hard-coded UI strings ───────────────────

const STATIC_FORM: CMSContactForm = {
  formId: null,
  formTitle: "How Can We Help?",
  formEyebrow: "Send a Message",
  formDescription: "",
  recipientEmail: "info@carolinahorsepark.com",
  submitButtonText: "Send Message",
  successMessage: "Thank you — we'll be in touch shortly.",
};

// ── Query ─────────────────────────────────────────────────────────────────────

const GET_CONTACT_FORM = gql`
  query GetContactForm {
    forms(first: 1) {
      nodes {
        databaseId
        formSettings {
          formTitle
          formEyebrow
          formDescription
          recipientEmail
          submitButtonText
          successMessage
        }
      }
    }
  }
`;

const SUBMIT_CONTACT_FORM = gql`
  mutation SubmitContactForm($input: SubmitContactFormInput!) {
    submitContactForm(input: $input) {
      success
      message
      submissionId
    }
  }
`;

// ── Hook ──────────────────────────────────────────────────────────────────────

interface RawFormSettings {
  formTitle?: string;
  formEyebrow?: string;
  formDescription?: string;
  recipientEmail?: string;
  submitButtonText?: string;
  successMessage?: string;
}

export function useWPContactPage() {
  const [form, setForm] = useState<CMSContactForm>(STATIC_FORM);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    cms
      .request<{ forms: { nodes: Array<{ databaseId?: number; formSettings: RawFormSettings }> } }>(GET_CONTACT_FORM)
      .then((data) => {
        if (cancelled) return;
        const node = data?.forms?.nodes?.[0];
        const s = node?.formSettings;
        if (s) {
          setForm({
            formId:           node?.databaseId ?? STATIC_FORM.formId,
            formTitle:        s.formTitle        || STATIC_FORM.formTitle,
            formEyebrow:      s.formEyebrow      || STATIC_FORM.formEyebrow,
            formDescription:  s.formDescription  || STATIC_FORM.formDescription,
            recipientEmail:   s.recipientEmail   || STATIC_FORM.recipientEmail,
            submitButtonText: s.submitButtonText || STATIC_FORM.submitButtonText,
            successMessage:   s.successMessage   || STATIC_FORM.successMessage,
          });
        }
        setLoading(false);
      })
      .catch((err) => {
        if (cancelled) return;
        console.warn("[CMS] Contact form fetch failed — using static fallback.", err?.message);
        setLoading(false);
      });

    return () => { cancelled = true; };
  }, []);

  return { form, loading };
}

async function resolveContactFormId(formId?: number | null): Promise<number> {
  if (formId) return formId;

  const data = await cms.request<{ forms: { nodes: Array<{ databaseId?: number }> } }>(GET_CONTACT_FORM);
  const resolved = data?.forms?.nodes?.[0]?.databaseId;
  if (!resolved) {
    throw new Error("The form configuration is missing.");
  }
  return resolved;
}

function graphqlErrorMessage(error: unknown): string {
  if (error instanceof ClientError) {
    const first = error.response.errors?.[0]?.message;
    if (first) return first;
  }
  if (error instanceof Error && error.message) return error.message;
  return "Something went wrong. Please try again.";
}

export async function submitWPContactForm(
  submission: ContactFormSubmission,
  formId?: number | null,
): Promise<ContactFormSubmitResult> {
  try {
    const resolvedFormId = await resolveContactFormId(formId);
    const data = await cms.request<{ submitContactForm: ContactFormSubmitResult }>(SUBMIT_CONTACT_FORM, {
      input: {
        formId: resolvedFormId,
        name: submission.name,
        email: submission.email,
        message: submission.message,
        website: submission.website ?? "",
        turnstileToken: submission.turnstileToken,
        newsletter: submission.newsletter,
      },
    });

    return {
      success: Boolean(data?.submitContactForm?.success),
      message: data?.submitContactForm?.message || "Something went wrong. Please try again.",
      submissionId: data?.submitContactForm?.submissionId ?? 0,
    };
  } catch (error) {
    return {
      success: false,
      message: graphqlErrorMessage(error),
      submissionId: 0,
    };
  }
}
