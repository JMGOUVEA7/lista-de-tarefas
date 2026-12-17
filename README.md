# Lista de tarefas

Aplicação web para criar e organizar tarefas. É possível definir prioridade e prazo, marcar tarefas como concluídas, criar tarefas recorrentes e filtrar a lista. Os dados ficam salvos no navegador.

## Requisitos

- Node.js e npm instalados
- Navegador moderno

## Instalação

No terminal, entre na pasta do projeto e instale as dependências:

```bash
npm install
```

## EXECUTAR A APLICAÇÃO

Na raiz do projeto, rode:

```bash
npx serve .
```

Abra http://localhost:3000/web/ no navegador. A página precisa ser aberta pelo servidor para carregar os módulos JavaScript.

## EXECUTAR OS TESTES

```bash
npm test
```

Os testes usam Jest e verificam as regras de prazo, os modelos de tarefa, a lista, o armazenamento e a conversão de exemplos.

## O QUE A APLICAÇÃO FAZ

- Cria tarefas com título, prioridade e prazo opcional.
- Valida os dados e informa erros associados ao campo correspondente.
- Mostra se uma tarefa está atrasada, vence hoje ou ainda está em dia.
- Permite concluir tarefas e filtrar a lista.
- Cria a próxima tarefa quando uma tarefa recorrente é concluída.
- Salva e carrega tarefas usando o armazenamento local do navegador.
- Importa tarefas pendentes da API DummyJSON.

## ESTRUTURA DE SRC/

| Pasta/arquivo | Responsabilidade |
| --- | --- |
| `modelos/ErroDeTarefa.js` | Erro específico para problemas nos dados da tarefa. |
| `modelos/Tarefa.js` | Modelo de tarefa comum, com validação, prioridade e situação do prazo. |
| `modelos/TarefaRecorrente.js` | Modelo de tarefa que gera a próxima ocorrência ao ser concluída. |
| `modelos/ListaDeTarefas.js` | Adiciona, busca, conclui, remove e importa tarefas. |
| `regras/prazos.js` | Calcula prioridade, situação, texto e próxima data de prazo. |
| `utils/datas.js` | Valida e manipula datas no formato `AAAA-MM-DD`. |
| `servicos/armazenamento.js` | Salva e carrega tarefas no armazenamento fornecido. |
| `servicos/exemplos.js` | Busca exemplos na API, filtra as pendentes e converte os dados. |
| Arquivos `*.test.js` | Testes automatizados dos módulos correspondentes. |

## CAPTURAS DE TELA

![a lista no computador](docs/computador.png)
![a lista no computador](docs/celular.png)

