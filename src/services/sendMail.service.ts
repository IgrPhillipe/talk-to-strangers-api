import sendgrid from '@sendgrid/mail';

sendgrid.setApiKey(process.env.SENDGRID_API_KEY as string);

export const sendEmail = async (data: {
  emailTo: string;
  subject: string;
  htmlTemplate: string;
}) => {
  const { emailTo, subject, htmlTemplate } = data;

  await sendgrid.send({
    from: process.env.EMAIL_USER as string,
    to: emailTo,
    subject,
    html: htmlTemplate,
  });
};
