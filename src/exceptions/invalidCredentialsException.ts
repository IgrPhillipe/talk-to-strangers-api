import { DefaultException, ExceptionTypes } from './defaultException';

export class InvalidCredentialsException extends DefaultException {
  constructor() {
    super({
      type: ExceptionTypes.SECURITY,
      code: 'INVALID_CREDENTIALS',
      data: 'Invalid credentials',
      statusCode: 401,
    });
  }
}
