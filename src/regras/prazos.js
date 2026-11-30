// Etapa 1 (E17). O peso de cada prioridade: quanto maior, mais urgente.
export function pesoDaPrioridade(prioridade) {
  switch (prioridade) {
    case 'alta':
      return 3;
    case 'media':
      return 2;
    case 'baixa':
      return 1;
    default:
      return 0;
  }
}
