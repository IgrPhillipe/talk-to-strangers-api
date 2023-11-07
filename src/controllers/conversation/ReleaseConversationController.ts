import { NextFunction, Request, Response } from 'express';
import { requestConversationQueue } from 'src/services/redis';
import { socketEventEmitterService } from 'src/server';

const shuffle = (array) => {
  let currentIndex = array.length;
  let randomIndex;

  while (currentIndex > 0) {
    randomIndex = Math.floor(Math.random() * currentIndex);
    currentIndex--;

    [array[currentIndex], array[randomIndex]] = [
      array[randomIndex],
      array[currentIndex],
    ];
  }

  return array;
};

const sortByGender = (a, b) => {
  if (a.gender === 'M' && b.gender !== 'M') {
    return -1;
  }
  if (a.gender !== 'M' && b.gender === 'M') {
    return 1;
  }

  return 0;
};

class ReleaseConversationController {
  async release(req: Request, res: Response, next: NextFunction) {
    try {
      const queue = await requestConversationQueue.getQueue();
      queue.sort(sortByGender);

      const queue1 = queue.slice(0, Math.floor(queue.length / 2));
      const queue2 = shuffle(queue.slice(Math.floor(queue.length / 2)));

      const shuffledQueue = [...queue1, ...queue2];

      console.log(
        'Queue length before:',
        (await requestConversationQueue.getQueue()).length,
      );

      shuffledQueue.forEach(async (_, index, array) => {
        if (index % 2 === 0 && index + 1 < array.length) {
          const user = array[index];
          const otherUser = array[index + 1];

          const roomName1 = user.id;
          const roomName2 = otherUser.id;

          socketEventEmitterService.emit({
            channel: 'release_conversation',
            data: {
              pair: {
                conversationId: `${user.id}-${otherUser.id}`,
                user: user.id,
                otherUser: otherUser.id,
              },
            },
            roomName: roomName1,
          });

          socketEventEmitterService.emit({
            channel: 'release_conversation',
            data: {
              pair: {
                conversationId: `${user.id}-${otherUser.id}`,
                user: otherUser.id,
                otherUser: user.id,
              },
            },
            roomName: roomName2,
          });

          await Promise.all([
            requestConversationQueue.removeUserFromQueue(user.id),
            requestConversationQueue.removeUserFromQueue(otherUser.id),
          ]);
        }
      });

      console.log(
        'Queue length after:',
        (await requestConversationQueue.getQueue()).length,
      );

      res.locals = {
        status: 200,
      };

      return next();
    } catch (error) {
      return next(error);
    }
  }
}

export default new ReleaseConversationController();
