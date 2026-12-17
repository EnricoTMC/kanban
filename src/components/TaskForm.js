export function TaskForm({ formulario, onChange, onSubmit }) {
  return (
    <form className="formulario-tarefa" onSubmit={onSubmit}>
      <h3>Adicionar tarefa</h3>

      <label>
        Título da tarefa
        <input
          type="text"
          name="titulo"
          value={formulario.titulo}
          onChange={onChange}
          placeholder="Ex.: Revisão da API"
        />
      </label>

      <label>
        Responsável
        <input
          type="text"
          name="responsavel"
          value={formulario.responsavel}
          onChange={onChange}
          placeholder="Ex.: Rafael"
        />
      </label>

      <label>
        Etiquetas (separadas por vírgula)
        <input
          type="text"
          name="etiquetas"
          value={formulario.etiquetas}
          onChange={onChange}
          placeholder="Ex.: Backend, Segurança"
        />
      </label>

      <label>
        Estimativa
        <input
          type="number"
          min="1"
          max="40"
          name="estimativa"
          value={formulario.estimativa}
          onChange={onChange}
        />
      </label>

      <label>
        Prioridade
        <select name="prioridade" value={formulario.prioridade} onChange={onChange}>
          <option value="Baixa">Baixa</option>
          <option value="Média">Média</option>
          <option value="Alta">Alta</option>
          <option value="Crítica">Crítica</option>
        </select>
      </label>

      <button type="submit">Adicionar tarefa</button>
    </form>
  );
}
