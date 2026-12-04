import type { Metadata } from "next";
import Link from "next/link";
import { Megaphone, Newspaper, PenLine } from "lucide-react";
import { PageHeader, SubNav } from "@/components/layout/PageHeader";
import { Form } from "@/components/common/Form";

export const metadata: Metadata = {
  title: "Contact / Send a Story",
  description: "Contact the Dot Punjab TV newsroom or send us a story tip.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        title="Contact us"
        intro="Questions, feedback or a story we should cover? We read every message."
        crumbs={[{ label: "Contact / Send a Story" }]}
      >
        <SubNav
          items={[
            { label: "Send a story", href: "#send-a-story" },
            { label: "General enquiries", href: "#contact-form" },
            { label: "Advertising", href: "/advertise" },
          ]}
        />
      </PageHeader>

      <section id="send-a-story" aria-labelledby="story-title" className="scroll-mt-28 bg-mist">
        <div className="container-site grid gap-10 py-10 lg:grid-cols-[1fr_1.4fr] lg:py-14">
          <div>
            <PenLine className="size-9 text-brand" aria-hidden />
            <h2 id="story-title" className="font-display mt-3 text-3xl font-black uppercase sm:text-4xl">Send a story</h2>
            <p className="mt-3 text-muted">
              Seen something in your town or village that people should know about? Tell us. Our editors review every
              submission before anything is published, and we may contact you to check details.
            </p>
            <ul className="mt-6 space-y-3 text-sm">
              <li className="flex gap-2"><Newspaper className="size-4 shrink-0 text-brand" aria-hidden /> Stories are checked by an editor before publishing.</li>
              <li className="flex gap-2"><Newspaper className="size-4 shrink-0 text-brand" aria-hidden /> We will not publish your name without your permission.</li>
              <li className="flex gap-2"><Newspaper className="size-4 shrink-0 text-brand" aria-hidden /> City stories, including Malerkotla, appear under Punjab.</li>
            </ul>
          </div>
          <div className="rounded-sm bg-white p-6 shadow-sm sm:p-8">
            <Form
              submitLabel="Send story"
              successTitle="Thank you — your story is ready to send"
              pendingNotice="Submissions will reach the newsroom's moderation queue once the backend is connected (Phase 3). Nothing has been sent yet."
              fields={[
                { name: "name", label: "Your name", required: true, half: true, autoComplete: "name" },
                { name: "location", label: "Town or city", required: true, half: true, placeholder: "e.g. Malerkotla" },
                { name: "email", label: "Email", type: "email", required: true, half: true, autoComplete: "email" },
                { name: "phone", label: "Phone / WhatsApp", type: "tel", half: true, autoComplete: "tel" },
                { name: "headline", label: "What happened?", required: true, placeholder: "One line summary" },
                { name: "details", label: "Details", type: "textarea", required: true, rows: 6, hint: "When and where it happened, who is involved, and how you know." },
                { name: "contact_ok", label: "Dot Punjab TV may contact me about this story.", type: "checkbox", required: true },
              ]}
            />
          </div>
        </div>
      </section>

      <section id="contact-form" aria-labelledby="contact-title" className="container-site scroll-mt-28 grid gap-10 py-10 lg:grid-cols-[1fr_1.4fr] lg:py-14">
        <div>
          <h2 id="contact-title" className="font-display text-3xl font-black uppercase sm:text-4xl">General enquiries</h2>
          <p className="mt-3 text-muted">Feedback, corrections or partnership questions.</p>
          <div className="mt-6 rounded-sm border border-line p-5">
            <Megaphone className="size-6 text-brand" aria-hidden />
            <p className="mt-2 font-bold">Want to advertise?</p>
            <p className="mt-1 text-sm text-muted">See our ad spaces and sizes.</p>
            <Link href="/advertise" className="mt-3 inline-block text-sm font-bold text-brand hover:underline">
              Advertise with us →
            </Link>
          </div>
          <p className="mt-6 text-xs text-muted">Newsroom address and phone number to be supplied by Dot Punjab TV.</p>
        </div>
        <Form
          submitLabel="Send message"
          successTitle="Thank you for your message"
          pendingNotice="Messages will be delivered to the Dot Punjab TV inbox once the backend is connected (Phase 3). Nothing has been sent yet."
          fields={[
            { name: "name", label: "Your name", required: true, half: true, autoComplete: "name" },
            { name: "email", label: "Email", type: "email", required: true, half: true, autoComplete: "email" },
            { name: "topic", label: "Topic", type: "select", required: true, options: ["Feedback", "Correction request", "Partnership", "Other"] },
            { name: "message", label: "Message", type: "textarea", required: true, rows: 5 },
          ]}
        />
      </section>
    </>
  );
}
