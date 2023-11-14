import { DefaultException, ExceptionTypes } from './defaultException';

export class FullGroupPrismaException extends DefaultException {
  constructor(code: string) {
    super({
      type: ExceptionTypes.SYSTEM,
      code,
      statusCode: 424,
    });
  }
}
