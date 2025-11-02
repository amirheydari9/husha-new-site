import { Service } from './service';
export class ResWebinar {
    description?: string;
    id: number;
    link?: string;
    medialink?: string;
    service?: Service;
    startDate: number;
    endDate?: number;
    status: number;
    teacher: string;
    title: string;
    image?: string;
}
