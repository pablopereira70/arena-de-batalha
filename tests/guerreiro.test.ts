import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import { Personagem } from '../src/dominio/personagens/personagem.ts'
import { Guerreiro } from '../src/dominio/personagens/guerreiro.ts'

describe('Guerreiro (I1.4)', () => {
  it('herda os getters de Personagem', () => {
    const g = new Guerreiro(5, 'Leo', 100, 12, 8)

    assert.ok(g instanceof Personagem)
    assert.strictEqual(g.nome, 'Leo')
    assert.strictEqual(g.vida, 100)
    assert.strictEqual(g.vidaMaxima, 100)
    assert.strictEqual(g.ataque, 12)
    assert.strictEqual(g.defesa, 8)
  })

  it('calcula dano determinístico com RNG injetado', () => {
    const alvo = new Guerreiro(5, 'Alvo', 100, 10, 5)
    const g = new Guerreiro(5, 'Leo', 100, 12, 8, () => 0.5)

    assert.strictEqual(g.calcularDano(alvo), 12)
  })

  it('usa os extremos do gerador injetado', () => {
  const alvo = new Guerreiro(5, 'Alvo', 100, 10, 5)
  const minimo = new Guerreiro(5, 'Min', 100, 100, 0, () => 0)
  const maximo = new Guerreiro(5, 'Max', 100, 100, 0, () => 1)

  assert.strictEqual(minimo.calcularDano(alvo), 90)
  assert.strictEqual(maximo.calcularDano(alvo), 110)
})
})