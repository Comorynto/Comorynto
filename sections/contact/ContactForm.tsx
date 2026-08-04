"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import FormField from "./FormField";
import { sendEmail } from "@/lib/email";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    project: "Website",
    message: "",
  });

  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState<"" | "success" | "error">("");

  function handleChange(
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setStatus("");

    if (
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.message.trim()
    ) {
      alert("Please fill in all required fields.");
      return;
    }

    try {
      setSending(true);

      await sendEmail(formData);

      setStatus("success");

      setFormData({
        name: "",
        email: "",
        project: "Website",
        message: "",
      });

      setTimeout(() => {
        setStatus("");
      }, 4000);
    } catch (error) {
      console.error(error);

      setStatus("error");

      setTimeout(() => {
        setStatus("");
      }, 4000);
    } finally {
      setSending(false);
    }
  }

  return (
    <motion.form
      onSubmit={handleSubmit}
      initial={{ opacity: 0, x: 40 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.7 }}
      viewport={{ once: true }}
      className="rounded-[36px] border border-white/10 bg-white/5 p-10 backdrop-blur-xl"
    >
      <div className="space-y-6">

        <FormField
          label="Name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Your Name"
        />

        <FormField
          label="Email"
          name="email"
          type="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="you@example.com"
        />

        <FormField
          label="Project Type"
          name="project"
          value={formData.project}
          onChange={handleChange}
          select
          placeholder=""
          options={[
            "Website",
            "AI Solution",
            "UI / UX Design",
            "SEO",
            "Other",
          ]}
        />

        <FormField
          label="Message"
          name="message"
          value={formData.message}
          onChange={handleChange}
          placeholder="Tell us about your project..."
          textarea
        />

        <motion.button
          whileHover={!sending ? { scale: 1.02 } : {}}
          whileTap={!sending ? { scale: 0.98 } : {}}
          disabled={sending}
          type="submit"
          className={`w-full rounded-full py-4 text-lg font-bold transition ${
            sending
              ? "cursor-not-allowed bg-cyan-300 text-black"
              : "bg-cyan-400 text-black hover:bg-cyan-300"
          }`}
        >
          {sending
            ? "Sending..."
            : status === "success"
            ? "✓ Message Sent!"
            : status === "error"
            ? "✕ Try Again"
            : "Send Message"}
        </motion.button>

        {status === "success" && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center text-green-400"
          >
            Your message has been sent successfully!
          </motion.p>
        )}

        {status === "error" && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center text-red-400"
          >
            Something went wrong. Please try again or email us directly below.
          </motion.p>
        )}

        <div className="border-t border-white/10 pt-6">
          <p className="text-center text-sm leading-7 text-gray-400">
            <span className="font-medium text-white">
              Having trouble submitting the form?
            </span>
            <br />
            Email us directly at{" "}
            <a
              href="mailto:comorynto@gmail.com"
              className="font-semibold text-cyan-400 transition hover:text-cyan-300"
            >
              comorynto@gmail.com
            </a>
          </p>
        </div>

      </div>
    </motion.form>
  );
}