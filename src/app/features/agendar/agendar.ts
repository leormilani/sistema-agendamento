import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Agendamento } from '../../core/models/agendamento.model';
import { AgendamentoService } from '../../core/services/agendamento.service';
import { ServicosService } from '../../core/services/servicos.service';

@Component({
  selector: 'app-agendar',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './agendar.html',
  styleUrl: './agendar.css',
})
export class AgendarComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly route = inject(ActivatedRoute);
  protected readonly servicosService = inject(ServicosService);
  private readonly agendamentoService = inject(AgendamentoService);

  readonly dataMinima = new Date().toISOString().split('T')[0];

  readonly servicoSelecionadoId = signal<string>('');
  readonly profissionalSelecionadoId = signal<string>('');
  readonly dataSelecionada = signal<string>(this.dataMinima);
  readonly horarioSelecionado = signal<string>('');

  readonly erroAgendamento = signal<string>('');
  readonly agendamentoConfirmado = signal<Agendamento | null>(null);

  readonly servicoAtual = computed(() =>
    this.servicosService.buscarServicoPorId(this.servicoSelecionadoId())
  );

  readonly profissionaisDisponiveis = computed(() =>
    this.servicosService.listarProfissionaisPorServico(this.servicoSelecionadoId())
  );

  readonly horariosOcupadosNoDia = computed(() =>
    this.agendamentoService.horariosOcupados(
      this.profissionalSelecionadoId(),
      this.dataSelecionada()
    )
  );

  readonly form = this.fb.nonNullable.group({
    clienteNome: ['', [Validators.required, Validators.minLength(3)]],
    clienteTelefone: ['', [Validators.required, Validators.minLength(10)]],
    clienteEmail: ['', [Validators.required, Validators.email]],
    observacoes: [''],
  });

  ngOnInit(): void {
    const paramServicoId = this.route.snapshot.paramMap.get('servicoId');
    const listaServicos = this.servicosService.servicos();

    const inicial =
      paramServicoId && this.servicosService.buscarServicoPorId(paramServicoId)
        ? paramServicoId
        : listaServicos[0]?.id ?? '';

    this.selecionarServico(inicial);
  }

  selecionarServico(servicoId: string): void {
    this.servicoSelecionadoId.set(servicoId);
    const pros = this.servicosService.listarProfissionaisPorServico(servicoId);
    this.profissionalSelecionadoId.set(pros[0]?.id ?? '');
    this.horarioSelecionado.set('');
    this.erroAgendamento.set('');
  }

  selecionarProfissional(profissionalId: string): void {
    this.profissionalSelecionadoId.set(profissionalId);
    this.horarioSelecionado.set('');
    this.erroAgendamento.set('');
  }

  alterarData(novaData: string): void {
    this.dataSelecionada.set(novaData);
    this.horarioSelecionado.set('');
    this.erroAgendamento.set('');
  }

  selecionarHorario(horario: string): void {
    if (this.horariosOcupadosNoDia().includes(horario)) return;
    this.horarioSelecionado.set(horario);
    this.erroAgendamento.set('');
  }

  confirmarAgendamento(): void {
    this.erroAgendamento.set('');

    if (!this.servicoAtual() || !this.profissionalSelecionadoId() || !this.dataSelecionada()) {
      this.erroAgendamento.set('Selecione o serviço, o profissional e a data desejada.');
      return;
    }

    if (!this.horarioSelecionado()) {
      this.erroAgendamento.set('Escolha um horário disponível na grade.');
      return;
    }

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const servico = this.servicoAtual()!;
    const profissional = this.servicosService.buscarProfissionalPorId(
      this.profissionalSelecionadoId()
    )!;
    const valores = this.form.getRawValue();

    try {
      const criado = this.agendamentoService.criarAgendamento({
        servicoId: servico.id,
        servicoNome: servico.nome,
        profissionalId: profissional.id,
        profissionalNome: profissional.nome,
        data: this.dataSelecionada(),
        horario: this.horarioSelecionado(),
        clienteNome: valores.clienteNome.trim(),
        clienteTelefone: valores.clienteTelefone.trim(),
        clienteEmail: valores.clienteEmail.trim(),
        observacoes: valores.observacoes.trim(),
        valor: servico.preco,
      });

      this.agendamentoConfirmado.set(criado);
      this.horarioSelecionado.set('');
      this.form.reset();
    } catch (err) {
      this.erroAgendamento.set(
        err instanceof Error ? err.message : 'Não foi possível concluir o agendamento.'
      );
    }
  }

  novoAgendamento(): void {
    this.agendamentoConfirmado.set(null);
    this.erroAgendamento.set('');
  }

  formatarMoeda(valor: number): string {
    return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  }
}
