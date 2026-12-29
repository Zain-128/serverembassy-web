"use client";

import { type FormEvent, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useCreateContactMutation } from "@/store/storeApi";
import { useToast } from "@/components/Toast";
import { TextField, TextareaField } from "@/components/ui/fields";
import { trackLead } from "@/lib/analytics";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function ContactForm() {
  const toast = useToast().toast;
  const searchParams = useSearchParams();
  const initialSubject = searchParams.get("subject") ?? "";

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState(initialSubject);
  const [message, setMessage] = useState("");
  const [emailError, setEmailError] = useState("");
  const [sendMessage, { isLoading }] = useCreateContactMutation();

  // Follow ?subject= when it changes while the form is open (e.g. header service links).
  const [seenSubject, setSeenSubject] = useState(initialSubject);
  if (initialSubject !== seenSubject) {
    setSeenSubject(initialSubject);
    if (initialSubject) setSubject(initialSubject);
  }

  function handleEmailChange(val: string) {
    setEmail(val);
    if (emailError) {
      if (!val || EMAIL_REGEX.test(val.trim())) {
        setEmailError("");
      }
    }
  }

  async function onSubmit(e: FormEvent) {
    e.preventDefault();

    const trimmedEmail = email.trim();
    if (!EMAIL_REGEX.test(trimmedEmail)) {
      setEmailError("Please enter a valid email address (e.g. name@domain.com)");
      return;
    }
    setEmailError("");

    try {
      await sendMessage({ name: name.trim(), email: trimmedEmail, subject: subject.trim(), message: message.trim() }).unwrap();
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
      trackLead("contact");
      toast("Message sent! We'll get back to you shortly.", "success");
    } catch {
      toast("Could not send message. Please try again.", "error");
    }
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-5 sm:grid-cols-2">
      <TextField label="Name" required autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} />
      <div>
        <TextField
          label="Email"
          type="email"
          required
          autoComplete="email"
          value={email}
          aria-invalid={Boolean(emailError)}
          onChange={(e) => handleEmailChange(e.target.value)}
        />
        {emailError ? (
          <p role="alert" className="mt-1 text-xs text-red-600">
            {emailError}
          </p>
        ) : null}
      </div>
      <TextField
        label="Subject (optional)"
        className="sm:col-span-2"
        value={subject}
        onChange={(e) => setSubject(e.target.value)}
      />
      <TextareaField
        label="Message"
        required
        rows={6}
        className="sm:col-span-2"
        placeholder="Part numbers, quantities, or your order number"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      />
      <button type="submit" disabled={isLoading} className="btn btn-primary w-full disabled:opacity-60 sm:col-span-2 sm:w-fit">
        {isLoading ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}
