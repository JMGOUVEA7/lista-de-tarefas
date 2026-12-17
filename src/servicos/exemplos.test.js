import { buscarExemplos, converterTodo } from './exemplos.js';
import ErroDeTarefa from '../modelos/ErroDeTarefa.js';

// Uma resposta de mentira: tem o ok, o status e o json() de uma resposta do fetch.
class RespostaFalsa {
  constructor(status, dados) {
    this.status = status;
    this.ok = status === 200;
    this.dados = dados;
  }

  async json() {
    return this.dados;
  }
}


// O mesmo formato que a DummyJSON devolve, com 2 tarefas.
const DA_API = {
  todos: [
    {
      id: 1,
      todo: 'Do something nice for someone you care about',
      completed: false,
      userId: 152,
    },
    { id: 4, todo: 'Watch a documentary', completed: false, userId: 84 },
  ],
  total: 254,
  skip: 0,
  limit: 2,
};


test('buscarExemplos devolve as tarefas que vieram da API', async () => {
  async function buscarQueDaCerto(url) {
    return new RespostaFalsa(200, DA_API);
  }
  const exemplos = await buscarExemplos(buscarQueDaCerto);
  expect(exemplos.length).toBe(2);
});

test('buscarExemplos avisa quando o servidor responde com erro', async () => {
  async function buscarComErro(url) {
    return new RespostaFalsa(500, null);
  }
  await expect(buscarExemplos(buscarComErro)).rejects.toThrow('respondeu 500');
});


test('buscarExemplos avisa quando falta internet', async () => {
  async function buscarSemInternet(url) {
    throw new TypeError('Failed to fetch');
  }
  await expect(buscarExemplos(buscarSemInternet)).rejects.toThrow(ErroDeTarefa);
  await expect(buscarExemplos(buscarSemInternet)).rejects.toThrow('Sem conexão');
});

// teste converter todo

test('converterTodo transforma uma tarefa da API', () => {
  expect(converterTodo({
    id: 4,
    todo: 'Watch a documentary',
    completed: false,
    userId: 84,
  })).toEqual({
    titulo: 'Watch a documentary',
    prioridade: 'media',
    prazo: null,
  });
});

test('buscarExemplos devolve apenas tarefas pendentes convertidas', async () => {
  const resposta = {
    todos: [
      { todo: 'Concluída', completed: true },
      { todo: 'Pendente', completed: false },
    ],
  };

  async function buscarDeMentira() {
    return new RespostaFalsa(200, resposta);
  }

  await expect(buscarExemplos(buscarDeMentira)).resolves.toEqual([
    { titulo: 'Pendente', prioridade: 'media', prazo: null },
  ]);
});