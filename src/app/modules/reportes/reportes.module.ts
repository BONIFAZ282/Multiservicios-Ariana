import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ReportesRoutingModule } from './reportes-routing.module';
import { ReporteServiciosComponent } from './reporte-servicios/reporte-servicios.component';
import { ReporteTrabajadoresComponent } from './reporte-trabajadores/reporte-trabajadores.component';
import { DashboardComponent } from './dashboard/dashboard.component';


@NgModule({
  declarations: [
    ReporteServiciosComponent,
    ReporteTrabajadoresComponent,
    DashboardComponent
  ],
  imports: [
    CommonModule,
    ReportesRoutingModule
  ]
})
export class ReportesModule { }
