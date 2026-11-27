import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { StatusAgendamento } from '../../core/models/agendamento.model';
import { AgendamentoService } from '../../core/services/agendamento.service';

@Component({
  selector: 'app-meus-agendamentos',
  imports: [RouterLink],
  templateUrl: './meus-agendamentos.html',
  styleUrl: './meus-agendamentos.css',
})
export class MeusAgendamentosComponent {
  protected readonly agendamentoService = inject(AgendamentoService);

  readonly filtroStatus = signal<'Todos' | StatusAgendamento>('Todos');
  readonly termoBusca = signal('');

  readonly statusOpcoes: ('Todos' | StatusAgendamento)[] = [
    'Todos',
    'Confirmado',
    'Concluído',
    'Cancelado',
  ];

  readonly agendamentosFiltrados = computed(() => {
    const status = this.filtroStatus();
    const busca = this.termoBusca().trim().toLowerCase();

    return this.agendamentoService.agendamentos().filter((item) => {
      const bateStatus = status === 'Todos' || item.status === status;
      if (!bateStatus) return false;

      if (!busca) return true;

      return (
        item.protocolo.toLowerCase().includes(busca) ||
        item.clienteNome.toLowerCase().includes(busca) ||
        item.servicoNome.toLowerCase().includes(busca) ||
        item.profissionalNome.toLowerCase().includes(busca) ||
        item.data.includes(busca)
      );
    });
  });

  concluir(id: string): void {
    this.agendamentoService.atualizarStatus(id, 'Concluído');
  }

  cancelar(id: string): void {
    this.agendamentoService.atualizarStatus(id, 'Cancelado');
  }

  restaurarExemplos(): void {
    this.agendamentoService.restaurarDadosExemplo();
  }

  formatarMoeda(valor: number): string {
    return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  }
}
