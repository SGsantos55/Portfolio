"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import { submitContact } from "@/app/actions/contact";
import { Button } from "@/components/ui/button";
import { FieldError, Input, Label, Textarea } from "@/components/ui/form";
import { Heading } from "@/components/ui/heading";
import { initialContactState } from "@/lib/validation";

function Form({ onReset }: { onReset: () => void }) {
  const [state, action, pending] = useActionState(
    submitContact,
    initialContactState,
  );
  const formRef = useRef<HTMLFormElement>(null);
  const v = state.values ?? {};
  const e = state.fieldErrors ?? {};

  useEffect(() => {
    if (state.status !== "error") return;
    const target =
      formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]') ??
      formRef.current?.querySelector<HTMLElement>('[role="alert"]');
    target?.focus();
  }, [state]);

  if (state.status === "success") {
    return (
      <div role="status" className="flex flex-col items-start gap-4">
        <Heading level={3} className="text-success">
          Message sent
        </Heading>
        <p className="text-ink">{state.message}</p>
        <Button variant="secondary" onClick={onReset}>
          Send another message
        </Button>
      </div>
    );
  }

  return (
    <form
      ref={formRef}
      action={action}
      noValidate
      className="flex flex-col gap-6"
    >
      <div className="grid gap-6 md:grid-cols-2">
        <div>
          <Label htmlFor="contact-name">Name (required)</Label>
          <Input
            id="contact-name"
            name="name"
            autoComplete="name"
            required
            readOnly={pending}
            defaultValue={v.name}
            aria-invalid={e.name ? true : undefined}
            aria-describedby={e.name ? "contact-name-error" : undefined}
          />
          <FieldError id="contact-name-error">{e.name}</FieldError>
        </div>
        <div>
          <Label htmlFor="contact-email">Email (required)</Label>
          <Input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            readOnly={pending}
            defaultValue={v.email}
            aria-invalid={e.email ? true : undefined}
            aria-describedby={e.email ? "contact-email-error" : undefined}
          />
          <FieldError id="contact-email-error">{e.email}</FieldError>
        </div>
      </div>
      <div>
        <Label htmlFor="contact-subject">Subject (required)</Label>
        <Input
          id="contact-subject"
          name="subject"
          required
          readOnly={pending}
          defaultValue={v.subject}
          aria-invalid={e.subject ? true : undefined}
          aria-describedby={e.subject ? "contact-subject-error" : undefined}
        />
        <FieldError id="contact-subject-error">{e.subject}</FieldError>
      </div>
      <div>
        <Label htmlFor="contact-message">Message (required)</Label>
        <Textarea
          id="contact-message"
          name="message"
          rows={6}
          required
          readOnly={pending}
          defaultValue={v.message}
          aria-invalid={e.message ? true : undefined}
          aria-describedby={e.message ? "contact-message-error" : undefined}
        />
        <FieldError id="contact-message-error">{e.message}</FieldError>
      </div>
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="contact-website">Leave this field empty</label>
        <input
          id="contact-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>
      {state.status === "error" && state.message && !state.fieldErrors ? (
        <p
          role="alert"
          tabIndex={-1}
          className="border border-danger px-3 py-2 text-danger"
        >
          {state.message}
        </p>
      ) : null}
      <div>
        <Button type="submit" loading={pending} aria-busy={pending}>
          {pending ? "Sending…" : "Send message"}
        </Button>
      </div>
    </form>
  );
}

export function ContactForm() {
  const [n, setN] = useState(0);
  return <Form key={n} onReset={() => setN((x) => x + 1)} />;
}
