# Diagrama de Classes — Arena de Batalha
Estado atual do domínio:

- `I1.1` — `Personagem` (classe abstrata) 
- `I1.3` - `Métodos estaVivo() e receberDano()`
- `I1.4` — `Guerreiro`
- `I2.1` — `Mago`
- `I2.4` — `atacar()` como template method
- `I2.5` — `Jogo` (fachada)

```mermaid
classDiagram
    Personagem <|-- Guerreiro
    class Personagem {
        <<abstract>>
        -string _nome
        -number _vidaMaxima
        -number _vida
        -number _ataque
        -number _defesa
        +string nome
        +number vida
        +number vidaMaxima
        +number ataque
        +number defesa
        +calcularDano(alvo:Personagem) number
        +estaVivo() boolean
        +receberDano(valorDano: number) void
    }
    class Guerreiro{
        +calcularDano(alvo) number
    }
```


Regras: o domínio não importa a UI; atributos privados usam `_nomeAtributo`; exceções estendem `Error` e definem `name`.


