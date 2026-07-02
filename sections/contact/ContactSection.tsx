"use client";

import ContactInfo from "./ContactInfo";
import ContactForm from "./ContactForm";

export default function ContactSection() {
  return (
    <section className="relative bg-[#050816] py-32">
      <div className="mx-auto grid max-w-7xl gap-16 px-6 sm:px-8 lg:grid-cols-2 lg:px-12">
        <ContactInfo />
        <ContactForm />
      </div>
    </section>
  );
}