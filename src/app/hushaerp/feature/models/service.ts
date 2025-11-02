import { Images } from './imges';
import { Category } from './category';
import { ServiceType } from './serviceType';

export class Service {
  id: number;
  title: string;
  description: string;
  logo: Images = { data: '', name: '' };
  status: number;
  menuOrder: number;
  categories: Category[] | number[];
  serviceCategories: number[];
  serviceTypeId: number;
  siteShow: boolean;
  isActive: boolean;
  serviceType?: ServiceType;
}
