import { describe, it } from 'node:test'
import assert from 'node:assert/strict'

describe('Exemplo de teste', () => {
  it('deve passar um teste básico', () => {
    assert.strictEqual(1 + 1, 2)
  })
})