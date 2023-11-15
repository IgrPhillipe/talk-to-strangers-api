/* eslint-disable no-unused-vars */
/* eslint-disable no-param-reassign */
/* eslint-disable no-plusplus */
import { NextFunction, Request, Response } from 'express';
import { conversationRequestQueue } from 'src/services/redis';
import { socketEventEmitterService, pubClient } from 'src/server';
import { randomUUID } from 'crypto';
import { UserEntity } from 'src/entities';
import conversationRepository from '@repositories/conversationRepository';

type QueueUser = Pick<UserEntity, 'id' | 'gender' | 'email'>;

class ReadyToChatController {
  private shuffleArray = (array: QueueUser[]) => {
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

  private sortByGender = (user: QueueUser, otherUser: QueueUser) => {
    const { gender: userGender } = user;
    const { gender: otherUserGender } = otherUser;

    const order = { M: 1, F: 2, O: 3 };

    return order[userGender] - order[otherUserGender];
  };

  private emitConversation = (
    conversationId: string,
    userId: string,
    otherUserId: string,
  ) => {
    pubClient.publish('ready_to_chat', JSON.stringify({
      pair: { userId, otherUserId, conversationId },
      roomName: userId,
    }));

    socketEventEmitterService.emit({
      channel: 'ready_to_chat',
      data: {
        pair: {
          userId,
          otherUserId,
          conversationId,
        },
      },
      roomName: userId,
    });
  };

  readyToChat = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const queue = await conversationRequestQueue.getQueue();

      if (queue.length) {
        queue.sort(this.sortByGender);

        const halfQueueSize = Math.floor(queue.length / 2);

        const queue1 = queue.slice(0, halfQueueSize);
        const queue2 = this.shuffleArray(queue.slice(halfQueueSize));

        const { male, femaleAndOther } = queue2.reduce(
          (acc, item) => {
            if (item.gender === 'M') {
              acc.male.push(item);
            }

            if (['M', 'F'].includes(item.gender)) {
              acc.femaleAndOther.push(item);
            }

            return acc;
          },
          { male: [] as any[], femaleAndOther: [] as any[] },
        );

        const shuffledQueue = [
          ...queue1,
          ...male,
          ...this.shuffleArray(femaleAndOther),
        ];

        shuffledQueue.forEach(async (_, index, array) => {
          if (index % 2 === 0 && index + 1 < array.length) {
            const { id: userId } = array[index];
            const { id: otherUserId } = array[index + 1];

            const conversationAlreadyExists =
              await conversationRepository.findByUsers({
                userId,
                otherUserId,
              });

            if (conversationAlreadyExists) {
              const nextUser = index + 2;

              if (nextUser < array.length) {
                const conversationId = randomUUID();
                const { id: nextUserId } = array[nextUser];

                shuffledQueue.splice(nextUser, 1);

                this.emitConversation(conversationId, nextUserId, otherUserId);
                this.emitConversation(conversationId, otherUserId, nextUserId);

                await Promise.all([
                  conversationRequestQueue.removeFromQueue(userId),
                  conversationRequestQueue.removeFromQueue(otherUserId),
                ]);
              }

              return;
            }

            const conversationId = randomUUID();

            const conversation = await conversationRepository.create({
              id: conversationId,
              user: { connect: { id: userId } },
              otherUser: { connect: { id: otherUserId } },
            });

            this.emitConversation(conversationId, userId, otherUserId);
            this.emitConversation(conversationId, otherUserId, userId);

            await Promise.all([
              conversationRequestQueue.removeFromQueue(userId),
              conversationRequestQueue.removeFromQueue(otherUserId),
            ]);
          }
        });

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
  };
}

export default new ReadyToChatController();
