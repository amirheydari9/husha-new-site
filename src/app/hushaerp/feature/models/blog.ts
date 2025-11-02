import { Images } from './imges';
import { Keyword } from './keyword';
import { ServiceType } from './serviceType';


export class Blog {
  createDate!: Date;
  id!: number;
  title!: string;
  description!: string;
  summary!: string;
  keywords!: Keyword[];
  status!: number;
  image!: Images;
  img!: any;
  serviceId!: number;
  service!: ServiceType;
  headDescription!: string;
  headTitle!: string;
}
