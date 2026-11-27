# AgendaPro — Sistema de Agendamento de Consultas e Serviços

Aplicação web desenvolvida em **Angular** (Standalone Components) para consulta de serviços e profissionais, agendamento online com validação automática de conflito de horários e gestão de atendimentos com estado reativo e persistência local.

> **Deploy ao vivo:** https://sistema-agendamento-ivory.vercel.app  
> **Repositório:** https://github.com/leormilani/sistema-agendamento

---

## Destaques Técnicos

* **Estado Reativo com Angular Signals:** Uso de `signal`, `computed` e `effect` nos serviços de domínio (`ServicosService` e `AgendamentoService`) para atualizar contadores, filtros, disponibilidades e persistência sem recarregamentos manuais.
* **Prevenção de Conflitos de Horário:** Cálculo dinâmico dos horários ocupados por profissional e data para atendimentos com status `Confirmado`, bloqueando vagas já reservadas e liberando-as automaticamente caso um agendamento seja cancelado.
* **Formulários Reativos com Validação:** Coleta de dados do cliente/paciente via `ReactiveFormsModule`, `FormBuilder` e `Validators`, com feedback visual e geração de número de protocolo (`AGD-...`).
* **Arquitetura Modular por Feature & Core:** Separação entre modelos e serviços de domínio (`src/app/core/`) e funcionalidades da aplicação (`src/app/features/servicos`, `src/app/features/agendar` e `src/app/features/meus-agendamentos`).
* **Persistência em `localStorage`:** Sincronização automática das reservas no navegador, incluindo opção para restaurar os dados de demonstração.

---

## Funcionalidades

1. **Serviços e Profissionais (`/servicos`)**
   * Busca por nome do serviço, descrição, categoria ou profissional.
   * Filtro rápido por categoria (`Clínica Geral`, `Odontologia`, `Consultoria`, `Estética & Bem-Estar`).
   * Exibição de duração, valor de referência, profissionais habilitados e atalho direto para agendamento.
2. **Novo Agendamento (`/agendar` e `/agendar/:servicoId`)**
   * Pré-seleção do serviço quando acessado a partir do catálogo.
   * Seleção de profissional compatível, data mínima atual e grade interativa de horários livres e ocupados.
   * Formulário reativo com validação de campos obrigatórios e tela de confirmação com protocolo.
3. **Painel de Agendamentos (`/meus-agendamentos`)**
   * Indicadores em tempo real de agendamentos **Confirmados**, **Concluídos** e **Cancelados**.
   * Busca por protocolo, cliente, serviço, profissional ou data, além de filtro por status.
   * Ações para concluir atendimentos ou cancelar reservas.

---

## Stack Utilizada

* **Framework:** Angular (Standalone Components)
* **Linguagem:** TypeScript
* **Reatividade & Formulários:** Angular Signals & Reactive Forms
* **Roteamento:** Angular Router
* **Estilização:** CSS3 (Grid, Flexbox e layout responsivo)

---

## Como Executar Localmente

```bash
# 1. Clone o repositório
git clone https://sistema-agendamento-ivory.vercel.app

# 2. Entre na pasta do projeto
cd sistema-agendamento

# 3. Instale as dependências
npm install

# 4. Inicie o servidor de desenvolvimento
npm start
```

Acesse `http://localhost:4200` no navegador. Para gerar o *build* de produção:

```bash
npx ng build
```

---

## Melhorias Futuras

* Integração com API REST ou banco de dados para multiusuário e sincronização em nuvem.
* Regras de antecedência mínima e duração variável por slot na grade de horários.
* Exportação de comprovante ou agenda diária em PDF/CSV.
