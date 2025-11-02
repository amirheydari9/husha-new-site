import { TheDocument } from "./document.model";

export class ReqWebinar {
    id: number;
    description: string
    endDate: string;
    image: TheDocument;
    link: string;
    medialink: string;
    serviceId: number;
    startDate: number;
    status: number;
    teacher: string;
    title: string;
}
