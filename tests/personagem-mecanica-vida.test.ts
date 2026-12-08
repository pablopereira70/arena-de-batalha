import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import { Personagem } from '../src/dominio/personagens/personagem.ts'

class PersonagemTeste extends Personagem {
    calcularDano(_alvo: Personagem): number {
        return 10
    }


    public override recuperarVida(valorCura: number): void {
        super.recuperarVida(valorCura)
    }
    
}




describe('Método estaVivo()', () => {
    it('deve retornar true quando o personagem tiver vida', () => {
        const personagem = new PersonagemTeste('Guerreiro', 100, 20, 10)

        assert.strictEqual(personagem.estaVivo(), true)
    })


    it('deve retornar false quando o personagem estiver sem vida', () => {
    const personagem = new PersonagemTeste('Guerreiro', 100, 20, 10)
    personagem.receberDano(100)

    assert.strictEqual(personagem.estaVivo(), false)
})
})

describe('Método receberDano()', () => {
    it('deve reduzir a vida do personagem ao receber dano', () => {
        const personagem = new PersonagemTeste('Guerreiro', 100, 20, 10)

        personagem.receberDano(30)

        assert.strictEqual(personagem.vida, 70)
    })


    it('não deve reduzir a vida com dano negativo', () => {
        const personagem = new PersonagemTeste('Guerreiro', 100, 20, 10)

        personagem.receberDano(-20)

        assert.strictEqual(personagem.vida, 100)
    })


    it('não deve deixar a vida ficar negativa', () => {
        const personagem = new PersonagemTeste('Guerreiro', 20, 20, 10)

        personagem.receberDano(50)

        assert.strictEqual(personagem.vida, 0)
    })


    it('não deve receber dano quando estiver morto', () => {
        const personagem = new PersonagemTeste('Guerreiro', 100, 20, 10)
        
        personagem.receberDano(100)
        personagem.receberDano(30)

        assert.strictEqual(personagem.vida, 0)
    })
})


describe('Método recuperarVida()', () => {
    it('deve recuperar a vida respeitando a vida máxima', () => {
        const personagem = new PersonagemTeste('Guerreiro', 100, 20, 10)

        personagem.receberDano(30)
        personagem.recuperarVida(20)
        assert.strictEqual(personagem.vida, 90)

        personagem.recuperarVida(20)
        assert.strictEqual(personagem.vida, 100)
    })

    it('não deve curar personagem morto', () => {
        const personagem = new PersonagemTeste('Guerreiro', 100, 20, 10)

        personagem.receberDano(100)
        personagem.recuperarVida(50)

        assert.strictEqual(personagem.vida, 0)
    })

    it('não deve curar com valor negativo ou zero', () => {
        const personagem = new PersonagemTeste('Guerreiro', 100, 20, 10)

        personagem.receberDano(30)
        personagem.recuperarVida(-10)
        personagem.recuperarVida(0)

        assert.strictEqual(personagem.vida, 70)
    })
})