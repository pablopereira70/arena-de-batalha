import { describe, it } from 'node:test';
import assert from 'node:assert/strict';

import { Batalha } from '../src/dominio/batalhas/batalha.ts';
import { Guerreiro } from '../src/dominio/personagens/guerreiro.ts';
import { ParticipanteInvalidoError } from '../src/dominio/excecoes.ts';

describe('Batalha', () => {

    it('deve criar uma batalha com dois personagens vivos', () => {
        const jogador1 = new Guerreiro(5, 'Thor', 100, 30, 10);
        const jogador2 = new Guerreiro(5, 'Loki', 100, 25, 10);

        const batalha = new Batalha(jogador1, jogador2);

        assert.strictEqual(batalha.jogador1, jogador1);
        assert.strictEqual(batalha.jogador2, jogador2);
        assert.strictEqual(batalha.estado, 'em andamento');
        assert.strictEqual(batalha.turnoAtual, jogador1);
        assert.strictEqual(batalha.vencedor, null);
    });

    it('deve lançar erro quando os participantes forem o mesmo personagem', () => {
        const jogador = new Guerreiro(5, 'Thor', 100, 30, 10);

        assert.throws(() => {
            new Batalha(jogador, jogador);
        }, ParticipanteInvalidoError);
    });

    it('deve lançar erro quando um participante estiver morto', () => {
        const jogador1 = new Guerreiro(5, 'Thor', 100, 30, 10);
        const jogador2 = new Guerreiro(5, 'Loki', 100, 25, 10);

        jogador2.receberDano(200);

        assert.throws(() => {
            new Batalha(jogador1, jogador2);
        }, ParticipanteInvalidoError);
    });

});