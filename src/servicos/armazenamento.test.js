import { CHAVE, carregarTarefas, esperar, salvarTarefas } from './armazenamento.js';
import ListaDeTarefas from '../modelos/ListaDeTarefas.js';
import Tarefa from '../modelos/Tarefa.js';
import TarefaRecorrente from '../modelos/TarefaRecorrente.js';

// Um armazenamento de mentira: tem o getItem e o setItem do localStorage,
// mas guarda os textos num objeto comum. Funciona no Jest, sem navegador.
class ArmazenamentoFalso {
  constructor() {
    this.guardado = {};
  }

  getItem(chave) {
    return this.guardado[chave] ?? null;
  }

  setItem(chave, texto) {
    this.guardado[chave] = texto;
  }
}


// teste da função esperar que devolve uma Promise cumprida depois de ms milissegundos, com o teste dela

test('esperar faz o código esperar o tempo pedido', async () => {
  const antes = Date.now();
  await esperar(300);
  const depois = Date.now();
  expect(depois - antes >= 290).toBe(true); // 10 ms de folga: o relógio não é exato
});

// teste da função salvarTarefas que espera 300 ms e guarda as tarefas em texto

test('salvarTarefas guarda a lista em texto JSON', async () => {
  const lista = new ListaDeTarefas();
  lista.adicionar(new Tarefa({ titulo: 'Pagar a conta de luz', prioridade: 'alta' }));
  const armazenamento = new ArmazenamentoFalso();
  await salvarTarefas(lista, armazenamento);
  const salvas = JSON.parse(armazenamento.getItem(CHAVE));
  expect(salvas.length).toBe(1);
  expect(salvas[0].titulo).toBe('Pagar a conta de luz');
});

// teste da função carregarTarefas que lê o texto salvo e devolve uma ListaDeTarefas

test('carregarTarefas devolve o que foi salvo', async () => {
  const lista = new ListaDeTarefas();
  lista.adicionar(new Tarefa({ titulo: 'Pagar a conta de luz', prioridade: 'alta' }));
  lista.adicionar(new Tarefa({ titulo: 'Comprar ração do gato', concluida: true }));
  const armazenamento = new ArmazenamentoFalso();
  await salvarTarefas(lista, armazenamento);
  const carregada = await carregarTarefas(armazenamento);
  expect(carregada.tarefas.length).toBe(2);
  expect(carregada.buscar(1).prioridade).toBe('alta');
  expect(carregada.buscar(2).concluida).toBe(true);
});

// testes de dados quebrados

test('sem nada salvo, carregarTarefas devolve lista vazia', async () => {
  const lista = await carregarTarefas(new ArmazenamentoFalso());
  expect(lista.tarefas.length).toBe(0);
});

test('texto salvo quebrado resulta em lista vazia', async () => {
  const armazenamento = new ArmazenamentoFalso();
  armazenamento.setItem(CHAVE, '{quebrado');

  const lista = await carregarTarefas(armazenamento);
  expect(lista.tarefas.length).toBe(0);
});

test('carregarTarefas restaura uma tarefa recorrente', async () => {
  const lista = new ListaDeTarefas();
  lista.adicionar(new TarefaRecorrente({
    titulo: 'Regar as plantas',
    prazo: '2026-11-10',
    frequencia: 'semanal',
  }));

  const armazenamento = new ArmazenamentoFalso();
  await salvarTarefas(lista, armazenamento);

  const carregada = await carregarTarefas(armazenamento);
  expect(carregada.tarefas.length).toBe(1);
  expect(carregada.tarefas[0].frequencia).toBe('semanal');
});