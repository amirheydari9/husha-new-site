import { Error, IError } from './error.model';
export interface IResponse {
  response: any;
  error: IError;
}
export class Response {
  response!: any;
  error!: Error;
}
