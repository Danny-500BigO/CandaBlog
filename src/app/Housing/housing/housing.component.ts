import { Component } from '@angular/core';
import { CommonModule, Location } from '@angular/common';
import { Router } from '@angular/router';


@
Component({
  selector: 'app-housing',
  imports: [CommonModule],
  templateUrl: './housing.component.html',
  styleUrl: './housing.component.css'
})
export class HousingComponent {

  constructor(private location: Location, private router: Router){

  }

  ngOnInit(){

  }

  back(){
    this.location.back();

  }

  next() {
    this.router.navigate(['/banking']);
  }
}
