import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { TrabajadoresRoutingModule } from './trabajadores-routing.module';
import { RegistroTrabajadorComponent } from './registro-trabajador/registro-trabajador.component';
import { ListaTrabajadoresComponent } from './lista-trabajadores/lista-trabajadores.component';
import { AsignacionServicioComponent } from './asignacion-servicio/asignacion-servicio.component';
import { CalendarioTrabajadorComponent } from './calendario-trabajador/calendario-trabajador.component';


@NgModule({
  declarations: [
    RegistroTrabajadorComponent,
    ListaTrabajadoresComponent,
    AsignacionServicioComponent,
    CalendarioTrabajadorComponent
  ],
  imports: [
    CommonModule,
    TrabajadoresRoutingModule
  ]
})
export class TrabajadoresModule { }
