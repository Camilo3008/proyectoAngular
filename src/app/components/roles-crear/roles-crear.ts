import { Component, inject } from '@angular/core';

import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RolesService } from '../../services/roles-service';


@Component({
  selector: 'app-roles-crear',
  imports: [ReactiveFormsModule],
  templateUrl: './roles-crear.html',
  styleUrl: './roles-crear.scss'
})
export class RolesCrear {

  private fb = inject(FormBuilder)

  rolesService = inject(RolesService)

  rolForm: FormGroup = this.fb.group({
    nombre: ['', [Validators.required, Validators.minLength(3)]],
    descripcion: [''],
    icono: [''],
    estado: ['']
  })

  onSubmit() {
    if (this.rolForm.valid) {
      this.rolesService.postRoles(this.rolForm.value)
      this.rolForm.reset()    //limpir el formulario despues de enviar. 
    }
  }


}
