import { Component } from '@angular/core';
import { cricketers } from './shared/const/tabel';
import { Icricketer } from './shared/models/table';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'Lorem ipsum dolor sit, amet consectetur adipisicing elit. Impedit aspernatur cupiditate eaque quod qui quo, repudiandae ipsam assumenda dicta reprehenderit voluptatem non hic exercitationem molestiae magnam aliquid nam facere nihil.';

  courseInfo={
    title:"mean Stack",
    students:'4567',
    rating:4.7895,
    realesdate:new Date(2024,1,29),
    price:9.99
  }

  crickterArr:Array<Icricketer>=cricketers;
  searchValue:string=''
  searchBy:string="name"

}
