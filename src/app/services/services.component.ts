import { Component } from '@angular/core';
import { MyServiceService } from '../my-service.service';
@Component({
  selector: 'app-services',
  standalone: false,
  templateUrl: './services.component.html',
  styleUrl: './services.component.css'
})
export class ServicesComponent {

  myresult:any;
constructor(private myres:MyServiceService){
  this.myresult=myres.getUserName()
}
}
