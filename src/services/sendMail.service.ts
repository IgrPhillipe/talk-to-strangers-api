import { createTransport } from 'nodemailer';

const smtpTransport = createTransport({
  host: 'smtp.gmail.com',
  port: 587,
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_APP_PASSWORD,
  },
});

export const sendEmail = async (data: {
  emailTo: string;
  subject: string;
  htmlTemplate: string;
}) => {
  const { emailTo, subject, htmlTemplate } = data;

  await smtpTransport.sendMail({
    from: process.env.EMAIL_USER,
    to: emailTo,
    subject,
    html: htmlTemplate,
  });
};
