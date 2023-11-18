import axios from 'axios';
import { NextFunction, Request, Response } from 'express';
import { adminMessagesQueue } from 'src/services/redis';

class AddAdminMessagesToQueueController {
  async send(req: Request, res: Response, next: NextFunction) {
    try {
      const queue = await adminMessagesQueue.getQueue();

      if (queue.length) {
        const messagesToSend = queue.slice(0, 9);

        const promises = messagesToSend.map(async (messageToSend) => {
          const { id, conversationId, message } = messageToSend;

          try {
            await axios.post(
              `${process.env.TALK_JS_BASE_URL}/conversations/${conversationId}/messages`,
              [
                {
                  text: message,
                  sender: process.env.ADMIN_ID,
                  type: 'UserMessage',
                },
              ],
              {
                headers: {
                  Authorization: `Bearer ${process.env.TALK_JS_APP_KEY}`,
                },
              },
            );

            await adminMessagesQueue.removeFromQueue(id);
          } catch (error) {
            console.log(`Error sending message to TalkJS:${id}`);
          }
        });

        await Promise.all(promises);

        res.locals = {
          status: 200,
          data: {},
        };

        return next();
      }

      res.locals = {
        status: 204,
        data: {},
      };

      return next();
    } catch (error) {
      return next(error);
    }
  }
}

export default new AddAdminMessagesToQueueController();
