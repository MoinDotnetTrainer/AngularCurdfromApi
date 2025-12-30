import { Component } from '@angular/core';

@Component({
  selector: 'app-pipes-example',
  standalone: false,
  templateUrl: './pipes-example.component.html',
  styleUrl: './pipes-example.component.css'
})
export class PipesExampleComponent {

CompanyName:string="welcome to Accenture";
today = new Date();

price = 2500;

value = 3.14159;
score = 0.75;
user = { name: 'Rahul', age: 22 };


}
