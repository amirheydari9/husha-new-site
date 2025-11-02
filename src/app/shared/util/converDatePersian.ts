import {Injectable, Pipe, PipeTransform} from '@angular/core';
import * as moment from 'jalali-moment';

@Pipe({
  name: 'persianDate',
})
@Injectable()
export class PersianDate implements PipeTransform {
  transform(value: any, args?: any): any {
    const MomentDate = moment(value, 'YYYY/MM/DD');
    return MomentDate.locale('fa').format('D MMMM  YYYY ، H:MM');
  }
}
