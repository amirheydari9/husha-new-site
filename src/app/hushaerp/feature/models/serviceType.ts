import {Type} from './type';
import {Category} from './category';

export class ServiceType {
  id!: number;
  title!: string;
  description!: string;
  logo!: string;
  status!:	number;
  menuOrder!:	number;
  categories!:	Category[];
  serviceType!: Type;
  serviceTypeId!: number;
  siteShow!: boolean;
  isActive!: boolean;

}
