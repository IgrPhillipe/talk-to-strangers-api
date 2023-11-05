import { DefaultException, ExceptionTypes } from "./defaultException";

export class SocketException extends DefaultException {
  constructor(error: any) {
    super({
      type: ExceptionTypes.SYSTEM,
      code: 'SOCKET',
      data: error,
      statusCode: 424
    });
  }
}
