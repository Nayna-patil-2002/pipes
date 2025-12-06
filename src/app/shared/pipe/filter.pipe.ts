import { Pipe, PipeTransform } from '@angular/core';
import { Icricketer } from '../models/table';

@Pipe({
  name: 'filter'
})
export class FilterPipe implements PipeTransform {

  transform(value:Array<Icricketer>, searchValue:string, searchBy: string) {
      if(!searchValue){
        return value
      }

      if(!value){
        return []
      }

       console.log(searchBy)
       let filterarr=value.filter((cricketer) => 
       (cricketer as any)[searchBy].toString().toLowerCase().includes(searchValue.toLowerCase()));

      return filterarr
  }

}
