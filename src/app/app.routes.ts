import { Routes } from '@angular/router';
import { RolesListar } from './components/roles-listar/roles-listar';
import { RolesCrear } from './components/roles-crear/roles-crear';

export const routes: Routes = [
    

    {path: '',  component: RolesListar},
    {path: 'registrarRoles',  component: RolesCrear},
];
