import { Component, OnInit } from '@angular/core';
import { filter, Observable } from 'rxjs';
@Component({
  selector: 'app-observale-ex',
  standalone: false,
  templateUrl: './observale-ex.component.html',
  styleUrl: './observale-ex.component.css'
})
export class ObservaleExComponent implements OnInit {
constructor(){}

// component life cycle
ngOnInit(): void {
  const obs = new Observable(sub=>{
    console.log("observable works");
    sub.next("emiting data 1");
    sub.next("emiting data 2");
    sub.next("emiting data 3");
  });
  //obs.subscribe(res=>console.log(res));   // lazy
  obs.pipe(filter(d=>d==="emiting data 2")).subscribe(res=>console.log(res));

  
  const prom = new Promise(res=>{
    console.log('Promse works')
    res('promise data 1');
    res('promise data 2');
    res('promise data 3');
  });
  //prom.then(res=>console.log(res));  // eager
}


}
