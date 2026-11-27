import { Routes } from '@angular/router';
import { ServicosComponent } from './features/servicos/servicos';
import { AgendarComponent } from './features/agendar/agendar';
import { MeusAgendamentosComponent } from './features/meus-agendamentos/meus-agendamentos';

export const routes: Routes = [
  { path: '', redirectTo: 'servicos', pathMatch: 'full' },
  { path: 'servicos', component: ServicosComponent },
  { path: 'agendar', component: AgendarComponent },
  { path: 'agendar/:servicoId', component: AgendarComponent },
  { path: 'meus-agendamentos', component: MeusAgendamentosComponent },
  { path: '**', redirectTo: 'servicos' },
];
