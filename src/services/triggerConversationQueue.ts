import axios from 'axios';

export const triggerConversationQueue = async () => {
  try {
    await axios.get(
      `${process.env.BASE_URL}/conversation/trigger-conversations-queue`,
    );
  } catch (error) {
    console.log(error);
  }
};
