import { pesoDaPrioridade, situacaoDoPrazo, textoDoPrazo } from '../regras/prazos.js';


// Etapa 2 (E18). A forma de todas as tarefas da lista.
export default class Tarefa {
  constructor(dados) {
    this.titulo = dados.titulo;
    this.prioridade = dados.prioridade ?? 'media';
    this.prazo = dados.prazo ?? null;
    this.concluida = dados.concluida ?? false;
  }
  // Etapa 3 (E19): devolve a tarefa que nasce depois desta. A comum não gera nenhuma.
  concluir() {
    this.concluida = true;
    return null;
  }
  get rotuloDaPrioridade() {
    switch (this.prioridade) {
      case 'alta':
        return 'Alta';
      case 'media':
        return 'Média';
      case 'baixa':
        return 'Baixa';
      default:
        return 'Sem prioridade';
    }
  }
  get peso() {
    return pesoDaPrioridade(this.prioridade)
  }
  situacao(hoje){
    if (this.concluida === false){
      return situacaoDoPrazo(this.prazo, hoje)

    } else {
      return ('concluida')
    }
  }
  prazoEmTexto(hoje) {
    if (this.concluida === false){
      return textoDoPrazo(this.prazo, hoje)

    } else {
      return ('Concluída')
    }
  }
}


