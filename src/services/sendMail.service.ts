import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY as string);

export const sendEmail = async (data: {
  emailTo: string;
  subject: string;
  htmlTemplate: string;
}) => {
  const { emailTo, subject, htmlTemplate } = data;

  await resend.emails.send({
    from: 'onboarding@resend.dev',
    to: emailTo,
    subject,
    html: htmlTemplate,
  });
};
