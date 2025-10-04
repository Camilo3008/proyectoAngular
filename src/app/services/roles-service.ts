import { inject, Injectable, signal } from '@angular/core';
import { environment } from '../../environments/environment.development';
import { Rol } from '../models/roles-model';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { catchError, finalize } from 'rxjs/operators';
import { of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class RolesService {
  
  private apiUrl = environment.apiUrl + '/roles';

  private http = inject(HttpClient)


  //signals con lista de usuarios
  private rolesSignals = signal<Rol[]>([])

  //indicar si esta cargando
  private rolesCargandoSignal = signal<boolean>(false);                     // false    en esta parte ponemos el valor por defecto de los signals

  //para errores
  private rolesErrorSignal = signal<string | null>(null);



  //exponer los signals como solo lectura
  roles = this.rolesSignals.asReadonly();
  cargando = this.rolesCargandoSignal.asReadonly();
  error = this.rolesErrorSignal.asReadonly();




  //metodo para cargar los roles
  getRoles(): void {

    //activamos los signals
    this.rolesCargandoSignal.set(true);
    this.rolesErrorSignal.set(null);
    

    this.http.get<Rol[]>(this.apiUrl)
    .pipe(
      catchError((error: HttpErrorResponse) => {

        console.error('Error al cargar los roles:', error);
        
        let errorMessage = 'Error al cargar los roles';
        if (error.status === 404) {
          errorMessage = 'Endpoint de roles no encontrado';
        } else if (error.status >= 500) {
          errorMessage = 'Error del servidor al cargar roles';
        }
        
        this.rolesErrorSignal.set(errorMessage);
        return of([]); // Retorna un array vacío en caso de error
 
      }), finalize(() => {
        this.rolesCargandoSignal.set(false);
      })
    )
    .subscribe({
      next: (roles: Rol[]) => {
        this.rolesSignals.set(roles);
      },
      error: (error) => {
        console.error('Error en subscribe:', error);  
      }
    })
  }





  // registrr un nuevo rol

  postRoles(rol: Partial<Rol>) : void {
    this.rolesCargandoSignal.set(true);
    this.rolesErrorSignal.set(null);


    this.http.post<Rol>(this.apiUrl, rol)
    .pipe(
       catchError((error: HttpErrorResponse) => {
        console.error('Error al crear rol:', error);
        this.rolesErrorSignal.set('No se pudo crear el rol');
        return of(null);
      }),
      finalize(() => {
        this.rolesCargandoSignal.set(false);
      })
    )
    .subscribe((nuevoRol) => {
      if (nuevoRol) {
        // agregamos el nuevo rol a la lista sin recargar todo
        this.rolesSignals.update(roles => [...roles, nuevoRol]);
      }
    });

    


  }









}
