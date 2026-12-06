import { Personagem } from '../src/dominio/personagens/personagem.ts'

// Personagem é abstrata: instanciar é erro de compilação (I1.1)
// @ts-expect-error - classe abstrata não pode ser instanciada
new Personagem('X', 100, 12, 8)