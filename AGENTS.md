# Arena de Batalha 2.0

## Contexto
Projeto de POO (IFPI, ADS) - jogo de batalha web em TypeScript. Equipe de 3-4 pessoas, prazo de 2 semanas.

## Stack e Comandos
- Vite + TypeScript puro (sem framework), HTML, CSS
- npm run dev - servidor de desenvolvimento
- npm run build - tsc && vite build

## Estrutura
- src/dominio/ - regras de negocioPURAS
- src/ui/ - unico lugar que manipula o DOM
- tests/ - testes do dominio

## Restricoes TypeScript
- tsconfig.json: erasableSyntaxOnly, verbatimModuleSyntax, noUnusedLocals, noUnusedParameters
- Imports relativos com extensao .ts
- Nao usar enum, namespace, parameter properties

## Arquitetura Obrigatoria
1. Dominio: classes com encapsulamento, heranca, polimorfismo
2. UI: captura excecoes e exibe na interface
3. Separacao clara: Dominio nunca importa do UI

## Convenções
- Nomes em portugues: Personagem, Guerreiro, BatalhaInvalidaError
- Atributos privados: private _nomeAtributo
- Excecoes estendem Error, têm name definido

## Estado Atual (Apos limpeza)
- Scaffold Vite removido: src/counter.ts, src/assets/
- Estrutura de pastas criada: src/dominio/, src/ui/, tests/
- Arquivos de placeholder criados
- public/icons.svg removido

## Estrutura de Arquivos Criada
\\nsrc/main.ts - Bootstrap (valida #app, chama UI)
src/style.css - Placeholder

## Testes
- Sem framework: scripts TypeScript executados pelo Node
- Aleatoriedade injetavel para testes deterministicos

## Git
- NUNCA git commit, push, tag, reset, rebase, amend
- Tags baseline e v1.0.0 sao criadas manualmente pela equipe

## Como a IO deve trabalhar
- Mudancas pequenas e incrementais
- Explicar decisões de design para defesa na apresentação
- Perguntar em vez de inventar regras do jogo
