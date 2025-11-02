import { Errors, IErrors } from './errors.model';
export interface IError {
  number: number;
  code: string;
  message: string;
  timestamp: string;
  errors: IErrors;
}
export class Error {
  number!: number;
  code!: string;
  message!: string;
  timestamp!: string;
  errors!: Errors;
}

