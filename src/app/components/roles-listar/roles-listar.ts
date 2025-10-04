import { Component, inject } from '@angular/core';
import { RolesService } from '../../services/roles-service';

@Component({
  selector: 'app-roles-listar',
  imports: [],
  templateUrl: './roles-listar.html',
  styleUrl: './roles-listar.scss'
})
export class RolesListar {

  rolesService = inject(RolesService)

  roles = this.rolesService.roles

  ngOnInit() {
    this.rolesService.getRoles()
  }
  
}
