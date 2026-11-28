# Checklist — Arena de Batalha 2.0

Backlog incremental do projeto. Cada linha é uma funcionalidade verificável, com **uma única tag** entre os quatro temas exigidos no trabalho.

## Como usar

| Campo | Função |
| --- | --- |
| `ID` | Amarra o item ao incremento e define a ordem de execução |
| `Tarefa` | Comportamento ou artefato, em uma frase |
| `Tag` | Tema do trabalho (uma só por tarefa) |
| `Critério de aceite` | O que precisa ser verdade; deve virar um `assert` em `tests/` |
| `Status` | `[ ]` a fazer · `[~]` em andamento · `[x]` pronto · `[-]` cortado |

### Regras do checklist

1. Item só vira `[x]` quando **domínio + teste + UI** estão prontos (fatia vertical).
2. Todo item declara pelo menos um **caminho de erro**, que a UI deve exibir.
3. Regra de jogo não decidida = item marcado `[?]` e vira pergunta; não se inventa regra.
4. Cada incremento termina com `npm run test` e `npm run build` verdes.
5. Domínio nunca importa UI; sem `enum`, `namespace` ou parameter properties.
6. Item novo recebe o próximo ID do incremento; item cortado vira `[-]` com motivo e **nunca é apagado**.

### Tags

| Tag | Tema | Cobre |
| --- | --- | --- |
| `ARQ` | Arquitetura | modelagem, hierarquia de classes, encapsulamento, polimorfismo, organização do código |
| `MEC` | Mecânicas do jogo | personagens, habilidades, regras de negócio, modos de batalha |
| `UI` | Interface web | telas, interação, identidade visual, usabilidade |
| `QUAL` | Qualidade e integração | exceções, testes, integração das funcionalidades e publicação |

**Regras de desempate (para nunca usar duas tags):**

- A tag é de quem **produz** o artefato: definir a exceção = `QUAL`; exibir a exceção = `UI`.
- Estrutura/molde = `ARQ` (classe base, subclasse, override, fachada). Números e comportamento = `MEC` (bônus, custo de mana, fluxo de turno).
- Teste é sempre `QUAL`, mesmo quando testa regra de jogo.
- Se uma tarefa pediria duas tags, ela é dividida.

---

## I0 — Fundação

| ID | Tarefa | Tag | Critério de aceite | Status |
| --- | --- | --- | --- | --- |
| I0.1 | Normalizar fontes para UTF-8 | `QUAL` | Arquivos sem BOM UTF-16; `git diff` legível; build sem erro | `[x]` |
| I0.2 | Criar `docs/checklist.md` com este modelo e status | `QUAL` | Documento versionado, com tags e critérios | `[x]` |
| I0.3 | Preencher README (funcionalidades, execução, publicação) | `QUAL` | Seções do enunciado preenchidas a partir do checklist | `[~]` |
| I0.4 | Consolidar estrutura de pastas do domínio | `ARQ` | `personagens/`, `batalhas/` e `excecoes.ts` organizados | `[x]` |

> `I0.3`: funcionalidades e links preenchidos. Diferenciais, Contribuições, Utilização de IA e Publicação dependem de cada integrante.

## I1 — Núcleo jogável

| ID | Tarefa | Tag | Critério de aceite | Status |
| --- | --- | --- | --- | --- |
| I1.1 | `Personagem` abstrata com atributos privados e getters | `ARQ` | `_nome`, `_vidaMaxima`, `_vida`, `_ataque`, `_defesa` encapsulados; `calcularDano()` abstrato; classe não instanciável | `[ ]` |
| I1.2 | Validações do construtor | `QUAL` | Nome vazio → `NomeInvalidoError`; vida/ataque/defesa negativos → `AtributoInvalidoError` | `[ ]` |
| I1.3 | `receberDano()` e `estaVivo()` | `MEC` | Vida não fica negativa; `estaVivo()` retorna `false` em zero | `[ ]` |
| I1.4 | `Guerreiro extends Personagem` | `ARQ` | Subclasse compila, herda getters e sobrescreve `calcularDano()` | `[ ]` |
| I1.5 | Valores e bônus de defesa do Guerreiro | `MEC` | Bônus aplicado no cálculo de dano recebido | `[ ]` |
| I1.6 | `Batalha` 1x1 com turno alternado | `MEC` | Estado em andamento/encerrada; turno atual e vencedor expostos | `[ ]` |
| I1.7 | `atacar()` aplicando dano e encerrando a batalha | `MEC` | Vida do alvo reduzida; vida zero encerra e define vencedor | `[ ]` |
| I1.8 | `BatalhaEncerradaError` | `QUAL` | Agir depois do fim lança exceção com `name` definido | `[ ]` |
| I1.9 | Tela de setup (nome + classe) | `UI` | Cria personagens válidos; erro de validação aparece na tela | `[ ]` |
| I1.10 | Arena: barras de vida, log `aria-live`, botão atacar | `UI` | Estado da batalha visível e atualizado a cada turno | `[ ]` |
| I1.11 | Exibir exceções na interface | `UI` | `try/catch` mostra a mensagem no log sem quebrar a tela | `[ ]` |
| I1.12 | Testes de personagem e de batalha | `QUAL` | `npm run test` verde e determinístico (dado injetado) | `[ ]` |

## I2 — Polimorfismo

| ID | Tarefa | Tag | Critério de aceite | Status |
| --- | --- | --- | --- | --- |
| I2.1 | `Mago extends Personagem` com `_mana` e override | `ARQ` | Mana encapsulada; `calcularDano()` sobrescrito | `[ ]` |
| I2.2 | Regra de magia: custo de mana e dano mágico | `MEC` | Magia consome mana; sem mana a ação é bloqueada | `[ ]` |
| I2.3 | `ManaInsuficienteError` | `QUAL` | Exceção com `name` e mensagem clara | `[ ]` |
| I2.4 | `atacar()` como template method | `ARQ` | Base chama `calcularDano()` abstrato; subclasses não duplicam `atacar()` | `[ ]` |
| I2.5 | `Jogo.criarPersonagem(tipo, nome)` | `ARQ` | Fachada mapeia tipo → classe; tipo inválido → `AcaoInvalidaError` | `[ ]` |
| I2.6 | Botão "Habilidade" com custo de mana | `UI` | Visível só para quem tem; custo exibido; desabilitado sem mana | `[ ]` |
| I2.7 | `classes.test.ts` percorrendo `Personagem[]` | `QUAL` | Mesmo laço prova o polimorfismo das classes pela tipo base | `[ ]` |
| I2.8 | Identidade visual da arena | `UI` | Paleta, tipografia e layout responsivo definidos | `[ ]` |
| I2.9 | Usabilidade: foco, teclado e mensagens | `UI` | Ações acessíveis por teclado; foco não se perde após atacar | `[ ]` |
| I2.10 | Integração final do fluxo | `QUAL` | Setup → batalha → resultado sem erro no console; build e testes verdes | `[ ]` |

---

## Fora de escopo (cortado para proteger o prazo)

| ID | Tarefa | Tag | Motivo | Status |
| --- | --- | --- | --- | --- |
| I3 | Combate tático (crítico, itens, status) | `MEC` | Não cabe em 2 semanas | `[-]` |
| I4 | Progressão, torneio e persistência | `MEC` | Depende do I3 | `[-]` |
| I5 | Diferenciais criativos e publicação | `UI` | Só após I1 + I2 estáveis | `[-]` |

## Qualidade transversal (roda em todo incremento)

| ID | Tarefa | Tag | Critério de aceite | Status |
| --- | --- | --- | --- | --- |
| Q1 | Domínio sem import de UI | `ARQ` | Nenhum arquivo de `src/dominio/` importa de `src/ui/` | `[ ]` |
| Q2 | Exceções com `name` definido | `QUAL` | Toda exceção estende `Error` e define `name` | `[ ]` |
| Q3 | Sem `any`, `enum` ou `namespace` | `ARQ` | `tsc` limpo com as restrições do `tsconfig` | `[ ]` |
| Q4 | Testes determinísticos | `QUAL` | Aleatoriedade injetada; nenhum teste depende de sorte | `[ ]` |
| Q5 | `npm run build` sem erros | `QUAL` | Build de produção conclui | `[ ]` |

## Resumo por tag

| Tag | Itens | Pessoa sugerida |
| --- | --- | --- |
| `ARQ` | 6 | Pessoa A — domínio estrutural |
| `MEC` | 5 | Pessoa B — regras e combate |
| `UI` | 6 | Pessoa C — telas e visual |
| `QUAL` | 9 | Pessoa D — testes, exceções e integração |

`QUAL` concentra mais itens porque exceções e testes aparecem em todo incremento, mas são tarefas curtas. Com 3 pessoas: D assume `QUAL` + `ARQ`, e A/B dividem `MEC`.

## Ordem de execução

`I0` → `I1.1` → (`I1.2` + `I1.3`) → (`I1.4` + `I1.5`) → (`I1.6` + `I1.7`) → `I1.8` → `I1.9` a `I1.11` → `I1.12` → `I2` na mesma lógica.
