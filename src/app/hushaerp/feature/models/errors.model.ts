export interface IErrors extends Array<IErrors>{
  name: string;
  summary: string;
  detail: string;
}
export class Errors {
  name!: string;
  summary!: string;
  detail!: string;
}

