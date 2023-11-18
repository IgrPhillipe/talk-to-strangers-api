// import sendgrid from '@sendgrid/mail';

// sendgrid.setApiKey(process.env.SENDGRID_API_KEY as string);

// export const sendEmail = async (data: {
//   emailTo: string;
//   subject: string;
//   htmlTemplate: string;
// }) => {
//   const { emailTo, subject, htmlTemplate } = data;

//   await sendgrid.send({
//     from: process.env.EMAIL_USER as string,
//     to: emailTo,
//     subject,
//     html: htmlTemplate,
//   });
// };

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
    from: 'Talk To Strangers App (Seek Discomfort)',
    to: emailTo,
    subject,
    html: htmlTemplate,
  });
};
