import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'summary'
})
export class SummaryPipe implements PipeTransform {
   
   transform(value: string) {
    console.log(value);
    return value.slice(0, 50)+`.....`
  }

}
