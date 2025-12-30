import { Component } from '@angular/core';

@Component({
  selector: 'app-exon-directives',
  standalone: false,
  templateUrl: './exon-directives.component.html',
  styleUrl: './exon-directives.component.css'
})
export class ExonDirectivesComponent {


  // Ng if its condtional
MyDiv:boolean=false;


// ng For Looping 
Names =['Raj','Sam','Anu','xyz'];

Employees=[
  {id:1,Name:'raj',Age:45},
  {id:2,Name:'abc',Age:23},
  {id:3,Name:'xyz',Age:35},
  {id:4,Name:'pqr',Age:23}
];

}
