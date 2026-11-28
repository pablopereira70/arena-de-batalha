# Convenção de Commits — Arena de Batalha 2.0

## 1. Objetivo

O time adota uma adaptação do [Conventional Commits](https://www.conventionalcommits.org/) para manter o histórico legível e rastreável. Cada commit aponta para **um tipo** e **uma tag** dos quatro temas do trabalho, o que permite:

- ler o histórico e entender o que mudou sem abrir o código;
- ligar cada commit a um item do [`docs/checklist.md`](./checklist.md);
- montar a tabela de contribuições e a cobertura dos temas na apresentação.

## 2. Formato

```
<tipo>(<tag>): <descrição>

<corpo opcional>

<rodapé opcional>
```

Exemplo:

```
feat(mecânica): adiciona regras de combate
```

> O padrão original do time usava `add` (`feat(mecânica): add regras de combate`). A descrição foi normalizada para o português (`adiciona`) para manter o histórico consistente.

## 3. Regras da linha de assunto

- Máximo de **72 caracteres**.
- Tudo em **minúsculas**, sem ponto final.
- Verbo no **imperativo em português**: `adiciona`, `remove`, `corrige`, `refatora`, `extrai`, `move`, `renomeia`, `atualiza`, `documenta`, `implementa`, `ajusta`, `otimiza`, `substitui`, `reverte`.
- **Exatamente uma tag** (a mesma regra de uma tag por tarefa no checklist).
- ID do checklist no fim, quando existir: `(I1.7)`.
- Quebra de compatibilidade: `!` depois da tag e rodapé `BREAKING CHANGE:`.

## 4. Tipos

| Tipo | Descrição | Tag típica |
| --- | --- | --- |
| `feat` | nova funcionalidade | `arquitetura`, `mecânica`, `interface` |
| `fix` | corrige comportamento errado | qualquer uma |
| `refactor` | reestrutura o código sem mudar comportamento | `arquitetura` |
| `test` | adiciona ou ajusta testes | `qualidade` |
| `docs` | documentação | `qualidade` |
| `style` | formatação, espaços e vírgulas (sem mudar lógica) | `qualidade` |
| `chore` | manutenção de arquivos e dependências | `qualidade` ou `geral` |
| `build` | Vite, `tsconfig` e scripts do `package.json` | `qualidade` ou `geral` |
| `perf` | melhoria de desempenho | qualquer uma |
| `ci` | pipeline de integração e publicação | `qualidade` |
| `revert` | reverte um commit anterior | qualquer uma |

## 5. Tags

| Tag | Quando usar |
| --- | --- |
| `arquitetura` | classe base, subclasse, encapsulamento, polimorfismo, fachada, organização de pastas |
| `mecânica` | personagem, habilidade, regra de combate, modo de batalha, balanceamento |
| `interface` | tela, evento, DOM, CSS, identidade visual, usabilidade |
| `qualidade` | exceção, teste, integração, build de publicação, documentação de entrega |
| `geral` | nada ligado ao jogo nem à entrega: `.gitignore`, `.editorconfig`, dependências, configuração de editor |

**Fronteira do `geral`:** é escape hatch, não atalho. Se a mudança comprova ou entrega o trabalho, a tag é `qualidade`. `geral` nunca aparece junto de outra tag.

**Regra de desempate:** a tag é de quem produz o artefato. Definir a exceção é `qualidade`; exibir a exceção é `interface`.

## 6. Exemplos do projeto

| Commit | Item |
| --- | --- |
| `feat(arquitetura): adiciona classe abstrata Personagem (I1.1)` | I1.1 |
| `feat(arquitetura): adiciona subclasse Guerreiro (I1.4)` | I1.4 |
| `feat(mecânica): adiciona ataque e encerramento de batalha (I1.7)` | I1.7 |
| `feat(interface): adiciona tela de setup da batalha (I1.9)` | I1.9 |
| `fix(interface): corrige foco perdido após atacar (I2.9)` | I2.9 |
| `refactor(arquitetura): extrai calcularDano para template method (I2.4)` | I2.4 |
| `test(qualidade): adiciona testes de polimorfismo das classes (I2.7)` | I2.7 |
| `chore(qualidade): normaliza fontes para UTF-8 (I0.1)` | I0.1 |
| `chore(geral): atualiza dependências do Vite` | — |
| `docs(qualidade): adiciona convenção de commits` | — |

## 7. Corpo e rodapé

Use o **corpo** quando o "porquê" não couber na descrição: decisão de design, regra de negócio, alternativa descartada.

```
refactor(arquitetura): extrai calcularDano para template method (I2.4)

A classe base passa a concentrar o fluxo de ataque e cada subclasse
define apenas o dano. Evita duplicar atacar() em Guerreiro e Mago.
```

Use **rodapé** para quebra de compatibilidade ou referência:

```
feat(mecânica)!: altera fórmula de dano (I3.2)

BREAKING CHANGE: defesa agora reduz o dano em porcentagem, não em valor fixo.
```

## 8. Anti-exemplos

| Errado | Problema |
| --- | --- |
| `feat: adiciona coisas` | sem tag |
| `feat(mecânica, interface): ...` | duas tags |
| `Feat(Mecânica): Adiciona Regras.` | maiúsculas e ponto final |
| `update` / `wip` | sem tipo, histórico inútil |
| `fix(mecanica): ...` | grafia oscilante (o correto é `mecânica`) |
| `feat(geral): adiciona batalha` | `geral` usado como atalho |

## 9. Checklist rápido

Antes de commitar:

- [ ] O tipo está na lista da seção 4
- [ ] Há **uma única** tag da seção 5
- [ ] O verbo está no imperativo em português
- [ ] A linha tem até 72 caracteres e não termina em ponto
- [ ] O ID do checklist foi incluído, se houver
- [ ] `npm run test` e `npm run build` estão verdes

## 10. Relação com o checklist

**1 item do checklist ≈ 1 commit.** O ID no fim da descrição é opcional, mas recomendado: é o que permite montar a tabela de contribuições e provar a cobertura dos quatro temas sem reler o código.

| Commit | Tag do checklist |
| --- | --- |
| `feat(arquitetura): ...` | `ARQ` |
| `feat(mecânica): ...` | `MEC` |
| `feat(interface): ...` | `UI` |
| `test(qualidade): ...` | `QUAL` |

> Acentos em `mecânica` e `descrição` exigem arquivos em UTF-8. Por isso o item `I0.1` do checklist (normalização) é pré-requisito deste documento.
