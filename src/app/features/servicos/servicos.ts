import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CategoriaServico, Servico } from '../../core/models/agendamento.model';
import { ServicosService } from '../../core/services/servicos.service';

@Component({
  selector: 'app-servicos',
  imports: [RouterLink],
  templateUrl: './servicos.html',
  styleUrl: './servicos.css',
})
export class ServicosComponent {
  private readonly servicosService = inject(ServicosService);

  readonly busca = signal('');
  readonly categoriaSelecionada = signal<'Todas' | CategoriaServico>('Todas');

  readonly categorias: ('Todas' | CategoriaServico)[] = [
    'Todas',
    'Clínica Geral',
    'Odontologia',
    'Consultoria',
    'Estética & Bem-Estar',
  ];

  readonly servicosFiltrados = computed(() => {
    const termo = this.busca().trim().toLowerCase();
    const categoria = this.categoriaSelecionada();

    return this.servicosService.servicos().filter((srv) => {
      const bateCategoria = categoria === 'Todas' || srv.categoria === categoria;
      if (!bateCategoria) return false;

      if (!termo) return true;

      const nomesProfissionais = this.nomesProfissionais(srv).toLowerCase();
      return (
        srv.nome.toLowerCase().includes(termo) ||
        srv.descricao.toLowerCase().includes(termo) ||
        srv.categoria.toLowerCase().includes(termo) ||
        nomesProfissionais.includes(termo)
      );
    });
  });

  nomesProfissionais(servico: Servico): string {
    return this.servicosService
      .listarProfissionaisPorServico(servico.id)
      .map((p) => p.nome)
      .join(', ');
  }

  formatarMoeda(valor: number): string {
    return valor.toLocaleString('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    });
  }
}
