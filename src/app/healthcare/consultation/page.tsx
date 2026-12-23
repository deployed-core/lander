import { getCountries, getCountryCallingCode } from "libphonenumber-js/min";
import type { Metadata } from "next";
import ConsultationForm from "./ConsultationForm";
import Illustration from "./Illustration";
import HeroFilm from "./HeroFilm";
import s from "./consultation.module.css";

const title = "Healthcare has more room to grow with AI";
const description = "Discover where AI could create the most value within your healthcare organisation through a complimentary consultation with our team.";
const url = "https://healthcare.deployed.md/";
const images = [url + "assets/consultation/poster.jpg"];
export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url, images },
  twitter: { card: "summary_large_image", title, description, images },
};

const regions = new Intl.DisplayNames(["en"], { type: "region" });
const countries = getCountries().map((code) => ({
  code,
  name: regions.of(code) || code,
  dial: getCountryCallingCode(code),
})).sort((a, b) => a.name.localeCompare(b.name, "en"));

const possibilities = [
  ["Never miss an enquiry", "Attend to patient enquiries, scheduling and appointment requests around the clock."],
  ["Bring more patients back", "Automate personalised follow-ups and improve continuity of care."],
  ["Give time back to your team", "Automate repetitive documentation, administrative tasks and coordination."],
  ["Stay ahead of patient needs", "Monitor patient progress and flag potential concerns for timely clinical review."],
  ["Grow without increasing overhead proportionally", "Expand your operational capacity with your existing team."],
  ["Make informed decisions", "Turn fragmented healthcare data into actionable insights."],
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
      <main>
        <section className={`${s.hero} on-navy`} id="overview" aria-labelledby="headline">
          <div className={`${s.wrap} ${s.heroContent}`}>
            <header className={s.header}>
              <a href={company}>{logo}</a>
              <nav aria-label="Healthcare">
                <a href="#possibilities">Possibilities</a>
                <a className={s.outline} href="#form">Free consultation <span aria-hidden="true">↘</span></a>
              </nav>
            </header>
            <div className={s.intro}>
              <div className={s.eyebrow}><Pulse />Deployed for healthcare</div>
              <h1 id="headline">Healthcare has more<br /> room to <em>grow with AI.</em></h1>
              <p>Bring intelligent automation into your everyday operations. Enable your teams to serve more patients, reduce operational costs and deliver better patient experiences.</p>
              <a className={s.button} href="#form">Discover Your AI Potential <span aria-hidden="true">↘</span></a>
              <small>For independent practitioners, clinics, hospitals and healthcare networks.</small>
            </div>
            <div className={s.heroBottom}>
              <a href="#possibilities"><span aria-hidden="true">↓</span> Scroll to explore</a>
              <HeroFilm />
            </div>
          </div>
        </section>

        <section className={`${s.wrap} ${s.possibilities}`} id="possibilities" aria-labelledby="ideas">
          <div className={s.ideasIntro}>
            <div className={s.eyebrow}><Pulse />Possibilities</div>
            <h2 id="ideas">Imagine what your organisation could <em>do with AI.</em></h2>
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
            <h3>Where Deployed comes in.</h3>
            <div>
              <p>We bring deep expertise in Applied AI and the engineering capabilities to design and implement custom AI workflows around your existing healthcare operations.</p>
              <p>We help you identify what’s worth automating, build it and measure its impact.</p>
            </div>
            <a href="#form" className={s.button}>Explore Your Opportunities <span aria-hidden="true">↓</span></a>
          </div>
        </section>

        <section id="form" className={s.consultation} aria-labelledby="form-title">
          <div className={s.wrap}>
            <div className={s.formHeader}>
              <a href="#overview" aria-label="Deployed healthcare overview">
                <img src="/assets/logo-horizontal-white.png" alt="Deployed" width="132" height="29" />
              </a>
              <a href="#overview">Back to overview <span aria-hidden="true">↑</span></a>
            </div>
            <div className={s.invite}>
              <h2 id="form-title">Let’s explore what AI can do <em>for you.</em></h2>
              <p>{description}</p>
            </div>
            <ConsultationForm countries={countries} />
          </div>
        </section>
      </main>
      <footer className={`${s.footer} on-navy`}>
        <div className={s.wrap}>
          <a href={company}>{logo}</a>
          <p>Bringing intelligent automation to healthcare.</p>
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
