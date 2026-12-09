import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import { Personagem } from '../src/dominio/personagens/personagem.ts'
import { NomeInvalidoError, AtributoInvalidoError } from '../src/dominio/excecoes.ts'


class PersonagemTeste extends Personagem {
    calcularDano(_alvo: Personagem): number {
        return 10
    }
}


describe('Validações do construtor', () => {
    it('deve lançar erro quando nome estiver vazio', () => {
        assert.throws(() => {
            new PersonagemTeste('', 100, 20, 10)
        }, NomeInvalidoError)
    })

    it('deve lançar erro quando nome tiver apenas espaços', () => {
        assert.throws(() => {
            new PersonagemTeste('  ', 100, 20, 10)
        }, NomeInvalidoError)
    })


    it ('deve lançar erro quando vida máxima for igual a 0', () => {
        assert.throws(() => {
            new PersonagemTeste('carlos', 0, 10, 15)
        }, (erro) => {
            if(erro instanceof AtributoInvalidoError){
                assert.strictEqual(erro.name, "AtributoInvalidoError");
                assert.strictEqual(erro.message, "Vida máxima inválida!");
                return true;
            }
            
            return false;
        })
    })


    it ('deve lançar erro quando vida máxima for menor que 0', () => {
        assert.throws(() => {
            new PersonagemTeste('carlos', -10, 10, 15)
        }, (erro) => {
            if(erro instanceof AtributoInvalidoError){
                assert.strictEqual(erro.name, "AtributoInvalidoError");
                assert.strictEqual(erro.message, "Vida máxima inválida!");
                return true;
            }
            
            return false;
        })
    })


    it ('deve lançar erro quando ataque for negativo', () => {
        assert.throws(() => {
            new PersonagemTeste('carlos', 100, -10, 15)
        }, (erro) => {
            if(erro instanceof AtributoInvalidoError){
                assert.strictEqual(erro.name, "AtributoInvalidoError");
                assert.strictEqual(erro.message, "Ataque inválido!");
                return true;
            }
            
            return false;
        })
    })


    it ('deve lançar erro quando defesa for negativa', () => {
        assert.throws(() => {
            new PersonagemTeste('carlos', 100, 10, -15)
        }, (erro) => {
            if(erro instanceof AtributoInvalidoError){
                assert.strictEqual(erro.name, "AtributoInvalidoError");
                assert.strictEqual(erro.message, "Defesa inválida!");
                return true;
            }
            
            return false;
        })
    })


    it('deve aceitar ataque igual a 0', () => {
        const p = new PersonagemTeste('carlos', 100, 0, 10);

    assert.strictEqual(p.ataque, 0);
    })

    it('deve aceitar defesa igual a 0', () => {
        const p = new PersonagemTeste('carlos', 100, 10, 0);

        assert.strictEqual(p.defesa, 0);
    })
})







