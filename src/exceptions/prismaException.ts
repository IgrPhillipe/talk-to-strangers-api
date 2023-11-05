import { DefaultException, ExceptionTypes } from './defaultException';

export class PrismaException extends DefaultException {
  constructor(error: any) {
    super({
      type: ExceptionTypes.SYSTEM,
      code: 'PRISMA',
      data: error,
      statusCode: 424,
    });
  }
}
