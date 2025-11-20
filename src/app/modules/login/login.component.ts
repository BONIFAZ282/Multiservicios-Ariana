// login.component.ts
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent implements OnInit {
  loginForm!: FormGroup;

  constructor(
    private formBuilder: FormBuilder,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loginForm = this.formBuilder.group({
      username: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });
  }

  onSubmit(): void {
    if (this.loginForm.valid) {
      const { username, password } = this.loginForm.value;
      
      if (username === 'admin@gmail.com' && password === '123456') {
        
        Swal.fire({
          icon: 'success',
          title: '¡Bienvenido!',
          text: 'Inicio de sesión exitoso',
          showConfirmButton: false,
          timer: 1500
        }).then(() => {
          this.router.navigate(['/main']);
        });
        
      } else {
        Swal.fire({
          icon: 'error',
          title: 'Error',
          text: 'Usuario o contraseña incorrectos',
          confirmButtonColor: '#ffc107'
        });
      }
    }
  }

  togglePassword(): void {
    const passwordInput = document.querySelector('input[type="password"]') as HTMLInputElement;
    const toggleIcon = document.getElementById('toggleIcon') as HTMLElement;
    
    if (passwordInput) {
      if (passwordInput.type === 'password') {
        passwordInput.type = 'text';
        toggleIcon?.classList.remove('fa-eye');
        toggleIcon?.classList.add('fa-eye-slash');
      } else {
        passwordInput.type = 'password';
        toggleIcon?.classList.remove('fa-eye-slash');
        toggleIcon?.classList.add('fa-eye');
      }
    }
  }
}