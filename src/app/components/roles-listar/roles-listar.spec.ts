import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RolesListar } from './roles-listar';

describe('RolesListar', () => {
  let component: RolesListar;
  let fixture: ComponentFixture<RolesListar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RolesListar]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RolesListar);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
