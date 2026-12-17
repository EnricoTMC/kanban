import { useMemo, useState } from 'react';
import { DragDropContext, Droppable } from '@hello-pangea/dnd';
import { useDispatch, useSelector } from 'react-redux';
import {
  adicionarSprint,
  adicionarTarefa,
  editarTarefa,
  excluirTarefa,
  moverTarefa,
  setSprintAtiva,
} from './store';
import { obterMetricasSprint } from './selectors';
import { Modal, TaskCard, TaskForm } from './components';
import './App.css';

const colunasIniciais = [
  { id: 'backlog', titulo: 'Backlog', destaque: 'azul' },
  { id: 'aFazer', titulo: 'A fazer', destaque: 'amarelo' },
  { id: 'emAndamento', titulo: 'Em andamento', destaque: 'roxo' },
  { id: 'concluido', titulo: 'Concluído', destaque: 'verde' },
];

const parseEtiquetas = (texto) => {
  const itens = String(texto || '')
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);
  return itens.length > 0 ? itens : ['Geral'];
};

function App() {
  const dispatch = useDispatch();
  const { sprintAtivaId, sprints } = useSelector((estado) => estado.board);
  const sprint = useMemo(
    () => sprints[sprintAtivaId] || { backlog: [], aFazer: [], emAndamento: [], concluido: [] },
    [sprints, sprintAtivaId]
  );
  const nomesSprint = Object.keys(sprints);

  const [formulario, setFormulario] = useState({
    titulo: '',
    responsavel: '',
    etiquetas: '',
    estimativa: 3,
    prioridade: 'Média',
  });
  const [novoNomeSprint, setNovoNomeSprint] = useState('');
  const [tarefaSelecionada, setTarefaSelecionada] = useState(null);
  const [modoEdicao, setModoEdicao] = useState(false);
  const [busca, setBusca] = useState('');
  const [filtroPrioridade, setFiltroPrioridade] = useState('Todas');

  const metricas = useMemo(() => obterMetricasSprint(sprint), [sprint]);

  const temFiltroAtivo = busca.trim() !== '' || filtroPrioridade !== 'Todas';

  const sprintFiltrada = useMemo(() => {
    const termo = busca.trim().toLowerCase();
    const filtrarLista = (lista = []) =>
      lista.filter((tarefa) => {
        const batePrioridade =
          filtroPrioridade === 'Todas' || tarefa.prioridade === filtroPrioridade;
        if (!batePrioridade) return false;
        if (!termo) return true;

        const textoEtiquetas = (tarefa.etiquetas || []).join(' ').toLowerCase();
        return (
          tarefa.titulo.toLowerCase().includes(termo) ||
          tarefa.responsavel.toLowerCase().includes(termo) ||
          textoEtiquetas.includes(termo)
        );
      });

    return {
      backlog: filtrarLista(sprint.backlog),
      aFazer: filtrarLista(sprint.aFazer),
      emAndamento: filtrarLista(sprint.emAndamento),
      concluido: filtrarLista(sprint.concluido),
    };
  }, [sprint, busca, filtroPrioridade]);

  const handleInputChange = (evento) => {
    const { name, value } = evento.target;
    setFormulario((atual) => ({
      ...atual,
      [name]: name === 'estimativa' ? (value === '' ? 0 : parseInt(value, 10)) : value,
    }));
  };

  const handleAdicionarTarefa = (evento) => {
    evento.preventDefault();

    if (!formulario.titulo.trim() || !formulario.responsavel.trim()) {
      return;
    }

    dispatch(
      adicionarTarefa({
        sprintId: sprintAtivaId,
        tarefa: {
          id: `${sprintAtivaId}-${Date.now()}`,
          titulo: formulario.titulo.trim(),
          responsavel: formulario.responsavel.trim(),
          estimativa: Number(formulario.estimativa) || 1,
          prioridade: formulario.prioridade,
          etiquetas: parseEtiquetas(formulario.etiquetas),
        },
      })
    );

    setFormulario({
      titulo: '',
      responsavel: '',
      etiquetas: '',
      estimativa: 3,
      prioridade: 'Média',
    });
  };

  const handleCriarSprint = (evento) => {
    evento.preventDefault();
    if (!novoNomeSprint.trim()) return;
    dispatch(adicionarSprint(novoNomeSprint.trim()));
    setNovoNomeSprint('');
  };

  const handleDragFinal = (resultado) => {
    const { destination, source, draggableId } = resultado;

    if (!destination) return;
    if (destination.droppableId === source.droppableId && destination.index === source.index) return;

    dispatch(
      moverTarefa({
        sprintId: sprintAtivaId,
        colunaOrigem: source.droppableId,
        indiceOrigem: source.index,
        colunaDestino: destination.droppableId,
        indiceDestino: destination.index,
        tarefaId: draggableId,
      })
    );
  };

  const abrirDetalhes = (tarefa) => {
    setTarefaSelecionada({
      ...tarefa,
      etiquetasTexto: (tarefa.etiquetas || []).join(', '),
    });
    setModoEdicao(false);
  };

  const fecharModal = () => {
    setTarefaSelecionada(null);
    setModoEdicao(false);
  };

  const salvarEdicao = () => {
    if (!tarefaSelecionada || !tarefaSelecionada.titulo.trim()) return;

    const novasEtiquetas = parseEtiquetas(tarefaSelecionada.etiquetasTexto);

    dispatch(
      editarTarefa({
        sprintId: sprintAtivaId,
        tarefaId: tarefaSelecionada.id,
        dados: {
          titulo: tarefaSelecionada.titulo.trim(),
          responsavel: tarefaSelecionada.responsavel.trim(),
          estimativa: Number(tarefaSelecionada.estimativa) || 1,
          prioridade: tarefaSelecionada.prioridade,
          etiquetas: novasEtiquetas,
        },
      })
    );

    setTarefaSelecionada((atual) => ({
      ...atual,
      titulo: atual.titulo.trim(),
      responsavel: atual.responsavel.trim(),
      etiquetas: novasEtiquetas,
      etiquetasTexto: novasEtiquetas.join(', '),
    }));
    setModoEdicao(false);
  };

  const excluirTarefaAtual = () => {
    if (!tarefaSelecionada) return;

    dispatch(excluirTarefa({ sprintId: sprintAtivaId, tarefaId: tarefaSelecionada.id }));
    fecharModal();
  };

  const marcarComoConcluida = () => {
    if (!tarefaSelecionada) return;

    const colunaOrigem = Object.keys(sprint).find((coluna) =>
      (sprint[coluna] || []).some((tarefa) => String(tarefa.id) === String(tarefaSelecionada.id))
    );

    if (!colunaOrigem) return;

    dispatch(
      moverTarefa({
        sprintId: sprintAtivaId,
        colunaOrigem,
        indiceOrigem: 0,
        colunaDestino: 'concluido',
        indiceDestino: sprint.concluido.length,
        tarefaId: tarefaSelecionada.id,
      })
    );

    fecharModal();
  };

  return (
    <div className="estrutura-principal">
      <aside className="barra-lateral">
        <div className="cabecalho-marca">
          <span className="selo-marca">AgileOps</span>
          <h1>Painel de sprint</h1>
        </div>

        <div className="cartao-resumo">
          <p className="rotulo">Sprint atual</p>
          <select
            aria-label="Sprint atual"
            className="seletor-sprint"
            value={sprintAtivaId}
            onChange={(evento) => dispatch(setSprintAtiva(evento.target.value))}
          >
            {nomesSprint.map((nomeSprint) => (
              <option key={nomeSprint} value={nomeSprint}>
                {nomeSprint}
              </option>
            ))}
          </select>
          <h2>{sprintAtivaId}</h2>
          <span className="intervalo-data">Salvamento automático ativo</span>
        </div>

        <div className="grid-metricas">
          <div className="cartao-metrica">
            <span>Total de pontos</span>
            <strong>{metricas.totalPontos}</strong>
          </div>
          <div className="cartao-metrica">
            <span>Concluídas</span>
            <strong>{metricas.concluidas}</strong>
          </div>
          <div className="cartao-metrica">
            <span>Em andamento</span>
            <strong>{metricas.emAndamento}</strong>
          </div>
          <div className="cartao-metrica destaque">
            <span>Urgentes</span>
            <strong>{metricas.urgentes}</strong>
          </div>
        </div>

        <TaskForm
          formulario={formulario}
          onChange={handleInputChange}
          onSubmit={handleAdicionarTarefa}
        />

        <form className="formulario-sprint" onSubmit={handleCriarSprint}>
          <h3>Nova sprint</h3>
          <label>
            Nome da sprint
            <input
              type="text"
              value={novoNomeSprint}
              onChange={(evento) => setNovoNomeSprint(evento.target.value)}
              placeholder="Ex.: Sprint 13"
            />
          </label>
          <button type="submit">Criar sprint</button>
        </form>
      </aside>

      <main className="painel-quadro">
        <header className="cabecalho-quadro">
          <div>
            <p className="rotulo">Gerenciamento de projetos</p>
            <h2>Quadro Kanban Ágil</h2>
          </div>

          <div className="barra-filtros">
            <input
              type="search"
              aria-label="Buscar tarefas"
              className="campo-busca"
              placeholder="Buscar por título, responsável ou etiqueta..."
              value={busca}
              onChange={(evento) => setBusca(evento.target.value)}
            />
            <select
              aria-label="Filtrar por prioridade"
              className="seletor-prioridade"
              value={filtroPrioridade}
              onChange={(evento) => setFiltroPrioridade(evento.target.value)}
            >
              <option value="Todas">Todas as prioridades</option>
              <option value="Baixa">Baixa</option>
              <option value="Média">Média</option>
              <option value="Alta">Alta</option>
              <option value="Crítica">Crítica</option>
            </select>
            {temFiltroAtivo && (
              <button
                type="button"
                className="botao-limpar-filtros"
                onClick={() => {
                  setBusca('');
                  setFiltroPrioridade('Todas');
                }}
              >
                Limpar filtros
              </button>
            )}
          </div>
        </header>

        <DragDropContext onDragEnd={handleDragFinal}>
          <section className="colunas-quadro">
            {colunasIniciais.map((coluna) => {
              const tarefasColuna = sprintFiltrada[coluna.id] || [];
              return (
                <Droppable key={coluna.id} droppableId={coluna.id}>
                  {(fornecido) => (
                    <div className="coluna" ref={fornecido.innerRef} {...fornecido.droppableProps}>
                      <div className={`cabecalho-coluna ${coluna.destaque}`}>
                        <h3>{coluna.titulo}</h3>
                        <span>{tarefasColuna.length}</span>
                      </div>

                      <div className="lista-cartoes">
                        {tarefasColuna.length === 0 ? (
                          <div className="estado-vazio">
                            {temFiltroAtivo ? 'Nenhum item para este filtro.' : 'Sem itens nesta etapa.'}
                          </div>
                        ) : (
                          tarefasColuna.map((tarefa, indice) => (
                            <TaskCard
                              key={tarefa.id}
                              tarefa={tarefa}
                              indice={indice}
                              onAbrirDetalhes={abrirDetalhes}
                              onExcluir={(tarefaId) =>
                                dispatch(excluirTarefa({ sprintId: sprintAtivaId, tarefaId }))
                              }
                            />
                          ))
                        )}
                        {fornecido.placeholder}
                      </div>
                    </div>
                  )}
                </Droppable>
              );
            })}
          </section>
        </DragDropContext>
      </main>

      <Modal
        aberto={Boolean(tarefaSelecionada)}
        titulo={modoEdicao ? 'Editar tarefa' : 'Detalhes da tarefa'}
        onFechar={fecharModal}
      >
        {tarefaSelecionada &&
          (modoEdicao ? (
            <>
              <label>
                Título
                <input
                  type="text"
                  value={tarefaSelecionada.titulo}
                  onChange={(evento) =>
                    setTarefaSelecionada((atual) => ({ ...atual, titulo: evento.target.value }))
                  }
                />
              </label>
              <label>
                Responsável
                <input
                  type="text"
                  value={tarefaSelecionada.responsavel}
                  onChange={(evento) =>
                    setTarefaSelecionada((atual) => ({ ...atual, responsavel: evento.target.value }))
                  }
                />
              </label>
              <label>
                Etiquetas (separadas por vírgula)
                <input
                  type="text"
                  value={tarefaSelecionada.etiquetasTexto}
                  onChange={(evento) =>
                    setTarefaSelecionada((atual) => ({
                      ...atual,
                      etiquetasTexto: evento.target.value,
                    }))
                  }
                />
              </label>
              <label>
                Estimativa
                <input
                  type="number"
                  min="1"
                  value={tarefaSelecionada.estimativa}
                  onChange={(evento) =>
                    setTarefaSelecionada((atual) => ({
                      ...atual,
                      estimativa: evento.target.value === '' ? 1 : parseInt(evento.target.value, 10),
                    }))
                  }
                />
              </label>
              <label>
                Prioridade
                <select
                  value={tarefaSelecionada.prioridade}
                  onChange={(evento) =>
                    setTarefaSelecionada((atual) => ({ ...atual, prioridade: evento.target.value }))
                  }
                >
                  <option value="Baixa">Baixa</option>
                  <option value="Média">Média</option>
                  <option value="Alta">Alta</option>
                  <option value="Crítica">Crítica</option>
                </select>
              </label>

              <div className="acoes-modal">
                <button type="button" onClick={salvarEdicao}>
                  Salvar tarefa
                </button>
                <button
                  type="button"
                  className="botao-secundario"
                  onClick={() => setModoEdicao(false)}
                >
                  Cancelar
                </button>
              </div>
            </>
          ) : (
            <>
              <div className="resumo-tarefa">
                <span className={`prioridade ${tarefaSelecionada.prioridade.toLowerCase()}`}>
                  {tarefaSelecionada.prioridade}
                </span>
                <span className="pontos-historia">{tarefaSelecionada.estimativa} pts</span>
              </div>

              <h4>{tarefaSelecionada.titulo}</h4>
              <p>
                <strong>Responsável:</strong> {tarefaSelecionada.responsavel}
              </p>
              <p>
                <strong>Etiquetas:</strong> {(tarefaSelecionada.etiquetas || []).join(', ')}
              </p>

              <div className="acoes-modal">
                <button type="button" onClick={() => setModoEdicao(true)}>
                  Editar tarefa
                </button>
                <button type="button" onClick={marcarComoConcluida}>
                  Marcar como concluída
                </button>
                <button type="button" className="botao-perigo" onClick={excluirTarefaAtual}>
                  Excluir tarefa
                </button>
              </div>
            </>
          ))}
      </Modal>
    </div>
  );
}

export default App;
