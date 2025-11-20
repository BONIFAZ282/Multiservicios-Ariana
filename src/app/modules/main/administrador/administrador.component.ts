import { Component } from '@angular/core';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-administrador',
  templateUrl: './administrador.component.html',
  styleUrls: ['./administrador.component.scss']
})
export class AdministradorComponent {

  constructor(private router: Router) {}

  navigateTo(route: string): void {
    console.log('Navegando a:', route);
    
    
    Swal.fire({
      title: `Módulo ${route}`,
      text: 'Esta sección está en desarrollo',
      icon: 'info',
      confirmButtonColor: '#ffc107'
    });
  }

  logout(): void {
    Swal.fire({
      title: '¿Cerrar sesión?',
      text: '¿Estás seguro que deseas salir?',
      icon: 'question',
      showCancelButton: true,
      confirmButtonColor: '#ffc107',
      cancelButtonColor: '#6c757d',
      confirmButtonText: 'Sí, salir',
      cancelButtonText: 'Cancelar'
    }).then((result) => {
      if (result.isConfirmed) {
        // Limpiar el token
        localStorage.removeItem('token');
        
        // Navegar al login
        this.router.navigate(['/login']);
      }
    });
  }
}