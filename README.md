# Arena de Batalha 2.0

## Identificação

- Disciplina: Programação Orientada a Objetos (IFPI, ADS)
- Professor: Ely
- Equipe: 3 pessoas (Pablo, Pedro Eugênio e Eduardo)
- Prazo: 2 semanas

## Descrição

Jogo de batalha com interface web em TypeScript + HTML + CSS. Desenvolvido com Vite como bundler e sem frameworks de UI.

## Documentação

- [`docs/backlog.md`](docs/backlog.md) — backlog incremental com tags, critérios de aceite e status
- [`docs/COMMIT_CONVENTION.md`](docs/COMMIT_CONVENTION.md) — padrão de mensagens de commit
- [`docs/BRANCH_CONVENTION.md`](docs/BRANCH_CONVENTION.md) — padrão de branches e fluxo de trabalho
- [`docs/diagrama-de-classes.md`](docs/diagrama-de-classes.md) — diagrama de classes do domínio

## Funcionalidades

Escopo comprometido para o prazo de 2 semanas (detalhes e status em [`docs/backlog.md`](docs/backlog.md)):

- Criação de personagens com validação de nome e atributos
- `Personagem` como classe abstrata, com as subclasses `Guerreiro`, `Mago`, `Arqueiro`, `Vampiro` e `Barbaro`
- Habilidades próprias por classe, com polimorfismo em `calcularDano()` e `receberDano()`:
  - **Guerreiro:** dano físico e defesa reforçada (defesa + bônus de defesa)
  - **Mago:** magia com custo de 10 de mana, bônus de dano no ataque e ação de recuperar mana
  - **Arqueiro:** 20% de chance de acerto crítico, causando dano igual à vida atual do alvo (a defesa do alvo ainda reduz)
  - **Vampiro:** dreno de 30% do dano líquido causado e ação de cura de 20 pontos, que consome o turno
  - **Bárbaro:** ganha de +1 a +3 de ataque ao receber dano, acumulando até +20
- Três modos de jogo: `Solo`, `Duelo` 1x1 e `Equipe` 2x2
- No modo `Solo`, o oponente é gerado com classe e nome aleatórios e fica mais forte a cada vitória (+30 de vida e +3 de ataque; a mana do Mago e o bônus de defesa do Guerreiro também escalam)
- Batalha com turnos alternados, ações de ataque e habilidade, e detecção de vencedor
- Modo de batalha automática, além do controle manual
- Exceções de domínio exibidas na interface, sem quebrar a tela
- Testes automatizados com aleatoriedade injetada

## Diferenciais Criativos

- **Web Pokémon:** Batalha turn-based inspirada no clássico jogo Pokémon de navegador, implementada com HTML/CSS/TypeScript puro

- **Interface visual:** Vídeo de fundo, sprites de personagens e feedback em tempo real com logs de batalha

## Contribuições
**Pablo(geral)**
- Organização e estruturação do projeto (pastas, arquivos, separação domínio/UI)
- Documentação do fluxo de trabalho e convenções de `commit`/`branch`
- Criação e divisão das tarefas no `backlog`

**Pablo(interface)**
- Implementação da tela inicial com botão "Jogar"
- Implementação da tela de setup (nome e classe dos jogadores) com navegação entre os Jogadores
- Implementação dos estilos CSS completos (layout, formulários, botões)

**Eduardo(mecânica)**
- Implementação dos métodos de ataque, recebimento de dano e verificação de vida da classe `Personagem`
- Implementação da mecânica de gerenciamento, recuperação, perda de vida e vida máxima da classe `Personagem` 
- Implementação da mecânica de defesa e bônus defesa da classe `Guerreiro`
- Implementação do controle de turnos, ataques, vencedor e encerramento da batalha da classe `Batalha`
- Implementação da criação e contagem de personagens da classe `Jogo`

**Eduardo(qualidade)**
- Criação de testes para verificar a inicialização e as propriedades da classe `Personagem`.
- Criação de testes para verificar o recebimento de dano, recuperação de vida e comportamento de ataque dos personagens.
- Criação de testes para verificar o cálculo de dano e o bônus de defesa da classe `Guerreiro`.
- Criação de testes para verificar a execução dos turnos, identificação do vencedor e encerramento da classe `Batalha`.
- Criação de testes para verificar o lançamento de exceções em situações inválidas.
- Implementação de validações no construtor da classe `Personagem`.
- Implementação de validações no construtor da classe `Batalha`.


**Pedro(arquitetura)**
- Implementação da classe abstrata `Personagem` com atributos privados, getters, `estaVivo()` e `receberDano()` 
- Implementação da subclasse `Guerreiro` com bônus de defesa e dano com variação aleatória injetada 
- Implementação do `Mago` (mana, bônus de ataque) e integração das classes à fachada `Jogo`, que cria os personagens e inicia a batalha por modo (I2.1, I2.5 — commit `c1e0d18`)
- Implementação completa do `Vampiro` 
- Manutenção do diagrama de classes do domínio a cada incremento 

**Pedro(geral)**
- Criação dos testes de `Personagem`, `Guerreiro`, `Mago`, `Jogo` e `Batalha`, com aleatoriedade injetada para resultados determinísticos 
- Organização inicial das tarefas no checklist do projeto

## Utilização de IA

| Integrante | Prompt utilizado | Resultado e validação |
|---|---|---|
| Pedro | Sugira cenários de teste para o Vampiro (dreno de vida, teto de cura, defesa absorvendo todo o dano, Vampiro morto) e para o método de cura da base, com aleatoriedade injetada. | Casos implementados em `tests/vampiro.test.ts` e `tests/personagem-mecanica-vida.test.ts`; valores esperados conferidos manualmente (dano líquido após a defesa) e suíte executada com `npm run test` até ficar verde. |
| Pedro | Analise o repositório e identifique erros de encapsulamento e de importação no método de recuperação de vida. | Identificados import circular (`ReferenceError` de TDZ)  erros reproduzidos com `npm run test` e `npx tsc --noEmit` e corrigidos com `recuperarVida` protected na base + override público no Vampiro, revalidados com testes e build verdes. |
| Pablo | “Como estruturar a separação entre domínio e UI em TypeScript?” | A IA sugeriu as pastas `dominio/` e `ui/`; validamos rodando os testes e ajustando os imports. |
| Pablo | “Sugira um layout de arena com sprites e log de batalha” | Adaptamos o HTML/CSS gerado e testamos no navegador. |
| Eduardo | "Analise `Personagem`, `Batalha` e `Jogo` e identifique possíveis erros, validações faltantes e melhorias." | Validações de nome e atributos e de participantes adicionadas; fluxo de turnos e encerramento ajustados e cobertos pelos testes de `personagem`, `batalha` e `jogo`. |
| Eduardo | "Como estruturar testes com `node:test` para inicialização, dano e exceções de domínio em TypeScript?" | Testes criados em `tests/personagem.test.ts`, `tests/personagem-validacoes-construtor.test.ts`, `tests/batalha-validacoes-construtor.test.ts` e `tests/personagem-mecanica-vida.test.ts`; `npm run test` verde. |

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

**Aplicação:** acesse clicando [aqui](https://pablopereira70.github.io/arena-de-batalha/)

Deploy automático via GitHub Actions a cada push na `main` (`.github/workflows/deploy.yml`)