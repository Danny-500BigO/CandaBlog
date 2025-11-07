import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DriverslicenComponent } from './driverslicen.component';

describe('DriverslicenComponent', () => {
  let component: DriverslicenComponent;
  let fixture: ComponentFixture<DriverslicenComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DriverslicenComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DriverslicenComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
