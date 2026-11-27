export type CategoriaServico = 'Clínica Geral' | 'Odontologia' | 'Consultoria' | 'Estética & Bem-Estar';

export type StatusAgendamento = 'Confirmado' | 'Concluído' | 'Cancelado';

export interface Servico {
  id: string;
  nome: string;
  categoria: CategoriaServico;
  descricao: string;
  duracaoMinutos: number;
  preco: number;
  profissionaisIds: string[];
}

export interface Profissional {
  id: string;
  nome: string;
  especialidade: string;
  registro: string;
}

export interface Agendamento {
  id: string;
  protocolo: string;
  servicoId: string;
  servicoNome: string;
  profissionalId: string;
  profissionalNome: string;
  data: string; // Formato YYYY-MM-DD
  horario: string; // Formato HH:mm
  clienteNome: string;
  clienteTelefone: string;
  clienteEmail: string;
  observacoes: string;
  valor: number;
  status: StatusAgendamento;
  criadoEm: string;
}
