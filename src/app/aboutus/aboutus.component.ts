import { Component } from '@angular/core';
import { MyServiceService } from '../my-service.service';
@Component({
  selector: 'app-aboutus',
  standalone: false,
  templateUrl: './aboutus.component.html',
  styleUrl: './aboutus.component.css'
})
export class AboutusComponent {

  mydata:any;
  Name:any;
constructor(private MySer:MyServiceService){
this.mydata  = MySer.getUserName()
this.Name = MySer.MyCompanyName;
}

}
