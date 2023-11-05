import { NextFunction, Request, Response } from 'express';
import userRepository from '@repositories/userRepository';
import { EntityNotFoundException } from 'src/exceptions';
import { requiredFieldsValidator } from '@validation/requiredFieldsValidator';
import conversationRepository from '@repositories/conversationRepository';
import { TalkStartConversationService } from 'src/services/talkjs';

class StartConversationController {
  async start(req: Request, res: Response, next: NextFunction) {
    try {
      const { userId, otherUserId } = req.body;

      requiredFieldsValidator({ userId, otherUserId });

      const user = await userRepository.findById(userId);

      if (!user) {
        throw new EntityNotFoundException({
          field: 'userId',
          message: `User not found ${userId}`,
        });
      }

      const otherUser = await userRepository.findById(otherUserId);

      if (!otherUser) {
        throw new EntityNotFoundException({
          field: 'otherUserId',
          message: `User not found ${otherUserId}`,
        });
      }

      const isConversationAlreadyStarted = await conversationRepository.findByUsers({
        userId,
        otherUserId,
      });

      if (isConversationAlreadyStarted) {
        await TalkStartConversationService.registerUserAtTalkJs(isConversationAlreadyStarted);

        res.locals = {
          status: 201,
          data: {
            conversation: isConversationAlreadyStarted,
          },
        };

        return next();
      }

      const isConversationStartedInverse = await conversationRepository.findByUsers({
        userId: otherUserId,
        otherUserId: userId,
      });

      if (isConversationStartedInverse) {
        await TalkStartConversationService.registerUserAtTalkJs(isConversationStartedInverse);

        res.locals = {
          status: 201,
          data: {
            conversation: isConversationStartedInverse,
          },
        };

        return next();
      }

      const conversation = await conversationRepository.create({
        user: { connect: { id: userId } },
        otherUser: { connect: { id: otherUserId } },
      });

      await TalkStartConversationService.registerUserAtTalkJs(conversation);

      res.locals = {
        status: 201,
        data: {
          conversation,
        },
      };

      return next();
    } catch (error) {
      return next(error);
    }
  }
}

export default new StartConversationController();
