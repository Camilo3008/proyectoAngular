import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RolesCrear } from './roles-crear';

describe('RolesCrear', () => {
  let component: RolesCrear;
  let fixture: ComponentFixture<RolesCrear>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RolesCrear]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RolesCrear);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
