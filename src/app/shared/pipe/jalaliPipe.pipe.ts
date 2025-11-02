import { Pipe, PipeTransform } from '@angular/core';
import { milisecondToJalali, milisecondToJalaliDT } from 'src/app/public/date-time';
@Pipe({
    name: 'jalali',
    standalone: false
})
export class JalaliPipe implements PipeTransform {
  transform(value, type: string = 'date'): any {
    let jalali = '';
    if (value) {
      if (type == 'date') {
        jalali = milisecondToJalali(value);
      } else if (type == 'dateTime') {
        jalali = milisecondToJalaliDT(value);
      }
    }
    return jalali;

  }
}