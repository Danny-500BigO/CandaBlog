import { Component } from '@angular/core';
import { CommonModule, Location } from '@angular/common';

@Component({
  selector: 'app-healthcare',
  imports: [],
  templateUrl: './healthcare.component.html',
  styleUrl: './healthcare.component.css'
})
export class HealthcareComponent {
  constructor(private location: Location){

  }

  ngOnInit(){

  }

  back(){
    this.location.back();

  }
}
