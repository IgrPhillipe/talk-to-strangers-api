/* eslint-disable no-unused-vars */
/* eslint-disable no-shadow */
export enum ExceptionTypes {
  USER = 'USER',
  ADMIN = 'ADMIN',
  SYSTEM = 'SYSTEM',
  SECURITY = 'SECURITY',
  UNKNOWN = 'UNKNOWN',
}

export interface Exception {
  type: ExceptionTypes;
  code: string;
  data?: any;
  message?: string;
  statusCode?: number;
}

export class DefaultException extends Error implements Exception {
  type: ExceptionTypes;
  code: string;
  data?: any;
  statusCode?: number;

  constructor(exception: Exception) {
    super(exception.message);
    this.code = exception.code;
    this.type = exception.type;
    this.data = exception.data;
    this.statusCode = exception.statusCode;
  }
}
