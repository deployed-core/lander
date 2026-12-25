import { getCountries, getCountryCallingCode } from "libphonenumber-js/min";
import type { Metadata } from "next";
import ConsultationForm from "./ConsultationForm";
import ConsultationLink from "./ConsultationLink";
import Illustration from "./Illustration";
import HeroFilm from "./HeroFilm";
import s from "./consultation.module.css";

const title = "Deployed | Building reliable AI for Healthcare Technology";
const description = "Deployed helps doctors automate patient enquiries, follow-ups and clinical documentation around the way their practice already works.";
const url = "https://healthcare.deployed.md/";
const ogImage = "https://healthcare.deployed.md/images/healthcare-og.jpg";
const ogImageAlt = "Deployed AI automation for healthcare practices, featuring clinicians working in a hospital environment.";
export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: url },
  robots: { index: true, follow: true, "max-image-preview": "large" },
  openGraph: {
    type: "website",
    title,
    description: "Bringing AI to where it matters most. Helping doctors manage patient enquiries, follow-ups and documentation with less administrative work.",
    url,
    siteName: "Deployed",
    locale: "en_GB",
    images: [{ url: ogImage, width: 1200, height: 630, alt: ogImageAlt }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Deployed | Building reliable AI for Healthcare Technology",
    description: "Helping doctors spend less time managing routine work and more time caring for patients through practical AI automation.",
    images: [{ url: ogImage, alt: ogImageAlt }],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://www.deployed.md/#organization",
      name: "Deployed",
      url: "https://www.deployed.md/",
      sameAs: ["https://www.linkedin.com/company/deployed-md/"],
    },
    {
      "@type": "WebPage",
      "@id": "https://healthcare.deployed.md/#webpage",
      url: "https://healthcare.deployed.md/",
      name: title,
      description,
      inLanguage: "en-GB",
      publisher: { "@id": "https://www.deployed.md/#organization" },
      mainEntity: { "@id": "https://healthcare.deployed.md/#service" },
    },
    {
      "@type": "Service",
      "@id": "https://healthcare.deployed.md/#service",
      name: "Healthcare AI Automation",
      serviceType: "Healthcare workflow automation and AI implementation",
      provider: { "@id": "https://www.deployed.md/#organization" },
      description: "Custom AI workflows for patient enquiries, appointment management, follow-ups, clinical documentation and healthcare administration.",
    },
  ],
};

const regions = new Intl.DisplayNames(["en-GB"], { type: "region" });
const countries = getCountries().map((code) => ({
  code,
  name: regions.of(code) || code,
  dial: getCountryCallingCode(code),
})).sort((a, b) => a.name.localeCompare(b.name, "en-GB"));

const possibilities = [
  ["Patients call when your reception is busy.", "AI can answer routine enquiries, handle appointment requests and flag calls that need your team's attention, even outside clinic hours."],
  ["Patients leave with a care plan. Following up takes work.", "Automate personalised reminders and follow-ups around each patient's care schedule and availability."],
  ["Your last appointment rarely ends your working day.", "AI-assisted documentation can prepare consultation notes, visit summaries and follow-up instructions for your review."],
  ["Patient updates can get buried between appointments.", "Bring patient updates together and flag information that may need your clinical team's attention."],
  ["Hiring another person isn't always the first step.", "Identify repetitive work your existing team can automate before increasing headcount and operating costs."],
  ["Which patients haven't returned for a follow-up?", "Connect appointment records, patient interactions and follow-up history so your team knows who needs attention."],
];

function Pulse() {
  return (
    <svg width="46" height="22" viewBox="0 0 46 22" fill="none" aria-hidden="true">
      <path d="M1 12h12l3-5 4 13L25 2l4 13 3-5 2 2h11" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round" />
    </svg>
  );
}

const logo = <img src="/assets/logo-horizontal-white.png" alt="Deployed" width="148" height="32" />;
const company = "https://www.deployed.md";

export default function ConsultationPage() {
  return (
    <div className={s.page}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <main>
        <section className={`${s.hero} on-navy`} id="overview" aria-labelledby="headline">
          <div className={`${s.wrap} ${s.heroContent}`}>
            <header className={s.header}>
              <a href={company}>{logo}</a>
              <nav aria-label="Healthcare">
                <ConsultationLink>
                  <span className={s.ctaFull}>Request a Free Consultation</span>
                  <span className={s.ctaShort}>Free Consultation</span>
                </ConsultationLink>
              </nav>
            </header>
            <div className={s.intro}>
              <div className={s.eyebrow}><Pulse />Deployed for healthcare</div>
              <h1 id="headline">Building reliable AI<br /> for <em>Healthcare Technology</em></h1>
              <p>While you're seeing patients, enquiries go unanswered, follow-ups get delayed and documentation builds up.</p>
              <p>Deployed brings AI into your everyday operations so your team can spend more time caring for patients and less time managing routine work.</p>
              <ConsultationLink>Request a Free Consultation</ConsultationLink>
              <small>For doctors who own and run their practices.</small>
            </div>
            <div className={s.heroBottom}>
              <HeroFilm />
            </div>
          </div>
        </section>

        <section className={`${s.wrap} ${s.possibilities}`} id="possibilities" aria-labelledby="ideas">
          <div className={s.ideasIntro}>
            <div className={s.eyebrow}><Pulse />Everyday operations</div>
            <h2 id="ideas">Where your practice loses<br /> <em>time, patients and revenue.</em></h2>
          </div>
          <ol className={s.list}>
            {possibilities.map(([heading, copy], index) => (
              <li key={heading}>
                <div className={s.art}>
                  <span aria-hidden="true">0{index + 1}</span>
                  <Illustration index={index} />
                </div>
                <h3>{heading}</h3>
                <p>{copy}</p>
              </li>
            ))}
          </ol>
          <div className={s.expertise}>
            <h3>Your practice already has a way of working. We build around it.</h3>
            <div>
              <p>Our engineers work alongside your team and build AI workflows around your existing systems.</p>
              <p className={s.proof}>
                Physiotherapy clinic in India.{" "}
                <a href="https://www.deployed.md/blog/deployed-physiotherapy-case-study">Read the case study ↗</a>
              </p>
            </div>
            <ConsultationLink>Request a Free Consultation</ConsultationLink>
          </div>
        </section>

        <section id="form" className={s.consultation} aria-labelledby="form-title" tabIndex={-1}>
          <div className={s.wrap}>
            <div className={s.formHeader}>
              <a href="#overview" aria-label="Deployed healthcare overview">
                <img src="/assets/logo-horizontal-white.png" alt="Deployed" width="132" height="29" />
              </a>
            </div>
            <div className={s.invite}>
              <h2 id="form-title">What's taking up<br /> <em>too much of your time?</em></h2>
              <p>Tell us where your practice needs support. We'll discuss which tasks could be automated, what implementation would involve and how the impact could be measured.</p>
            </div>
            <ConsultationForm countries={countries} />
          </div>
        </section>
      </main>
      <footer className={`${s.footer} on-navy`}>
        <div className={s.wrap}>
          <a href={company}>{logo}</a>
          <p>Bringing AI to where it matters most.</p>
          <nav aria-label="Footer">
            <a href={company}>deployed.md</a>
            <a href="https://www.linkedin.com/company/deployed-md/">LinkedIn</a>
            <a href={company + "/privacy"}>Privacy Policy</a>
          </nav>
        </div>
      </footer>
    </div>
  );
}
