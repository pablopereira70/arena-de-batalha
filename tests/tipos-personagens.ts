import { Personagem } from '../src/dominio/personagens/personagem.ts'

// Personagem é abstrata: instanciar é erro de compilação (I1.1)
// @ts-expect-error - classe abstrata não pode ser instanciada
new Personagem('X', 100, 12, 8)

import { Arqueiro } from '../src/dominio/personagens/arqueiro.ts'
import { Guerreiro } from '../src/dominio/personagens/guerreiro.ts'
import { Vampiro } from '../src/dominio/personagens/vampiro.ts'

// recuperarVida só é público no Vampiro (I2.18): nas outras classes é protected na base
new Vampiro('Drácula', 95, 25, 3).recuperarVida(10)

// @ts-expect-error - Arqueiro não sobrescreve recuperarVida como public
new Arqueiro('Robin', 85, 30, 4).recuperarVida(10)

// @ts-expect-error - Guerreiro não sobrescreve recuperarVida como public
new Guerreiro(5, 'Thor', 100, 25, 5).recuperarVida(10)