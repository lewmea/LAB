"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import InnerPageLayout from "../components/InnerPageLayout";
import InnerPageBanner from "../components/InnerPageBanner";
import AboutBackground from "../components/AboutBackground";

export default function TermsPage() {
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = contentRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".terms-item",
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, stagger: 0.05, ease: "power3.out" }
      );
    }, el);

    return () => ctx.revert();
  }, []);

  const sections = [
    {
      title: "1. Age Restriction",
      bullets: [
        "Sunbed use is strictly limited to customers aged 18 years or over.",
        "Valid photographic ID may be requested at any time.",
        "Anyone under 18 will be refused access."
      ]
    },
    {
      title: "2. Customer Consultation",
      bullets: [
        "All customers must complete a consultation and skin type assessment before their first tanning session.",
        "Customers must provide accurate and honest information regarding their health and medical history.",
        "Life’s a Beach reserves the right to refuse tanning if it is considered unsuitable or unsafe."
      ]
    },
    {
      title: "3. Safe Tanning",
      bullets: [
        "Protective eyewear must be worn during every tanning session.",
        "Customers must follow the exposure times recommended by trained staff.",
        "Customers should not exceed recommended tanning frequencies.",
        "Customers using medication or products that may increase sensitivity to UV light should seek medical advice before tanning.",
        "Customers use the facilities at their own risk and agree to follow all salon rules and staff instructions."
      ]
    },
    {
      title: "4. Block Minutes",
      bullets: [
        "Block minutes are valid for 12 months from the date of purchase unless otherwise stated.",
        "Minutes have no cash value and cannot be exchanged for cash.",
        "Minutes are non-refundable.",
        "Minutes are for the purchaser only and cannot be transferred without management approval.",
        "Promotional minutes may have different expiry dates."
      ]
    },
    {
      title: "5. Appointments",
      bullets: [
        "Customers are encouraged to arrive on time for appointments.",
        "Late arrivals may have their session shortened or rescheduled where necessary.",
        "Life’s a Beach reserves the right to cancel or amend appointments due to equipment maintenance or unforeseen circumstances."
      ]
    },
    {
      title: "6. Promotions",
      bullets: [
        "Promotional offers are available for limited periods only.",
        "Promotions cannot normally be combined with other offers.",
        "Life’s a Beach reserves the right to amend or withdraw promotions at any time."
      ]
    },
    {
      title: "7. Refunds",
      bullets: [
        "Sunbed sessions, block minutes and tanning services are non-refundable once purchased, except where required by law.",
        "Retail products may be returned if faulty in accordance with UK consumer legislation.",
        "Opened lotions, skincare products and eyewear cannot be returned unless faulty."
      ]
    },
    {
      title: "8. Products",
      bullets: [
        "Only professional indoor tanning lotions approved by Life’s a Beach may be used on our equipment.",
        "Outdoor tanning oils or products likely to damage equipment are prohibited.",
        "Customers may be refused service if unsuitable products are used."
      ]
    },
    {
      title: "9. Salon Equipment",
      bullets: [
        "Customers must report any faults immediately.",
        "Equipment must not be tampered with or misused.",
        "Life’s a Beach reserves the right to stop any session if equipment is being misused."
      ]
    },
    {
      title: "10. Customer Behaviour",
      bullets: [
        "We operate a zero-tolerance policy towards abuse or threatening behaviour, violence or harassment, alcohol or drug misuse, damage to salon property, or misuse of tanning equipment.",
        "Anyone breaching these conditions may be refused future entry without refund."
      ]
    },
    {
      title: "11. Personal Belongings",
      bullets: [
        "Customers are responsible for their own personal belongings. Life’s a Beach accepts no responsibility for loss, theft or damage."
      ]
    },
    {
      title: "12. CCTV",
      bullets: [
        "CCTV operates throughout the salon, excluding private tanning rooms and toilets, for the safety of customers, staff and the business."
      ]
    },
    {
      title: "13. Privacy",
      bullets: [
        "Customer information is collected only for safe tanning assessments, appointment management, membership administration, legal compliance, and marketing communications where consent has been provided.",
        "Personal data is processed in accordance with UK data protection legislation."
      ]
    },
    {
      title: "14. Liability",
      bullets: [
        "Nothing within these Terms & Conditions affects your statutory rights under UK law."
      ]
    },
    {
      title: "15. Amendments",
      bullets: [
        "Life’s a Beach Luxury Tanning Salon reserves the right to amend these Terms & Conditions at any time. The latest version will always be available in the salon and on our website."
      ]
    }
  ];

  return (
    <InnerPageLayout>
      <InnerPageBanner
        title="Terms & Conditions"
        subtitle="General terms, rules, and guidelines for visiting Life’s a Beach Luxury Tanning Salon."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Terms & Conditions" },
        ]}
      />

      <div ref={contentRef} className="relative w-full overflow-hidden">
        <AboutBackground reduced />

        <section className="relative z-10 mx-auto max-w-[900px] px-6 py-20 text-[#3d2b1f]">
          <div className="terms-item mb-12 text-center">
            <span className="section-label">Effective Date: July 2026</span>
            <p className="font-cormorant text-lg italic text-[#5c4538]/90 max-w-2xl mx-auto leading-relaxed">
              These Terms & Conditions apply to all customers using the facilities or purchasing products and services from Life’s a Beach Luxury Tanning Salon.
            </p>
            <div className="flex items-center justify-center gap-3 max-w-[200px] mx-auto mt-8">
              <div className="h-[1px] bg-[#b48b78]/30 flex-1" />
              <span className="font-forum text-[7px] text-[#b48b78]">✦</span>
              <div className="h-[1px] bg-[#b48b78]/30 flex-1" />
            </div>
          </div>

          <div className="space-y-12">
            {sections.map((section, idx) => (
              <div key={idx} className="terms-item border-b border-[#b48b78]/10 pb-8 last:border-0 last:pb-0">
                <h3 className="font-display text-base text-[#3d2b1f] mb-4 tracking-wide">
                  {section.title}
                </h3>
                <ul className="space-y-3 pl-4 list-none font-cormorant text-md text-[#5c4538] leading-relaxed">
                  {section.bullets.map((bullet, bulletIdx) => (
                    <li key={bulletIdx} className="relative pl-5">
                      <span className="absolute left-0 top-[0.55em] w-1.5 h-1.5 rounded-full bg-[#b48b78]/60" />
                      {bullet}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      </div>
    </InnerPageLayout>
  );
}
