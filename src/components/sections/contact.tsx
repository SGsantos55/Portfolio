import { ContactForm } from "@/components/sections/contact-form";
import { Container } from "@/components/ui/container";
import { Heading } from "@/components/ui/heading";
import {
  GithubIcon,
  LinkedinIcon,
  MailIcon,
  PhoneIcon,
} from "@/components/ui/icons";
import { Text } from "@/components/ui/text";
import { site } from "@/data/site";

const rowClasses =
  "inline-flex min-h-11 items-center gap-3 font-mono text-base text-ink hover:text-accent motion-safe:transition-colors motion-safe:duration-150";
const socialClasses =
  "inline-flex size-11 items-center justify-center text-ink-muted hover:text-accent motion-safe:transition-colors motion-safe:duration-150";

export function Contact() {
  const { email, phone, links, contact } = site;
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="py-16 md:py-24"
    >
      <Container>
        <div className="grid gap-8 md:grid-cols-3 md:gap-8">
          <div className="flex flex-col gap-6 md:col-span-1">
            <Heading level={2} id="contact-heading">
              {contact.heading}
            </Heading>
            <Text>{contact.prompt}</Text>
            <ul className="flex flex-col gap-4">
              {email ? (
                <li>
                  <a href={`mailto:${email}`} className={rowClasses}>
                    <MailIcon className="size-6 shrink-0 text-accent" />
                    <span className="break-all">{email}</span>
                  </a>
                </li>
              ) : null}
              {phone ? (
                <li>
                  <a
                    href={`tel:${phone.replace(/\s/g, "")}`}
                    className={rowClasses}
                  >
                    <PhoneIcon className="size-6 shrink-0 text-accent" />
                    <span>{phone}</span>
                  </a>
                </li>
              ) : null}
            </ul>
            {links.github || links.linkedin ? (
              <ul className="flex items-center gap-3">
                {links.github ? (
                  <li>
                    <a
                      href={links.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="GitHub (opens in new tab)"
                      className={socialClasses}
                    >
                      <GithubIcon className="size-7" />
                    </a>
                  </li>
                ) : null}
                {links.linkedin ? (
                  <li>
                    <a
                      href={links.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="LinkedIn (opens in new tab)"
                      className={socialClasses}
                    >
                      <LinkedinIcon className="size-7" />
                    </a>
                  </li>
                ) : null}
              </ul>
            ) : null}
          </div>
          <div className="md:col-span-2">
            <ContactForm />
          </div>
        </div>
      </Container>
    </section>
  );
}
