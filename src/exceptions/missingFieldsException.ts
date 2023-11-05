import { DefaultException, ExceptionTypes } from './defaultException';

export class MissingFieldsException extends DefaultException {
  constructor(error: any) {
    super({
      type: ExceptionTypes.USER,
      code: 'MISSING_FIELDS',
      data: error,
      statusCode: 400,
    });
  }
}
