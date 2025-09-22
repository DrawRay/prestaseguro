import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { SolicitudComponent } from './components/solicitud/solicitud.component';
import { ListadoComponent } from './components/listado/listado.component';
import { NosotrosComponent } from './components/nosotros/nosotros.component';
import { IngresoComponent } from './components/ingreso/ingreso.component';
import { ReporteComponent } from './components/reporte/reporte.component';
import { ClientesComponent } from './components/clientes/clientes.component';
import { RegistroClienteComponent } from './components/registro-cliente/registro-cliente.component';
import { ClienteDetalleComponent } from './components/cliente-detalle/cliente-detalle.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'nosotros', component: NosotrosComponent },
  { path: 'ingreso', component: IngresoComponent },
  { path: 'solicitud', component: SolicitudComponent },
  { path: 'solicitudes', component: ListadoComponent },
  { path: 'reporte', component: ReporteComponent },
  { path: 'clientes', component: ClientesComponent },
  { path: 'registro-cliente', component: RegistroClienteComponent },
  { path: 'cliente-detalle', component: ClienteDetalleComponent },
  { path: '**', redirectTo: '' }
];