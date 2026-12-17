# Quadro Kanban Ágil (React + Redux Toolkit)

[![CI - Testes e Build](https://github.com/EnricoTMC/kanban/actions/workflows/ci.yml/badge.svg)](https://github.com/EnricoTMC/kanban/actions/workflows/ci.yml)

Aplicação web de gerenciamento de projetos no modelo **Kanban Ágil**, com suporte a **múltiplas sprints**, movimentação de cartões por **arrastar e soltar (drag-and-drop)**, **filtros em tempo real**, **persistência automática em `localStorage`** e estado global gerenciado com **Redux Toolkit**.

![Preview do Quadro Kanban Ágil](docs/preview-kanban.png)

---

## Funcionalidades

- **Gestão de Sprints:** criação de novas sprints e alternância rápida entre sprints ativas.
- **Métricas Dinâmicas da Sprint:** cálculo automático de total de story points, tarefas concluídas, em andamento e urgentes (`Crítica`).
- **Fluxo em 4 Colunas:** `Backlog`, `A fazer`, `Em andamento` e `Concluído`, com contadores por etapa.
- **Drag and Drop:** movimentação e reordenação de cartões entre colunas usando `@hello-pangea/dnd`.
- **Busca e Filtros:** filtragem instantânea por título, responsável ou etiqueta, além de filtro por prioridade.
- **CRUD Completo de Tarefas:**
  - Criação com título, responsável, etiquetas personalizadas (separadas por vírgula), estimativa e prioridade (`Baixa`, `Média`, `Alta`, `Crítica`);
  - Modal acessível (`ESC` para fechar, `aria-modal`) com visualização de detalhes, edição completa, conclusão rápida e exclusão.
- **Persistência Automática:** estado salvo automaticamente no `localStorage` do navegador.
- **Testes e CI Automatizados:** suíte de testes unitários/integração (React Testing Library + Jest) validada via **GitHub Actions** a cada push.

---

## Tecnologias Utilizadas

- **React 19**
- **Redux Toolkit** (`@reduxjs/toolkit`) + **React Redux**
- **`@hello-pangea/dnd`** (Drag and Drop)
- **Jest + React Testing Library**
- **GitHub Actions** (CI: testes + build de produção)

---

## Estrutura do Projeto

```text
kanban/
├── .github/workflows/
│   └── ci.yml              # Pipeline de CI (testes e build)
├── docs/
│   └── preview-kanban.png  # Screenshot da interface
├── public/
└── src/
    ├── components/
    │   ├── Modal.js        # Modal acessível com suporte à tecla ESC
    │   ├── TaskCard.js     # Cartão arrastável da tarefa
    │   ├── TaskForm.js     # Formulário de criação com etiquetas
    │   └── index.js
    ├── App.js              # Layout principal, filtros e integração com Redux
    ├── App.css             # Estilização responsiva
    ├── App.test.js         # Testes unitários e de integração
    ├── selectors.js        # Cálculo de métricas da sprint
    └── store.js            # Store Redux Toolkit + persistência em localStorage
```

---

## Como Executar Localmente

```bash
# 1. Clone o repositório
git clone https://github.com/EnricoTMC/kanban.git
cd kanban

# 2. Instale as dependências
npm install --legacy-peer-deps

# 3. Inicie o servidor de desenvolvimento
npm start

# 4. Execute os testes automatizados
npm test -- --watchAll=false
```

A aplicação ficará disponível em `http://localhost:3000`.

---

## Autor

**Enrico Táfnes Maia Cirino** — [LinkedIn](https://www.linkedin.com/in/enrico-tafnes) · [GitHub](https://github.com/EnricoTMC)
