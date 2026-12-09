# Diagrama de Classes — Arena de Batalha
Estado atual do domínio:

- `I1.1` — `Personagem` (classe abstrata)
- `I1.3` — `estaVivo()`, `receberDano()` e `recuperarVida()` (protected)
- `I1.4` — `Guerreiro`
- `I2.1` — `Mago`
- `I2.4` — `atacar()` como template method (`prepararAtaque` + `calcularDano` abstrato)
- `I2.5` — `Jogo` (fachada)
- `I2.11` a `I2.22` — `BatalhaEquipe`, `BatalhaSolo`, `Arqueiro`, `Bárbaro` e `Vampiro`

```mermaid
classDiagram
    Personagem <|-- Guerreiro
    Personagem <|-- Mago
    Personagem <|-- Arqueiro
    Personagem <|-- Barbaro
    Personagem <|-- Vampiro
    Batalha <|-- BatalhaEquipe
    Batalha <|-- BatalhaSolo
    Jogo --> Personagem
    Jogo --> Batalha

    class Personagem {
        <<abstract>>
        -string _nome
        -number _vidaMaxima
        -number _vida
        -number _ataque
        -number _defesa
        #_aleatorio
        +string nome
        +number vida
        +number vidaMaxima
        +number ataque
        +number defesa
        +estaVivo() boolean
        +receberDano(valorDano) void
        #recuperarVida(valorCura) void
        +atacar(alvo) void
        #prepararAtaque() void
        +calcularDano(alvo) number
    }
    class Guerreiro {
        -number _bonusDefesa
        +number bonusDefesa
        +receberDano(valorDano) void
        +calcularDano(alvo) number
    }
    class Mago {
        -number _mana
        -number _manaMaxima
        -number _bonusAtaque
        +number mana
        +number manaMaxima
        +receberDano(valorDano) void
        +atacar(alvo) void
        #prepararAtaque() void
        +recuperarMana() void
        +calcularDano(alvo) number
    }
    class Arqueiro {
        -number _chanceCritico
        -boolean _ultimoAtaqueCritico
        +number chanceCritico
        +boolean ultimoAtaqueCritico
        +receberDano(valorDano) void
        +calcularDano(alvo) number
    }
    class Barbaro {
        -number _bonusAtaque
        +number bonusAtaque
        +receberDano(valorDano) void
        +calcularDano(alvo) number
    }
    class Vampiro {
        -number _proporcaoCura
        -number _ultimaCura
        +number proporcaoCura
        +number ultimaCura
        +receberDano(valorDano) void
        +recuperarVida(valorCura) void
        +atacar(alvo) void
        +calcularDano(alvo) number
    }
    class Batalha {
        -Personagem _jogador1
        #Personagem _jogador2
        #string _estado
        #Personagem _turnoAtual
        #Personagem _vencedor
        +Personagem jogador1
        +Personagem jogador2
        +string estado
        +Personagem turnoAtual
        +Personagem vencedor
        +Personagem[][] lados
        +atacar() void
        +passarTurno() void
        +batalhar() void
    }
    class BatalhaEquipe {
        -Personagem[] _timeA
        -Personagem[] _timeB
        -Personagem[] _ordem
        -number _indiceTurno
        -_aleatorio
        +Personagem[][] lados
        +atacar() void
        +passarTurno() void
        +batalhar() void
    }
    class BatalhaSolo {
        -number _vitorias
        -_aleatorio
        +number vitorias
        +atacar() void
        +batalhar() void
    }
    class Jogo {
        -Personagem[] _personagens
        -string _modoDeJogo
        -number _qtdeJogadores
        +number qtdeJogadores
        +string modoDeJogo
        +Personagem[] personagens
        +criarPersonagem(nome, classe) void
        +contarPersonagens() number
        +iniciarBatalha() Batalha
    }
```

Regras: o domínio não importa a UI; atributos privados usam `_nomeAtributo`; exceções estendem `Error` e definem `name`.


