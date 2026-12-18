# Quadro Kanban (React + Redux Toolkit)

[![CI - Testes e Build](https://github.com/EnricoTMC/kanban/actions/workflows/ci.yml/badge.svg)](https://github.com/EnricoTMC/kanban/actions/workflows/ci.yml)

Aplicação de quadro Kanban feita em React com Redux Toolkit para organizar tarefas por sprint, arrastar cartões entre colunas e salvar tudo direto no navegador.

![Preview do Quadro Kanban Ágil](docs/preview-kanban.png)

## O que dá para fazer

- Criar novas sprints e alternar entre elas pelo menu lateral
- Mover e reordenar tarefas entre `Backlog`, `A fazer`, `Em andamento` e `Concluído` com drag-and-drop (`@hello-pangea/dnd`)
- Acompanhar métricas da sprint (total de pontos, concluídas, em andamento e críticas)
- Buscar tarefas por título, responsável ou etiqueta e filtrar por prioridade
- Criar, ver detalhes, editar (incluindo etiquetas), concluir rápido ou excluir tarefas num modal que fecha com `ESC`
- Manter os dados salvos automaticamente no `localStorage` ao recarregar a página

## Tecnologias

React 19, Redux Toolkit, React Redux, `@hello-pangea/dnd`, Jest e React Testing Library. O build e os testes rodam no GitHub Actions a cada push.

## Estrutura principal

```text
src/
├── components/
│   ├── Modal.js      # Modal acessível com suporte à tecla ESC
│   ├── TaskCard.js   # Cartão arrastável
│   └── TaskForm.js   # Formulário de criação com etiquetas
├── App.js            # Quadro, filtros e ações principais
├── selectors.js      # Cálculo das métricas da sprint
├── store.js          # Redux Toolkit + persistência no localStorage
└── App.test.js       # Testes de interface e reducer
```

## Como rodar

```bash
git clone https://github.com/EnricoTMC/kanban.git
cd kanban

npm install --legacy-peer-deps
npm start
```

Para rodar os testes:

```bash
npm test -- --watchAll=false
```
