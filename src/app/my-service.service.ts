import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class MyServiceService {

  constructor() { }

  getUserName() {
    return 'My Service Data ';
  }

  MyCompanyName:string="My Company is Accenture";
}
