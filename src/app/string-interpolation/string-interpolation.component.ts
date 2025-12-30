import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-string-interpolation',
  standalone: false,
  templateUrl: './string-interpolation.component.html',
  styleUrl: './string-interpolation.component.css'
})
export class StringInterpolationComponent {
Name:string='Welcome to my Angular App';
AppCount:number=34;
price = 100;
tax = 10;

getMessage() {
  return 'Hello User';
}


Add(x:number,y:number) {
  return x+y;
}


user = {
  name: 'Rahul',
  age: 20
};

// Prop Binding
ISActive:boolean=true;

Title:string="Some Para Title";

Mycolor:string='green';
fontsize='50px';

mystyles={
color:'green',
fontsize:'20px',
}

// event binding ex

count:number=0;
ClickMe(){
this.count++;
}

Keypress(){
  alert('u pressed');
}

username = '';

updateName(event: any) {
  this.username = event.target.value;
}

//two way data binding
Address:any=undefined;



}
