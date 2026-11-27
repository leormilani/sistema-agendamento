import { Injectable, computed, effect, signal } from '@angular/core';
import { Agendamento, StatusAgendamento } from '../models/agendamento.model';

const STORAGE_KEY = 'agendapro_registros_v1';

@Injectable({
  providedIn: 'root',
})
export class AgendamentoService {
  readonly agendamentos = signal<Agendamento[]>(this.carregarInicial());

  readonly totalConfirmados = computed(
    () => this.agendamentos().filter((a) => a.status === 'Confirmado').length
  );

  readonly totalConcluidos = computed(
    () => this.agendamentos().filter((a) => a.status === 'Concluído').length
  );

  readonly totalCancelados = computed(
    () => this.agendamentos().filter((a) => a.status === 'Cancelado').length
  );

  constructor() {
    effect(() => {
      if (typeof window !== 'undefined' && window.localStorage) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(this.agendamentos()));
      }
    });
  }

  private carregarInicial(): Agendamento[] {
    if (typeof window !== 'undefined' && window.localStorage) {
      const salvo = localStorage.getItem(STORAGE_KEY);
      if (salvo) {
        try {
          return JSON.parse(salvo) as Agendamento[];
        } catch {
          // Ignora JSON inválido e carrega exemplos padrão
        }
      }
    }

    const hoje = new Date().toISOString().split('T')[0];
    return [
      {
        id: 'ag-demo-1',
        protocolo: 'AGD-482910',
        servicoId: 'srv-01',
        servicoNome: 'Consulta Clínica Completa',
        profissionalId: 'prof-1',
        profissionalNome: 'Dra. Camila Andrade',
        data: hoje,
        horario: '09:30',
        clienteNome: 'Mariana Souza',
        clienteTelefone: '(14) 99812-3456',
        clienteEmail: 'mariana.souza@exemplo.com',
        observacoes: 'Primeira consulta de rotina.',
        valor: 220,
        status: 'Confirmado',
        criadoEm: new Date().toISOString(),
      },
      {
        id: 'ag-demo-2',
        protocolo: 'AGD-739104',
        servicoId: 'srv-04',
        servicoNome: 'Consultoria Técnica de Projetos',
        profissionalId: 'prof-3',
        profissionalNome: 'Eng. Henrique Tavares',
        data: hoje,
        horario: '14:00',
        clienteNome: 'Carlos Eduardo Lima',
        clienteTelefone: '(14) 99744-8821',
        clienteEmail: 'carlos.lima@empresa.com.br',
        observacoes: 'Alinhamento de escopo de sistema web.',
        valor: 190,
        status: 'Confirmado',
        criadoEm: new Date().toISOString(),
      },
    ];
  }

  /**
   * Retorna os horários já ocupados (Confirmados) para um profissional numa data específica
   */
  horariosOcupados(profissionalId: string, data: string): string[] {
    if (!profissionalId || !data) return [];
    return this.agendamentos()
      .filter(
        (a) =>
          a.profissionalId === profissionalId &&
          a.data === data &&
          a.status === 'Confirmado'
      )
      .map((a) => a.horario);
  }

  criarAgendamento(
    dados: Omit<Agendamento, 'id' | 'protocolo' | 'status' | 'criadoEm'>
  ): Agendamento {
    const ocupado = this.horariosOcupados(dados.profissionalId, dados.data).includes(
      dados.horario
    );

    if (ocupado) {
      throw new Error('Este horário já está reservado para o profissional selecionado.');
    }

    const novo: Agendamento = {
      ...dados,
      id: `ag-${Date.now()}`,
      protocolo: `AGD-${Math.floor(100000 + Math.random() * 900000)}`,
      status: 'Confirmado',
      criadoEm: new Date().toISOString(),
    };

    this.agendamentos.update((lista) => [novo, ...lista]);
    return novo;
  }

  atualizarStatus(id: string, novoStatus: StatusAgendamento): void {
    this.agendamentos.update((lista) =>
      lista.map((item) => (item.id === id ? { ...item, status: novoStatus } : item))
    );
  }

  restaurarDadosExemplo(): void {
    if (typeof window !== 'undefined' && window.localStorage) {
      localStorage.removeItem(STORAGE_KEY);
    }
    this.agendamentos.set(this.carregarInicial());
  }
}
