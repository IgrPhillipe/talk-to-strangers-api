export const getReportUserEmailTemplate = (data: {
  motive: string;
  userId: string;
  conversationId: string;
  userName: string;
  date: string;
  message: string;
  messageId: string;
}): string => {
  const { conversationId, motive, userId, userName, date, message, messageId } =
    data;

  const template = `
  <div>
  <p>Hi,
  <br />
  A message by ${userName} was reported. Please find the details below:</p>
  <b>Message ID:</b> ${messageId} <br/>
  <b>Conversation ID:</b> ${conversationId} <br/>
  <b>User ID:</b> ${userId} <br/>
  <b>Message:</b> ${message} <br/>
  <b>Report motive:</b> ${motive} <br/>
  <b>Date:</b> ${date}</p>
  
  <p>Kindly verify and respond,</p>
  </div>
  
  `;

  return template;
};
