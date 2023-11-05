import axios from 'axios';

import { ConversationEntity } from 'src/entities';

class TalkStartConversationService {
  registerUserAtTalkJs = async (conversation: ConversationEntity) => {
    const {
      id,
      user,
      otherUser,
    } = conversation;

    const conversationData = {
      participants: [
        user.id,
        otherUser.id,
      ]
    };

    try {
      await axios.put(`${process.env.TALK_JS_BASE_URL}/conversations/${id}`, conversationData, {
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${process.env.TALK_JS_APP_KEY}`,
        },
      });
    } catch (error) {
      console.log(error);
    }
  }
}

export default new TalkStartConversationService();
