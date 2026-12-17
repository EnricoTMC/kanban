import { Draggable } from '@hello-pangea/dnd';

export function TaskCard({ tarefa, indice, onAbrirDetalhes, onExcluir }) {
  return (
    <Draggable draggableId={String(tarefa.id)} index={indice}>
      {(dragProvided) => (
        <article
          className="cartao"
          ref={dragProvided.innerRef}
          {...dragProvided.draggableProps}
        >
          <div className="drag-handle" {...dragProvided.dragHandleProps}>
            <div className="linha-superior-cartao">
              <span className={`prioridade ${tarefa.prioridade.toLowerCase()}`}>
                {tarefa.prioridade}
              </span>
              <span className="pontos-historia">{tarefa.estimativa} pts</span>
            </div>
          </div>

          <h4>{tarefa.titulo}</h4>

          <div className="linha-detalhes">
            <span>Responsável: {tarefa.responsavel}</span>
          </div>

          <div className="etiquetas">
            {(tarefa.etiquetas || []).map((etiqueta) => (
              <span key={`${tarefa.id}-${etiqueta}`}>{etiqueta}</span>
            ))}
          </div>

          <div className="acoes-cartao">
            <button
              type="button"
              onMouseDown={(evento) => evento.stopPropagation()}
              onClick={(evento) => {
                evento.stopPropagation();
                onAbrirDetalhes(tarefa);
              }}
            >
              Detalhes
            </button>
            <button
              type="button"
              onMouseDown={(evento) => evento.stopPropagation()}
              onClick={(evento) => {
                evento.stopPropagation();
                onExcluir(tarefa.id);
              }}
            >
              Excluir
            </button>
          </div>
        </article>
      )}
    </Draggable>
  );
}
