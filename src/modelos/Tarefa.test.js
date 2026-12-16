import Tarefa from './Tarefa.js';
import ErroDeTarefa from './ErroDeTarefa.js';

const HOJE = new Date(2026, 10, 10); // 10 de novembro de 2026 (o mês começa em 0)

// teste Classe Tarefa

test('a tarefa guarda o que recebeu', () => {
  const luz = new Tarefa({
    titulo: 'Pagar a conta de luz',
    prioridade: 'alta',
    prazo: '2026-11-12',
  });
  expect(luz.titulo).toBe('Pagar a conta de luz');
  expect(luz.prioridade).toBe('alta');
  expect(luz.prazo).toBe('2026-11-12');
  expect(luz.concluida).toBe(false);
});

test('sem prioridade nem prazo, a tarefa é média, sem prazo e pendente', () => {
  const racao = new Tarefa({ titulo: 'Comprar ração do gato' });
  expect(racao.prioridade).toBe('media');
  expect(racao.prazo).toBe(null);
  expect(racao.concluida).toBe(false);
});

// teste metodo concluir 

test('concluir marca a tarefa como concluída', () => {
  const regar = new Tarefa({ titulo: 'Regar as plantas' });
  regar.concluir();
  expect(regar.concluida).toBe(true);
});

// teste metodo rotuloDaPrioridade 

test.each([
  ['alta', 'Alta'],
  ['media', 'Média'],
  ['baixa', 'Baixa'],
])('o rótulo da prioridade %s é %s', (prioridade, rotulo) => {
  const prova = new Tarefa({ titulo: 'Estudar para a prova', prioridade: prioridade });
  expect(prova.rotuloDaPrioridade).toBe(rotulo);
});

// teste metodo get peso 

test('get peso na prioridade alta devolve 3', () => {
  const regar = new Tarefa({ titulo: 'Regar as plantas', prioridade: 'alta' });
  expect(regar.peso).toBe(3)
});

//teste metodo situacao

test('a situacao retorna a situacao de forma simples', () => {
  const luz = new Tarefa({
    titulo: 'Pagar a conta de luz',
    prazo: '2026-11-09',
  });
  expect(luz.situacao(HOJE)).toBe('atrasada');
});

test('a situacao retorna concluida', () => {
  const luz = new Tarefa({ titulo: 'Pagar a conta de luz', prazo: '2026-11-09', concluida: true });
  expect(luz.situacao(HOJE)).toBe('concluida');
});

// teste metodo prazoEmTexto

test('prazoEmTexto retorna o prazo em forma de texto', () => {
  const luz = new Tarefa({ titulo: 'Pagar a conta de luz', prazo: '2026-11-10'});
  expect(luz.prazoEmTexto(HOJE)).toBe('Vence hoje');
});

test('prazoEmTexto retorna Concluído', () => {
  const luz = new Tarefa({titulo: 'Pagar a conta de luz', prazo: '2026-11-10', concluida: true});
  expect(luz.prazoEmTexto(HOJE)).toBe('Concluída');
});

// teste metodo concluir retorna null

test('concluir uma tarefa comum devolve null', () => {
  const luz = new Tarefa({ titulo: 'Pagar a conta de luz' });
  expect(luz.concluir()).toBe(null);
});

// teste metodo validar

test('a tarefa recusa o título vazio', () => {
  expect(() => new Tarefa({ titulo: '   ' })).toThrow('Escreva o título da tarefa.');
  expect(() => new Tarefa({ titulo: '   ' })).toThrow(ErroDeTarefa);
});

test('a tarefa guarda o título sem os espaços das pontas', () => {
  const regar = new Tarefa({ titulo: '  Regar as plantas  ' });
  expect(regar.titulo).toBe('Regar as plantas');
});

test('título com menos de 3 letras', () => {
  expect(() => new Tarefa({ titulo: 'ab' }))
    .toThrow('O título precisa de pelo menos 3 letras.');
});

test('prioridade inválida', () => {
  expect(() => new Tarefa({ titulo: 'Tarefa válida', prioridade: 'urgente' }))
    .toThrow('Escolha a prioridade: alta, média ou baixa.');
});

test('prazo inválido', () => {
  expect(() => new Tarefa({ titulo: 'Tarefa válida', prazo: '10/11/2026' }))
    .toThrow('Use uma data no formato AAAA-MM-DD.');
});


test('Pão é um título válido', () => {
  const tarefa = new Tarefa({ titulo: 'Pão' });

  expect(tarefa.titulo).toBe('Pão');
});