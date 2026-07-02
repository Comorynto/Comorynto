import emailjs from "@emailjs/browser";

interface EmailData {
  name: string;
  email: string;
  project: string;
  message: string;
}

export async function sendEmail(data: EmailData) {
  const serviceID = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!;
  const templateID = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID!;
  const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY!;

  const templateParams = {
    from_name: data.name,
    reply_to: data.email,
    project: data.project,
    message: data.message,
  };

  return emailjs.send(
    serviceID,
    templateID,
    templateParams,
    publicKey
  );
}