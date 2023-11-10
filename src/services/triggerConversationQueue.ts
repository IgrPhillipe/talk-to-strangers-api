import axios from 'axios';

export const triggerConversationQueue = async () => {
  try {
    await axios.get(`${process.env.BASE_URL}/conversation/trigger-queue`);
  } catch (error) {
    console.log(error);
  }
};
