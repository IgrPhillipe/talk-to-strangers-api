import { DefaultException, ExceptionTypes } from './defaultException';

export class AlreadyRegisteredException extends DefaultException {
  constructor(data?: any) {
    super({
      type: ExceptionTypes.SECURITY,
      code: 'ALREADY_REGISTERED',
      data: data ?? 'Data already registered',
      statusCode: 400,
    });
  }
}
