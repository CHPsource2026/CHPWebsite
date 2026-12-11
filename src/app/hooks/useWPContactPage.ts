import { useEffect, useState } from "react";
import { gql } from "graphql-request";
import { cms } from "../lib/cms";

// ── Types ─────────────────────────────────────────────────────────────────────

export interface CMSContactForm {
  formTitle: string;
  formEyebrow: string;
  formDescription: string;
  recipientEmail: string;
  submitButtonText: string;
  successMessage: string;
}

// ── Static fallback — matches current hard-coded UI strings ───────────────────

const STATIC_FORM: CMSContactForm = {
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
    if (import.meta.env.DEV) {
      setLoading(false);
      return;
    }

    let cancelled = false;

    cms
      .request<{ forms: { nodes: Array<{ formSettings: RawFormSettings }> } }>(GET_CONTACT_FORM)
      .then((data) => {
        if (cancelled) return;
        const s = data?.forms?.nodes?.[0]?.formSettings;
        if (s) {
          setForm({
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
