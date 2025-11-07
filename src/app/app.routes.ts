import { Routes } from '@angular/router';
import { HomePageComponent } from './Home/home-page/home-page.component';
import { JobsComponent } from './Jobs/jobs/jobs.component';
import { HousingComponent } from './Housing/housing/housing.component';
import { BankingComponent } from './Banking/banking/banking.component';
import { DriverslicenComponent } from './DriversLicenes/driverslicen/driverslicen.component';
import { HealthcareComponent } from './HealthCare/healthcare/healthcare.component';

export const routes: Routes = [
    {path : '' , component : HomePageComponent },
    {path : 'jobs' ,  component: JobsComponent},
    {path : 'housing' ,  component: HousingComponent},
    {path : 'banking' ,  component: BankingComponent},
    {path : 'licence' ,  component: DriverslicenComponent},
    {path : 'health' ,  component: HealthcareComponent}

];
