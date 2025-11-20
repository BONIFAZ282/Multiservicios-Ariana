import { Component, Input } from '@angular/core';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent {
  @Input() companyName: string = 'MULTISERVICIOS "ARIANA"';
  @Input() userName: string = 'Juan Carlos';
  @Input() userRole: string = 'Administrador';
  @Input() showLogo: boolean = false; 
  
  showDropdown = false;

  constructor(private router: Router) {}

  toggleDropdown(): void {
    this.showDropdown = !this.showDropdown;
  }

  closeDropdown(): void {
    this.showDropdown = false;
  }

  navigateTo(route: string): void {
    this.showDropdown = false;
    // Implementar navegación según necesites
    console.log('Navegando a:', route);
  }

  logout(): void {
    this.showDropdown = false;
    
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
        localStorage.removeItem('token');
        this.router.navigate(['/login']);
      }
    });
  }
}