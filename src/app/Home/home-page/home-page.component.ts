import { Component } from '@angular/core';
import { Dialog } from 'primeng/dialog';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home-page',
  imports: [Dialog, ButtonModule, InputTextModule, CommonModule],
  templateUrl: './home-page.component.html',
  styleUrl: './home-page.component.css',
})
export class HomePageComponent {
  isShow: Boolean = false;
  visible: boolean = false;
  constructor(private router: Router) {}

  ngOnInit() {}

  showDialog() {
    this.visible = true;
  }

  showModal() {
    this.isShow = !this.isShow;
    console.log('come');
  }

  navigateToJobs(page: any) {
    switch (page) {
      case 'jobs':
        this.router.navigate(['/', 'jobs']);
        break;

      case 'housing':
        this.router.navigate(['/', 'housing']);
        break;

      case 'banking':
        this.router.navigate(['/', 'banking']);
        break;

      case 'driver':
        this.router.navigate(['/', 'licence']);
        break;

      case 'health':
        this.router.navigate(['/', 'health']);
        break;

      default:
        this.router.navigate(['/', ' ']);
    }
  }
}
