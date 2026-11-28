# Convenção de Branches — Arena de Batalha 2.0

## 1. Objetivo

Padronizar a criação, o merge e a exclusão de branches, mantendo `main` e `develop` estáveis. O nome da branch descreve **o tipo de trabalho** (prefixo do Git Flow); o tema do trabalho fica no commit, conforme o [`COMMIT_CONVENTION.md`](./COMMIT_CONVENTION.md).

## 2. Branches fixas

| Branch | Papel | Recebe |
| --- | --- | --- |
| `main` | versão estável / entrega | merge de `release/` |
| `develop` | integração do time | PRs de `feature/` e `hotfix/` |

As branches de trabalho (`feature/`, `release/`, `hotfix/`) são temporárias e sempre deletadas após o merge.

> Neste fluxo, a **`main` local é sincronizada com a `develop` remota** (`git pull origin develop`). A `main` remota só avança quando uma `release/` é mergeada.

## 3. Formato do nome

```
<prefixo>/<descricao>
```

Regras:

- tudo em **minúsculas**;
- **sem acento** (o nome vira ref do Git e URL do PR);
- palavras separadas por **hífen**, nunca `_` ou espaço;
- até **50 caracteres**;
- sem tag de tema e sem ID do checklist no nome — o ID vai no PR;
- descrição em substantivo (o que a branch entrega), não em verbo.

## 4. Prefixos utilizados

| Prefixo | Quando usar | Exemplo |
| --- | --- | --- |
| `feature/` | todo trabalho novo: funcionalidade, correção comum, documentação, refatoração e testes | `feature/batalha-turnos` |
| `release/` | preparar a versão final antes da tag | `release/1.0.0` |
| `hotfix/` | correção urgente depois de uma versão publicada | `hotfix/dano-negativo` |

O Git Flow não define `fix/`, `docs/`, `chore/` nem `test/`: esses trabalhos entram em `feature/`. O prefixo `release/` usa apenas a versão, sem descrição.

## 5. Fluxo de trabalho

**1. Criar a branch a partir da main local**

```bash
git switch main
git pull origin develop
git switch -c feature/batalha-turnos
```

**2. Fazer os commits**

Seguir o [`COMMIT_CONVENTION.md`](./COMMIT_CONVENTION.md): `tipo(tag): descrição`.

**3. Subir a nova branch**

```bash
git push -u origin feature/batalha-turnos
```

**4. Abrir o PR com destino à `develop`**

Base do PR: `develop` (nunca `main`). Título no padrão de commit, corpo com o item do checklist e como testar.

**5. Atualizar a main local**

```bash
git switch main
git pull origin develop
```

**6. Excluir a branch local e remota**

```bash
git branch -d feature/batalha-turnos
git push origin --delete feature/batalha-turnos
```

> A atualização (passo 5) vem antes da exclusão (passo 6) porque `git branch -d` exige que a main local já conheça o merge; caso contrário o Git recusa com "not fully merged". Nunca usar `-D` para contornar.

## 6. Exemplos

| Branch | Item |
| --- | --- |
| `feature/personagem-abstrata` | I1.1 |
| `feature/batalha-turnos` | I1.6 |
| `feature/tela-setup` | I1.9 |
| `feature/template-method` | I2.4 |
| `feature/foco-apos-atacar` | I2.9 |
| `feature/convencao-de-branches` | — |
| `release/1.0.0` | versão final |

## 7. Anti-exemplos

| Errado | Problema |
| --- | --- |
| `fix/foco-apos-atacar` | `fix/` não existe no Git Flow |
| `docs/convencao-de-branches` | `docs/` não existe no Git Flow |
| `chore/remove-gitkeep` | `chore/` não existe no Git Flow |
| `feature/mecanica-batalha` | tag de tema no nome |
| `Feature/Batalha` | maiúsculas |
| `feature/batalha_turnos` | underscore |
| `feature/mecânica-batalha` | acento |

## 8. As três camadas

| Camada | Vocabulário | Exemplo |
| --- | --- | --- |
| Branch | prefixo do Git Flow | `feature/batalha-turnos` |
| Commit | tipo + tag do tema | `feat(mecânica): adiciona batalha com turnos (I1.6)` |
| PR | título igual ao commit | `feat(mecânica): adiciona batalha com turnos (I1.6)` |

## 9. Regras gerais

- `main` e `develop` são protegidas: sem commit direto.
- PR sempre contra a `develop`; a `main` só recebe `release/`.
- Uma branch por item do checklist, com vida curta (1 a 2 dias).
- Sincronizar com a `develop` via **merge**, nunca rebase.
- PR precisa de pelo menos 1 aprovação da equipe.

## 10. Checklist rápido

- [ ] Nome segue `<prefixo>/<descricao>`, sem acento
- [ ] Branch criada a partir da main local atualizada
- [ ] Commits no padrão `tipo(tag): descrição`
- [ ] `npm run test` e `npm run build` verdes
- [ ] Push com `-u` e PR aberto contra a `develop`
- [ ] Após o merge: main local atualizada e branches local/remota deletadas
