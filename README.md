# Pokémon Aleatório

Aluno: Jhoão Lucas Nascimento de Lima
Matrícula: 01848181
Curso: Sistemas de Informação(S.I)

Atividade de revisão da AV2 de Mobile. Aplicativo Ionic + Angular que consulta Pokémon aleatórios (IDs 1 a 100) pela PokéAPI.


## Tecnologias

- Ionic 8, Angular 18 e TypeScript 5.5.
- NgModules (sem componentes standalone), Angular Router, HttpClient, Observable e subscribe().
- PokéAPI: https://pokeapi.co/api/v2/pokemon/{id}.

## Instalação e execução

Pré-requisitos: Node.js 20 (20.11.1 ou superior na série 20) ou 22 (22.0.0 ou superior na série 22), npm e conexão com a internet.

Clone o repositório público após publicá-lo, ou extraia o ZIP e entre na pasta `pokemon-mobile`.

```bash
npm install
npm start
```

Abra http://localhost:4200/. `npx ng serve` é equivalente a `npm start`.

Se o Ionic CLI estiver instalado, também é possível executar:

```bash
ionic serve
```

Para compilar: `npm run build`. Não é necessário criar um APK para testar no navegador.

## Funcionalidades

- `/home`: botão **Buscar Pokémon**.
- `/outro-pokemon`: botão **Buscar Outro Pokémon**.
- Cada clique sorteia um inteiro de 1 a 100 e inicia uma requisição independente ao serviço.
- Exibe `sprites.front_default`, `name` e `weight / 10` em kg.
- Mostra carregamento, bloqueia o botão durante a busca e informa falhas de conexão (inclusive timeout de 15 segundos).
- A interface utiliza as duas imagens fornecidas como referência: fundo azul estampado e moldura de Pokébola. Não há sombras ou gradientes adicionais no CSS.

## Organização

```text
src/app/
├── home/                  # Primeira tela e seu NgModule
├── outro-pokemon/         # Segunda tela e seu NgModule
├── models/pokemon.model.ts
├── services/pokemon.service.ts
├── pokedex.scss           # Estilo compartilhado entre as duas telas
├── app-routing.module.ts  # Navegação
└── app.module.ts          # Módulo principal e HttpClient
src/assets/
├── fundo.png
└── moldura.png
```

## Checklist para testar antes da entrega

1. Clique em Buscar Pokémon e verifique imagem, nome e peso.
2. Repita a busca. O sorteio pode repetir um ID por acaso.
3. Navegue para Outro Pokémon. Clique no botão da segunda tela e verifique a nova requisição.
4. Retorne à primeira tela: a segunda tela não deve modificar seus dados.
5. Nas ferramentas de desenvolvedor, aba Network, confira o GET para `https://pokeapi.co/api/v2/pokemon/{id}` e verifique o peso retornado dividido por 10.
6. Desconecte a internet ou use o modo Offline no navegador e teste uma nova busca: deve aparecer uma mensagem de erro. Reconecte e tente novamente.
7. Teste em uma tela móvel e execute `npm run build`.

## Entrega

Crie um repositório público chamado `pokemon-mobile`, registre o desenvolvimento com commits reais e envie o link ao professor. Não envie a pasta `node_modules`.

Projeto acadêmico. Imagens de referência fornecidas pelo usuário; sprites e dados obtidos da PokéAPI.
