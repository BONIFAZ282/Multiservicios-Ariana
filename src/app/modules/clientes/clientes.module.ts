import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ClientesRoutingModule } from './clientes-routing.module';
import { RegistroClienteComponent } from './registro-cliente/registro-cliente.component';
import { ListaClientesComponent } from './lista-clientes/lista-clientes.component';
import { HistorialServiciosComponent } from './historial-servicios/historial-servicios.component';


@NgModule({
  declarations: [
    RegistroClienteComponent,
    ListaClientesComponent,
    HistorialServiciosComponent
  ],
  imports: [
    CommonModule,
    ClientesRoutingModule
  ]
})
export class ClientesModule { }
