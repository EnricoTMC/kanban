import { fireEvent, render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import App from './App';
import {
  boardReducer,
  criarStore,
  moverTarefa,
  STORAGE_KEY,
} from './store';

const renderApp = () => {
  const testStore = criarStore();
  return {
    store: testStore,
    ...render(
      <Provider store={testStore}>
        <App />
      </Provider>
    ),
  };
};

beforeEach(() => {
  window.localStorage.clear();
});

test('renderiza o quadro Kanban ágil com sprint inicial e métricas', () => {
  renderApp();

  expect(screen.getByRole('heading', { name: /quadro kanban ágil/i })).toBeInTheDocument();
  expect(screen.getAllByText(/sprint 12/i).length).toBeGreaterThan(0);
  expect(screen.getByText(/autenticação social/i)).toBeInTheDocument();
  expect(screen.getByText(/backlog/i)).toBeInTheDocument();
});

test('adiciona tarefa com etiquetas, abre modal, edita e conclui', () => {
  renderApp();

  fireEvent.change(screen.getByLabelText(/título da tarefa/i), {
    target: { value: 'Relatório de sprint' },
  });
  fireEvent.change(screen.getByLabelText(/responsável/i), {
    target: { value: 'Marina' },
  });
  fireEvent.change(screen.getByLabelText(/etiquetas/i), {
    target: { value: 'Infra, Documentação' },
  });
  fireEvent.click(screen.getByRole('button', { name: /adicionar tarefa/i }));

  expect(screen.getByText(/relatório de sprint/i)).toBeInTheDocument();
  expect(screen.getByText('Infra')).toBeInTheDocument();
  expect(screen.getByText('Documentação')).toBeInTheDocument();

  const botoesDetalhes = screen.getAllByRole('button', { name: /detalhes/i });
  fireEvent.click(botoesDetalhes[botoesDetalhes.length - 1]);

  expect(screen.getByRole('dialog')).toBeInTheDocument();
  expect(screen.getByRole('button', { name: /editar tarefa/i })).toBeInTheDocument();
  expect(screen.getByRole('button', { name: /marcar como concluída/i })).toBeInTheDocument();
  expect(screen.getByRole('button', { name: /excluir tarefa/i })).toBeInTheDocument();

  fireEvent.click(screen.getByRole('button', { name: /marcar como concluída/i }));
  expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
});

test('filtra tarefas por busca textual e prioridade', () => {
  renderApp();

  fireEvent.change(screen.getByLabelText(/buscar tarefas/i), {
    target: { value: 'checkout' },
  });

  expect(screen.getByText(/refatoração do checkout/i)).toBeInTheDocument();
  expect(screen.queryByText(/autenticação social/i)).not.toBeInTheDocument();

  fireEvent.click(screen.getByRole('button', { name: /limpar filtros/i }));
  expect(screen.getByText(/autenticação social/i)).toBeInTheDocument();

  fireEvent.change(screen.getByLabelText(/filtrar por prioridade/i), {
    target: { value: 'Crítica' },
  });
  expect(screen.getByText(/refatoração do checkout/i)).toBeInTheDocument();
  expect(screen.queryByText(/painel de métricas/i)).not.toBeInTheDocument();
});

test('cria nova sprint e persiste estado no localStorage', () => {
  renderApp();

  fireEvent.change(screen.getByLabelText(/nome da sprint/i), {
    target: { value: 'Sprint 13' },
  });
  fireEvent.click(screen.getByRole('button', { name: /criar sprint/i }));

  expect(screen.getByRole('heading', { name: 'Sprint 13' })).toBeInTheDocument();

  const salvo = JSON.parse(window.localStorage.getItem(STORAGE_KEY));
  expect(salvo.sprintAtivaId).toBe('Sprint 13');
  expect(salvo.sprints['Sprint 13']).toBeDefined();
});

test('reordena tarefas na mesma coluna e move entre colunas no reducer', () => {
  const estadoInicial = {
    sprintAtivaId: 'Sprint 12',
    sprints: {
      'Sprint 12': {
        backlog: [
          { id: 'a', titulo: 'Primeira', estimativa: 2, prioridade: 'Baixa', responsavel: 'Ana', etiquetas: [], coluna: 'backlog' },
          { id: 'b', titulo: 'Segunda', estimativa: 3, prioridade: 'Média', responsavel: 'Bia', etiquetas: [], coluna: 'backlog' },
        ],
        aFazer: [],
        emAndamento: [],
        concluido: [],
      },
    },
  };

  const reordenado = boardReducer(
    estadoInicial,
    moverTarefa({
      sprintId: 'Sprint 12',
      colunaOrigem: 'backlog',
      indiceOrigem: 0,
      colunaDestino: 'backlog',
      indiceDestino: 1,
      tarefaId: 'a',
    })
  );

  expect(reordenado.sprints['Sprint 12'].backlog.map((t) => t.id)).toEqual(['b', 'a']);

  const movido = boardReducer(
    reordenado,
    moverTarefa({
      sprintId: 'Sprint 12',
      colunaOrigem: 'backlog',
      indiceOrigem: 0,
      colunaDestino: 'emAndamento',
      indiceDestino: 0,
      tarefaId: 'b',
    })
  );

  expect(movido.sprints['Sprint 12'].backlog.map((t) => t.id)).toEqual(['a']);
  expect(movido.sprints['Sprint 12'].emAndamento.map((t) => t.id)).toEqual(['b']);
  expect(movido.sprints['Sprint 12'].emAndamento[0].coluna).toBe('emAndamento');
});
