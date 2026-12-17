# Quadro Kanban Ágil (React + Redux Toolkit)

Aplicação web de gerenciamento de tarefas no modelo **Kanban Ágil**, com suporte a **múltiplas sprints**, movimentação de cartões por **arrastar e soltar (drag-and-drop)** e gerenciamento centralizado de estado com **Redux Toolkit**.

---

## Funcionalidades

- **Gestão de Sprints:** criação de novas sprints e alternância rápida entre sprints ativas.
- **Fluxo em 4 Colunas:** `Backlog`, `A Fazer`, `Em Andamento` e `Concluído`, com contador dinâmico de tarefas em cada etapa.
- **Drag and Drop:** movimentação fluida de cartões entre colunas usando `@hello-pangea/dnd`.
- **CRUD Completo de Tarefas:**
  - Criação de tarefas com título, responsável, estimativa (story points), prioridade (`Baixa`, `Média`, `Alta`, `Crítica`) e etiquetas;
  - Modal de detalhes com visualização completa, modo de edição, conclusão rápida e exclusão.
- **Estado Global Previsível:** toda a lógica de sprints e cartões centralizada em slices do **Redux Toolkit**.

---

## Tecnologias Utilizadas

- **React 19**
- **Redux Toolkit** (`@reduxjs/toolkit`) + **React Redux**
- **`@hello-pangea/dnd`** (Drag and Drop)
- **JavaScript (ES6+)** e **CSS3**

---

## Estrutura do Projeto

```text
kanban/
├── public/
└── src/
    ├── components/     # Button, Card, Input, Modal, TaskCard, TaskForm
    ├── App.js          # Layout principal, quadro Kanban e modal de edição
    ├── store.js        # Store Redux Toolkit e reducers de sprints/tarefas
    └── selectors.js    # Seletores de estado do quadro
```

---

## Como Executar Localmente

```bash
# 1. Clone o repositório
git clone https://github.com/EnricoTMC/kanban.git
cd kanban

# 2. Instale as dependências
npm install

# 3. Inicie o servidor de desenvolvimento
npm start
```

A aplicação ficará disponível em `http://localhost:3000`.

---

## Autor

**Enrico Táfnes Maia Cirino** — [LinkedIn](https://www.linkedin.com/in/enrico-tafnes)
