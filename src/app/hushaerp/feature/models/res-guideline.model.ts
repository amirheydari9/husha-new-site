import { TheDocument } from "./document.model";
import { Service } from "./service"

export class ResGuideline {
    createDate: number;
    description: string;
    documents: TheDocument[];
    id: number;
    image: string
    service: Service;
    status: number;
    title: string;
    headTitle: string;
    headDescription: string;
}
