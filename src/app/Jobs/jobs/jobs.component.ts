import { Component } from '@angular/core';
import { CommonModule, Location } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-jobs',
  imports: [CommonModule],
  templateUrl: './jobs.component.html',
  styleUrl: './jobs.component.css'
})
export class JobsComponent {


  constructor(private location: Location,private router: Router){

  }

  ngOnInit(){

  }

  back(){
    this.location.back();

  }

  next() {
    this.router.navigate(['/housing']);
  }

}
