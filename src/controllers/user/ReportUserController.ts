import { NextFunction, Request, Response } from 'express';
import userRepository from '@repositories/userRepository';
import { EntityNotFoundException } from 'src/exceptions';
import conversationRepository from '@repositories/conversationRepository';
import { requiredFieldsValidator } from '@validation/requiredFieldsValidator';
import { getReportUserEmailTemplate } from 'src/helpers/templates';
import { sendEmail } from 'src/services';

class ReportUserController {
  report = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { motive, userId, conversationId, message, messageId } = req.body;

      requiredFieldsValidator({
        motive,
        userId,
        conversationId,
        message,
        messageId,
      });

      const user = await userRepository.findById(userId);

      if (!user)
        throw new EntityNotFoundException({
          field: 'user',
          message: 'User not found',
        });

      const conversation = await conversationRepository.findById(
        conversationId,
      );

      if (!conversation) {
        throw new EntityNotFoundException({
          field: 'conversationId',
          message: `Conversation not found ${conversationId}`,
        });
      }

      const htmlTemplate = getReportUserEmailTemplate({
        motive,
        userId,
        conversationId,
        message,
        messageId,
        userName: `${user.firstName} ${user.lastName}`,
        date: new Date().toISOString(),
      });

      await sendEmail({
        emailTo: process.env.EMAIL_USER as string,
        subject: 'Talk to Strangers - Report User',
        htmlTemplate,
      });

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

export default new ReportUserController();
