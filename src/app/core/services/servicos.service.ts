import { Injectable, signal } from '@angular/core';
import { Profissional, Servico } from '../models/agendamento.model';

@Injectable({
  providedIn: 'root',
})
export class ServicosService {
  readonly profissionais = signal<Profissional[]>([
    {
      id: 'prof-1',
      nome: 'Dra. Camila Andrade',
      especialidade: 'Clínica Geral & Preventiva',
      registro: 'CRM-SP 148.920',
    },
    {
      id: 'prof-2',
      nome: 'Dr. Rafael Monteiro',
      especialidade: 'Odontologia Estética & Reabilitação',
      registro: 'CRO-SP 98.412',
    },
    {
      id: 'prof-3',
      nome: 'Eng. Henrique Tavares',
      especialidade: 'Consultoria em Arquitetura & TI',
      registro: 'CREA-SP 5069214',
    },
    {
      id: 'prof-4',
      nome: 'Dra. Beatriz Nogueira',
      especialidade: 'Dermatologia & Bem-Estar',
      registro: 'CRM-SP 172.305',
    },
  ]);

  readonly servicos = signal<Servico[]>([
    {
      id: 'srv-01',
      nome: 'Consulta Clínica Completa',
      categoria: 'Clínica Geral',
      descricao: 'Avaliação médica detalhada, revisão de histórico clínico, aferição de sinais vitais e solicitação de exames.',
      duracaoMinutos: 45,
      preco: 220,
      profissionaisIds: ['prof-1'],
    },
    {
      id: 'srv-02',
      nome: 'Check-up Odontológico & Profilaxia',
      categoria: 'Odontologia',
      descricao: 'Avaliação bucal completa, limpeza profissional com ultrassom e plano preventivo personalizado.',
      duracaoMinutos: 50,
      preco: 260,
      profissionaisIds: ['prof-2'],
    },
    {
      id: 'srv-03',
      nome: 'Clareamento Dental a Laser',
      categoria: 'Odontologia',
      descricao: 'Sessão clínica de clareamento com acompanhamento especializado e controle de sensibilidade.',
      duracaoMinutos: 60,
      preco: 480,
      profissionaisIds: ['prof-2'],
    },
    {
      id: 'srv-04',
      nome: 'Consultoria Técnica de Projetos',
      categoria: 'Consultoria',
      descricao: 'Sessão individual para diagnóstico de sistemas, levantamento de requisitos e planejamento de entregas.',
      duracaoMinutos: 60,
      preco: 190,
      profissionaisIds: ['prof-3'],
    },
    {
      id: 'srv-05',
      nome: 'Avaliação Dermatológica & Skincare',
      categoria: 'Estética & Bem-Estar',
      descricao: 'Análise clínica de pele com prescrição de rotina personalizada e protocolos preventivos.',
      duracaoMinutos: 40,
      preco: 280,
      profissionaisIds: ['prof-4', 'prof-1'],
    },
    {
      id: 'srv-06',
      nome: 'Retorno / Acompanhamento de Exames',
      categoria: 'Clínica Geral',
      descricao: 'Análise de resultados laboratoriais e ajuste de conduta clínica ou terapêutica.',
      duracaoMinutos: 30,
      preco: 150,
      profissionaisIds: ['prof-1', 'prof-4'],
    },
  ]);

  readonly horariosBase: string[] = [
    '08:30',
    '09:30',
    '10:30',
    '11:30',
    '14:00',
    '15:00',
    '16:00',
    '17:00',
  ];

  buscarServicoPorId(id: string): Servico | undefined {
    return this.servicos().find((s) => s.id === id);
  }

  buscarProfissionalPorId(id: string): Profissional | undefined {
    return this.profissionais().find((p) => p.id === id);
  }

  listarProfissionaisPorServico(servicoId: string): Profissional[] {
    const servico = this.buscarServicoPorId(servicoId);
    if (!servico) return [];
    return this.profissionais().filter((p) => servico.profissionaisIds.includes(p.id));
  }
}
