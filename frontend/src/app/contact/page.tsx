import type { Metadata } from "next";

import ContactForm from "@/components/contact/ContactForm";
import { admissions, formatIndianPhone, formatOfficeAddress, officeEmail, offices } from "@/lib/contact";
import { generateStandardPageSchemas } from "@/lib/schema";

const pageTitle = "Contact Admissions & Partnerships";
const title = `${pageTitle} - Charters' Union`;
const description =
  "Contact Charters' Union for help choosing a programme, questions about admissions or course applications, and enquiries about corporate partnerships.";
const canonical = "https://chartersunion.com/contact";
const socialImage =
  "https://res.cloudinary.com/ducgcl4dg/image/upload/f_jpg,w_1200,h_630,c_fill/v1768578300/background_bvoits.webp";

export const metadata: Metadata = {
  title: pageTitle,
  description,
  alternates: { canonical },
  openGraph: {
    title,
    description,
    url: canonical,
    siteName: "Charters' Union",
    type: "website",
    images: [{ url: socialImage, width: 1200, height: 630, alt: title }],
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [socialImage],
  },
};

const contactLink = "underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B30437]";

export default function ContactPage() {
  const schema = generateStandardPageSchemas({
    path: "/contact",
    name: title,
    description,
    type: "ContactPage",
    breadcrumbItems: [
      { name: "Home", url: "https://chartersunion.com" },
      { name: "Contact", url: canonical },
    ],
  });

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
      <script
        id="contact-page-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <p className="mb-3 text-sm font-semibold text-[#B30437]">Contact us</p>
          <h1 className="text-balance text-4xl font-bold tracking-tight text-neutral-950 sm:text-5xl">
            Contact Charters&apos; Union
          </h1>
          <p className="mt-4 max-w-lg leading-relaxed text-neutral-700">
            Have a question about our programmes, admissions, or corporate
            partnerships? Get in touch with our team to discuss your next step.
          </p>

          <section className="mt-8 border-t border-neutral-200 pt-8" aria-labelledby="contact-team">
            <h2 id="contact-team" className="text-2xl font-semibold tracking-tight">
              Talk with our team
            </h2>
            <div className="mt-3 flex flex-col items-start gap-2 text-lg font-semibold text-[#B30437]">
              <a href={`tel:${admissions.telephone}`} className={contactLink}>{formatIndianPhone(admissions.telephone)}</a>
              <a href={`mailto:${admissions.email}`} className={`${contactLink} max-w-full wrap-break-word`}>
                {admissions.email}
              </a>
            </div>

            <div className="mt-8 space-y-6">
              {Object.entries(offices).map(([id, office]) => (
                <div key={id} id={id} className="scroll-mt-24">
                  <h3 className="font-semibold text-neutral-950">Charters&apos; Union - {office.city}</h3>
                  <address className="mt-1 max-w-md space-y-1 text-sm leading-relaxed text-neutral-700 not-italic">
                    <p>{formatOfficeAddress(office)}</p>
                    <p>Call Us: <a href={`tel:${office.telephone}`} className={contactLink}>{formatIndianPhone(office.telephone)}</a></p>
                    <p>Email Us: <a href={`mailto:${officeEmail}`} className={contactLink}>{officeEmail}</a></p>
                  </address>
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(formatOfficeAddress(office))}`}
                    aria-label={`Direction to the ${office.city} office`}
                    className={`${contactLink} mt-2 inline-block text-sm font-semibold text-[#B30437]`}
                  >
                    Direction
                  </a>
                </div>
              ))}
            </div>
          </section>
        </div>

        <section className="min-w-0 rounded-2xl bg-[#fafafa] p-5 sm:p-8" aria-labelledby="contact-message">
          <h2 id="contact-message" className="mb-6 text-2xl font-semibold tracking-tight">
            Send us a message
          </h2>
          <ContactForm />
        </section>
      </div>

      <section className="mt-12 sm:mt-16" aria-labelledby="contact-map">
        <h2 id="contact-map" className="mb-4 text-2xl font-semibold tracking-tight">Find our Kolkata office</h2>
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3032.4048305328783!2d88.3518572!3d22.543633999999997!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a0277fd1b0e1209%3A0x31809316a7d333f2!2sCharters%20Union!5e1!3m2!1sen!2sin!4v1796217465943!5m2!1sen!2sin"
          title="Map of the Charters Union Kolkata office"
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
          className="h-72 w-full rounded-2xl border-0 bg-neutral-100 sm:h-96"
        />
      </section>
    </div>
  );
}
