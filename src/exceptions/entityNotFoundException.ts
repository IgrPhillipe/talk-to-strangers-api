import { DefaultException, ExceptionTypes } from './defaultException';

export class EntityNotFoundException extends DefaultException {
  constructor(data?: any) {
    super({
      type: ExceptionTypes.USER,
      code: 'ENTITY_NOT_FOUND',
      data: data ?? 'Entity not found',
      statusCode: 404,
    });
  }
}
