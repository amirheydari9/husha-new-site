import { TheDocument } from "./document.model";

export class ReqGuidelines {
    id:number;
    description: string
    documents: TheDocument;
    image: TheDocument;
    serviceId: number;
    status: number;
    title: string;
}
