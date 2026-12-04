import type { Metadata } from "next";
import { Bookmark, ChevronDown, Clapperboard, Mail, ShieldCheck } from "lucide-react";
import { Breadcrumbs } from "@/components/layout/PageHeader";
import { Form } from "@/components/common/Form";

export const metadata: Metadata = {
  title: "Join the Dot Punjab Club — free membership",
  description: "Save stories and videos, build your movie watchlist and get an optional weekly digest. Always free.",
  alternates: { canonical: "/membership" },
};

const benefits = [
  { icon: Bookmark, title: "Saved news and videos", text: "Keep stories and videos to come back to, on any device." },
  { icon: Clapperboard, title: "Personal movie watchlist", text: "Add films from our Weekly Picks and tick them off as you watch." },
  { icon: Mail, title: "Optional weekly digest", text: "The week's best stories and picks by email. Only if you ask for it." },
];

const faqs = [
  { q: "Is it really free?", a: "Yes. The Dot Punjab Club is free, with no paid plans and no payment details. All our news, charts and reels stay open to everyone, with or without an account." },
  { q: "Do I need an account to read the news?", a: "No. Membership only adds saving, a watchlist and the optional digest." },
  { q: "Will you send me marketing emails?", a: "Only if you tick the newsletter box. You can change this at any time in your account settings." },
  { q: "Are there prizes for joining?", a: "No. We do not run sign-up prizes or random draws." },
  { q: "Can I delete my account?", a: "Yes, at any time from your account settings. Your saved items and watchlist are deleted with it." },
];

export default function MembershipPage() {
  return (
    <>
      <section className="on-dark relative overflow-hidden bg-brand text-white">
        <div aria-hidden className="absolute -top-32 -right-32 size-[28rem] rounded-full border-[56px] border-white/[0.07]" />
        <div className="container-site relative grid gap-10 py-10 lg:grid-cols-[1fr_480px] lg:items-start lg:py-16">
          <div>
            <Breadcrumbs tone="dark" items={[{ label: "Free Membership" }]} />
            <p className="kicker mt-6 text-white">Free membership</p>
            <h1 className="font-display mt-1 text-[2.8rem] leading-[0.9] font-black uppercase sm:text-[4rem] lg:text-[5rem]">
              Join the Dot Punjab Club
            </h1>
            <p className="mt-5 max-w-xl text-lg text-white">
              Always free. No paid plans, no paywall, no payment details. Just a few extras for our regular readers.
            </p>
            <ul className="mt-8 grid gap-5">
              {benefits.map(({ icon: Icon, title, text }) => (
                <li key={title} className="flex gap-4">
                  <span className="grid size-12 shrink-0 place-items-center rounded-full bg-white text-brand">
                    <Icon className="size-6" aria-hidden />
                  </span>
                  <div>
                    <p className="text-lg font-bold">{title}</p>
                    <p className="text-white">{text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-sm bg-white p-6 text-ink shadow-2xl shadow-black/30 sm:p-8">
            <h2 className="font-display text-3xl font-black uppercase">Create your free account</h2>
            <p className="mt-1 mb-6 text-sm text-muted">Takes less than a minute. We&apos;ll send a link to verify your email.</p>
            <Form
              submitLabel="Join Free"
              successTitle="Almost there"
              pendingNotice="Sign-up will go live when the membership system is connected (Phase 4). No account has been created and nothing was sent."
              fields={[
                { name: "name", label: "Your name", required: true, autoComplete: "name" },
                { name: "email", label: "Email address", type: "email", required: true, autoComplete: "email" },
                { name: "password", label: "Password", type: "password", required: true, minLength: 8, autoComplete: "new-password", hint: "At least 8 characters." },
                { name: "newsletter", label: "Send me the weekly digest by email.", type: "checkbox" },
                { name: "terms", label: "I agree to the Terms & Conditions and Privacy Policy.", type: "checkbox", required: true },
              ]}
            />
            <p className="mt-5 flex items-center gap-2 text-xs text-muted">
              <ShieldCheck className="size-4 text-green-700" aria-hidden />
              We never sell your details. Delete your account at any time.
            </p>
          </div>
        </div>
      </section>

      <section id="sign-in" aria-labelledby="signin-title" className="scroll-mt-28 border-b border-line">
        <div className="container-site grid gap-10 py-12 lg:grid-cols-[1fr_480px] lg:py-16">
          <div>
            <h2 id="signin-title" className="font-display text-3xl font-black uppercase sm:text-4xl">Already a member?</h2>
            <p className="mt-2 max-w-md text-muted">Sign in to see your saved stories and watchlist.</p>
          </div>
          <Form
            submitLabel="Sign in"
            successTitle="Sign-in coming soon"
            pendingNotice="Sign-in will work once membership is connected to the Laravel API (Phase 4)."
            fields={[
              { name: "email", label: "Email address", type: "email", required: true, autoComplete: "email" },
              { name: "password", label: "Password", type: "password", required: true, autoComplete: "current-password", hint: "Forgot your password? A reset link will be available here." },
            ]}
          />
        </div>
      </section>

      <section aria-labelledby="faq" className="container-site py-12 lg:py-16">
        <h2 id="faq" className="font-display mb-6 text-3xl font-black uppercase sm:text-4xl">Questions</h2>
        <div className="grid gap-x-10 md:grid-cols-2">
          {faqs.map((f) => (
            <details key={f.q} className="group border-b border-line py-4 [&_summary::-webkit-details-marker]:hidden">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-bold">
                {f.q}
                <ChevronDown className="size-5 shrink-0 text-brand transition-transform group-open:rotate-180" aria-hidden />
              </summary>
              <p className="mt-2 text-muted">{f.a}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}
