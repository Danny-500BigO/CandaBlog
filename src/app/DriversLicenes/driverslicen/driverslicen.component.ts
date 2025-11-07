import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule, Location } from '@angular/common';

@Component({
  selector: 'app-driverslicen',
  imports: [],
  templateUrl: './driverslicen.component.html',
  styleUrl: './driverslicen.component.css'
})
export class DriverslicenComponent {

  constructor(private location: Location, private router: Router){

  }

  ngOnInit(){

  }

  back(){
    this.location.back();

  }

  next() {
    this.router.navigate(['/health']);
  }

}
