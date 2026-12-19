# Restaurant Order Management System

**Sistema Full Stack de Gerenciamento de Pedidos para Restaurantes**

Projeto em desenvolvimento com o objetivo de aprimorar e praticar conhecimentos em desenvolvimento Full Stack.

A proposta é construir um sistema de gerenciamento de restaurantes que permita registrar pedidos diretamente nas mesas, encaminhá-los para a cozinha em tempo real e acompanhar seu processamento por meio de um painel de controle. Tudo de forma manual, desde o planejamento e estruturação da arquitetura até a implementação de cada funcionalidade.

O desenvolvimento é realizado sem o uso de inteligência artificial para geração de código, priorizando a prática individual, a resolução de problemas, a pesquisa na documentação oficial e a aplicação dos conceitos estudados.

O objetivo é construir conhecimento sólido e desenvolver autonomia técnica durante todo o processo. 

> 🚧 **Status:** Em desenvolvimento.

## 🎯 Objetivo do Projeto

Este projeto tem como principal finalidade o aprendizado prático de tecnologias e conceitos utilizados no desenvolvimento de aplicações Full Stack, incluindo:

- Desenvolvimento de APIs REST.
- Arquitetura e organização de projetos.
- Modelagem e gerenciamento de bancos de dados relacionais.
- Autenticação e autorização de usuários.
- Comunicação em tempo real.
- Integração entre frontend e backend.
- Validação e tratamento de dados.
- Testes e boas práticas de desenvolvimento.
- Containerização e infraestrutura com Docker.

## 💻 Funcionalidades

A aplicação será dividida em módulos, contemplando diferentes operações de um restaurante.

### 1. Atendimento e pedidos
- Visualização e gerenciamento de mesas.
- Registro de pedidos por mesa.
- Adição e remoção de produtos.
- Consulta aos pedidos realizados.
- Acompanhamento do status dos pedidos.

### 2. Painel da cozinha
- Recebimento de novos pedidos em tempo real.
- Visualização dos itens solicitados.
- Organização dos pedidos por status.
- Atualização do andamento do preparo.
- Identificação de pedidos prontos.

### 3. Painel do caixa
- Visualização dos pedidos realizados.
- Acompanhamento dos pedidos em andamento.
- Controle e finalização de contas.
- Consulta ao histórico de pedidos.

### 4. Gerenciamento
- Cadastro e edição de produtos.
- Gerenciamento de categorias.
- Controle de usuários e permissões.
- Gerenciamento de mesas.

## 🛠️ Tecnologias

| Tecnologia | Finalidade |
|---|---|
| React.js | Desenvolvimento do frontend |
| TypeScript | Tipagem estática |
| Bootstrap | Estilização e componentes visuais |
| Node.js | Ambiente de execução do backend |
| NestJS | Construção da API e regras de negócio |
| PostgreSQL | Banco de dados relacional |
| Prisma ORM | Comunicação e gerenciamento do banco |
| Socket.IO | Comunicação em tempo real |
| Zod | Validação de dados |
| Docker | Containerização da aplicação |

**Gerenciamento do projeto:** npm Workspaces (Monorepo).

## 🏗️ Arquitetura

O projeto será organizado em formato Monorepo, mantendo frontend, backend e recursos compartilhados dentro de um único repositório.

```text
restaurant-order-management-system/
│
├── apps/
│   ├── web/              # Frontend React
│   └── api/              # Backend NestJS
│
├── packages/
│   └── shared/           # Tipos e recursos compartilhados
│
├── docker/               # Configurações Docker
├── docker-compose.yml
├── package.json
└── README.md
```

## 🔄 Fluxo de funcionamento

1. O atendente seleciona uma mesa e registra um pedido.
2. O frontend envia os dados para a API.
3. O backend valida as informações e registra o pedido no PostgreSQL.
4. O Socket.IO comunica o novo pedido ao painel da cozinha.
5. A equipe da cozinha atualiza o status do preparo.
6. O painel do caixa acompanha as atualizações em tempo real.
7. Após o atendimento, o pedido pode ser finalizado.

## 📚 Aprendizado

Mais do que construir um sistema funcional, este projeto busca proporcionar experiência prática com tecnologias modernas e conceitos fundamentais da engenharia de software.

O desenvolvimento será realizado de forma incremental, implementando e integrando as funcionalidades gradualmente.

---

**Projeto pessoal de estudo e prática Full Stack.**