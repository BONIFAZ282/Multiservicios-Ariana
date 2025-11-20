import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { MainRoutingModule } from './main-routing.module';
import { AdministradorComponent } from './administrador/administrador.component';
import { SharedModule } from '../../shared/shared.module';  // Importa el módulo

@NgModule({
  declarations: [
    AdministradorComponent
  ],
  imports: [
    CommonModule,
    MainRoutingModule,
    SharedModule
  ]
})
export class MainModule { }
