import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import { Personagem } from '../src/dominio/personagens/personagem.ts'

class PersonagemTeste extends Personagem {
  calcularDano(_alvo: Personagem): number { return 5 }
}

describe('Personagem (I1.1)', () => {
  it('expõe os atributos por getters', () => {
    const p = new PersonagemTeste('Leo', 100, 12, 8)
    assert.strictEqual(p.nome, 'Leo')
    assert.strictEqual(p.vida, 100)      // vida inicial = vida máxima
    assert.strictEqual(p.vidaMaxima, 100)
    assert.strictEqual(p.ataque, 12)
    assert.strictEqual(p.defesa, 8)
  })
})