import { useEffect } from 'react';

export function Modal({ aberto, titulo, children, onFechar }) {
  useEffect(() => {
    function aoPressionarEsc(evento) {
      if (evento.key === 'Escape' && aberto) {
        onFechar();
      }
    }

    if (aberto) {
      document.addEventListener('keydown', aoPressionarEsc);
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', aoPressionarEsc);
      document.body.style.overflow = 'auto';
    };
  }, [aberto, onFechar]);

  if (!aberto) return null;

  return (
    <div className="overlay-modal" onClick={onFechar} role="presentation">
      <div
        className="modal-tarefa"
        onClick={(evento) => evento.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-titulo"
      >
        <div className="cabecalho-modal">
          <h3 id="modal-titulo">{titulo}</h3>
          <button
            type="button"
            className="botao-fechar"
            onClick={onFechar}
            aria-label="Fechar modal"
            title="Fechar (ESC)"
          >
            ✕
          </button>
        </div>

        <div className="conteudo-modal">{children}</div>
      </div>
    </div>
  );
}
