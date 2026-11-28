# Arena de Batalha 2.0

## Identificação

- Disciplina: Programação Orientada a Objetos (IFPI, ADS)
- Professor: Ely
- Equipe: 3-4 pessoas
- Prazo: 2 semanas

## Descrição

Jogo de batalha com interface web em TypeScript + HTML + CSS. Desenvolvido com Vite como bundler e sem frameworks de UI.

## Documentação

- [`docs/checklist.md`](docs/checklist.md) — backlog incremental com tags, critérios de aceite e status
- [`docs/COMMIT_CONVENTION.md`](docs/COMMIT_CONVENTION.md) — padrão de mensagens de commit
- [`docs/BRANCH_CONVENTION.md`](docs/BRANCH_CONVENTION.md) — padrão de branches e fluxo de trabalho
- [`docs/diagrama-de-classes.md`](docs/diagrama-de-classes.md) — diagrama de classes do domínio

## Funcionalidades

Escopo comprometido para o prazo de 2 semanas (detalhes e status em [`docs/checklist.md`](docs/checklist.md)):

- Criação de personagens com validação de nome e atributos
- `Personagem` como classe abstrata, com as subclasses `Guerreiro` e `Mago`
- Batalha 1x1 com turnos alternados e detecção de vencedor
- Polimorfismo no cálculo de dano: ataque físico do Guerreiro e magia do Mago com custo de mana
- Exceções de domínio exibidas na interface, sem quebrar a tela
- Testes automatizados com aleatoriedade injetada

## Diferenciais Criativos

A preencher pela equipe (decisão coletiva).

## Contribuições

A preencher individualmente por integrante.

## Utilização de IA

A preencher individualmente por integrante.

## Execução

```bash
npm run dev    # Servidor de desenvolvimento
npm run build  # Build de produção (tsc && vite build)
npm run test   # Executa testes automatizados
```

## Testes

```bash
npm run test
```

Testes são scripts TypeScript executados pelo Node.js.

## Publicação

A preencher (GitHub Pages ou similar).