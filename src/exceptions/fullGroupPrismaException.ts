import { DefaultException, ExceptionTypes } from './defaultException';

export class FullGroupPrismaException extends DefaultException {
  constructor() {
    super({
      type: ExceptionTypes.SYSTEM,
      code: 'GROUP_FULL',
      message: 'Group is full',
      statusCode: 424,
    });
  }
}
