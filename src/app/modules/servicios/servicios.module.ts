import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ServiciosRoutingModule } from './servicios-routing.module';
import { RegistroServicioComponent } from './registro-servicio/registro-servicio.component';
import { ListaServiciosComponent } from './lista-servicios/lista-servicios.component';
import { DetalleServicioComponent } from './detalle-servicio/detalle-servicio.component';


@NgModule({
  declarations: [
    RegistroServicioComponent,
    ListaServiciosComponent,
    DetalleServicioComponent
  ],
  imports: [
    CommonModule,
    ServiciosRoutingModule
  ]
})
export class ServiciosModule { }
