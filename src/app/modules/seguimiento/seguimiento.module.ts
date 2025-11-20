import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { SeguimientoRoutingModule } from './seguimiento-routing.module';
import { ListaActividadesComponent } from './lista-actividades/lista-actividades.component';
import { DetalleActividadComponent } from './detalle-actividad/detalle-actividad.component';
import { ActualizarEstadoComponent } from './actualizar-estado/actualizar-estado.component';


@NgModule({
  declarations: [
    ListaActividadesComponent,
    DetalleActividadComponent,
    ActualizarEstadoComponent
  ],
  imports: [
    CommonModule,
    SeguimientoRoutingModule
  ]
})
export class SeguimientoModule { }
