import type { Metadata } from "next";
import { BarChart3, CalendarRange, Image as ImageIcon, Tag } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { Form } from "@/components/common/Form";

export const metadata: Metadata = {
  title: "Advertise With Us",
  description: "Advertising spaces on Dot Punjab TV: homepage banner, section sponsor, Movie of the Week and more.",
  alternates: { canonical: "/advertise" },
};

const slots = [
  { id: "A1", name: "Top banner", where: "Homepage and public content pages", ratio: "Desktop 6:1 · Mobile 3:1" },
  { id: "A2", name: "Sidebar poster", where: "Homepage, news sections and articles", ratio: "6:5 rectangle" },
  { id: "A3", name: "Movie of the Week sponsor", where: "Homepage movie banner and Entertainment", ratio: "4:5 poster" },
  { id: "A4", name: "Between-sections banner", where: "News feeds, Watch and Reels pages", ratio: "Desktop 4:1 · Mobile 3:1" },
  { id: "A5", name: "Article / video placement", where: "After the main content on detail pages", ratio: "6:5 rectangle or 3:1 banner" },
];

const promises = [
  { icon: Tag, title: "Always labelled", text: "Every placement is marked Advertisement or Sponsored." },
  { icon: ImageIcon, title: "Made for mobile", text: "We run a separate mobile creative, never a squeezed desktop poster." },
  { icon: CalendarRange, title: "Scheduled to the day", text: "Campaigns start and end automatically on your booked dates." },
  { icon: BarChart3, title: "Honest reporting", text: "We report the impressions and clicks we measure. We never promise views or sales in advance." },
];

/** Mini wireframe that shows where each slot sits on the homepage. */
function SlotMap() {
  const box = "rounded-xs border px-2 py-1.5 text-[10px] font-bold";
  return (
    <div className="rounded-sm border border-line bg-white p-4 shadow-sm" aria-hidden>
      <div className={`${box} border-line bg-mist`}>Header &amp; navigation</div>
      <div className={`${box} mt-1.5 border-brand bg-brand-tint text-brand`}>A1 Top banner</div>
      <div className={`${box} mt-1.5 border-line bg-brand text-white`}>Breaking news</div>
      <div className="mt-1.5 grid grid-cols-[2fr_1fr] gap-1.5">
        <div className={`${box} h-20 border-line bg-mist`}>Featured news</div>
        <div className={`${box} h-20 border-brand bg-brand-tint text-brand`}>A2 Sidebar</div>
      </div>
      <div className="mt-1.5 grid grid-cols-[2fr_1fr] gap-1.5">
        <div className={`${box} h-16 border-ink bg-ink text-white`}>Top Movies This Week</div>
        <div className={`${box} h-16 border-brand bg-brand-tint text-brand`}>A3 Movie sponsor</div>
      </div>
      <div className={`${box} mt-1.5 border-line bg-mist`}>Reels &amp; videos</div>
      <div className={`${box} mt-1.5 border-brand bg-brand-tint text-brand`}>A4 Between sections</div>
      <div className={`${box} mt-1.5 border-line bg-mist`}>More news · Entertainment · Club</div>
    </div>
  );
}

export default function AdvertisePage() {
  return (
    <>
      <PageHeader
        title="Advertise with us"
        intro="Reach readers in Punjab, across India and in the Punjabi diaspora, in clearly labelled spaces next to news, culture and entertainment."
        crumbs={[{ label: "Advertise With Us" }]}
      />
      <section aria-labelledby="slots" className="container-site grid gap-10 py-10 lg:grid-cols-[1.6fr_1fr] lg:py-14">
        <div className="min-w-0">
          <h2 id="slots" className="font-display text-3xl font-black uppercase">Advertising spaces</h2>
          <div className="mt-5 overflow-x-auto" tabIndex={0} role="region" aria-label="Advertising spaces table (scrolls sideways)">
            <table className="w-full min-w-[560px] text-left text-sm">
              <thead>
                <tr className="border-b-2 border-ink">
                  <th scope="col" className="py-2.5 pr-3">Slot</th>
                  <th scope="col" className="py-2.5 pr-3">Placement</th>
                  <th scope="col" className="py-2.5 pr-3">Where it appears</th>
                  <th scope="col" className="py-2.5">Creative ratio</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {slots.map((s) => (
                  <tr key={s.id}>
                    <td className="py-3 pr-3">
                      <span className="font-display rounded-xs bg-brand px-2 py-1 font-black text-white">{s.id}</span>
                    </td>
                    <td className="py-3 pr-3 font-bold">{s.name}</td>
                    <td className="py-3 pr-3 text-muted">{s.where}</td>
                    <td className="py-3 whitespace-nowrap">{s.ratio}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-sm text-muted">
            Also available: Punjab, India and World section sponsorships. Final artwork sizes, file limits and rates are
            in our media sheet, available on request.
          </p>
          <ul className="mt-8 grid gap-6 sm:grid-cols-2">
            {promises.map(({ icon: Icon, title, text }) => (
              <li key={title} className="flex gap-3">
                <Icon className="mt-0.5 size-6 shrink-0 text-brand" aria-hidden />
                <div>
                  <p className="font-bold">{title}</p>
                  <p className="text-sm text-muted">{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="kicker mb-3 text-muted">Where ads appear on the homepage</p>
          <SlotMap />
          <p className="mt-3 text-xs text-muted">
            Sponsorship buys a labelled advertising space only. It never buys a chart position or news coverage.
          </p>
        </div>
      </section>
      <section aria-labelledby="enquire" className="bg-mist">
        <div className="container-site grid gap-10 py-10 lg:grid-cols-[1fr_1.4fr] lg:py-14">
          <div>
            <h2 id="enquire" className="font-display text-3xl font-black uppercase sm:text-4xl">Make an enquiry</h2>
            <p className="mt-3 text-muted">Tell us what you would like to promote and when. Our team will send the media sheet and availability.</p>
          </div>
          <div className="rounded-sm bg-white p-6 shadow-sm sm:p-8">
            <Form
              submitLabel="Send enquiry"
              successTitle="Thanks — we'll be in touch"
              pendingNotice="Enquiries will be sent to the advertising team once the backend is connected (Phase 3). Nothing has been sent yet."
              fields={[
                { name: "company", label: "Business name", required: true, half: true, autoComplete: "organization" },
                { name: "name", label: "Contact name", required: true, half: true, autoComplete: "name" },
                { name: "email", label: "Email", type: "email", required: true, half: true, autoComplete: "email" },
                { name: "phone", label: "Phone / WhatsApp", type: "tel", half: true, autoComplete: "tel" },
                { name: "slot", label: "Interested in", type: "select", options: slots.map((s) => `${s.id} — ${s.name}`).concat("Section sponsorship", "Not sure yet") },
                { name: "message", label: "Campaign details", type: "textarea", rows: 4, hint: "Dates, budget range and anything else we should know." },
              ]}
            />
          </div>
        </div>
      </section>
    </>
  );
}
