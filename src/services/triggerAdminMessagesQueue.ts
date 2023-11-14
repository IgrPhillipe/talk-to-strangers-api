import axios from 'axios';

export const triggerAdminMessagesQueue = async () => {
  try {
    await axios.get(
      `${process.env.BASE_URL}/conversation/trigger-admin-messages-queue`,
    );
  } catch (error) {
    console.log(error);
  }
};
