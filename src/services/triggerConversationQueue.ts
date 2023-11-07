import axios from 'axios';

export const triggerConversationQueue = async () => {
  console.log('Triggering conversation queue');

  try {
    await axios.get(
      `${process.env.BASE_URL}/conversation/trigger-conversation-queue`,
    );
  } catch (error) {
    console.log(error);
  }
};
