import { pesoDaPrioridade } from './prazos.js';

test.each([
  ['alta', 3],
  ['media', 2],
  ['baixa', 1],
  ['urgente', 0],
])('pesoDaPrioridade(%s) devolve %s', (prioridade, peso) => {
  expect(pesoDaPrioridade(prioridade)).toBe(peso);
});
