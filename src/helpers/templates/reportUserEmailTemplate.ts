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
    <p>Hi,</p>
    <p>A message by ${userName} was reported. Please find the details below:</p>
    <p><b>Message ID:</b> ${messageId}</p>
    <p><b>Conversation ID:</b> ${conversationId}</p>
    <p><b>User ID:</b> ${userId}</p>
    <p><b>Message:</b> ${message}</p>
    <p><b>Report motive:</b> ${motive}</p>
    <p><b>Date:</b> ${date}</p>
    <br />
    <br />
    <p>Kindly verify and respond,</p>
    </div>
  `;

  return template;
};
