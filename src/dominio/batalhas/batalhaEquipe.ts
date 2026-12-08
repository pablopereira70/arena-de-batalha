import { Personagem, type GeradorAleatorio } from "../personagens/personagem.ts";
import { Batalha } from "./batalha.ts";
import { BatalhaEncerradaError, BatalhaSemVencedorError, ParticipanteInvalidoError } from "../excecoes.ts";

export class BatalhaEquipe extends Batalha {
    private _timeA: Personagem[];
    private _timeB: Personagem[];
    private _ordem: Personagem[];
    private _indiceTurno: number;
    private readonly _aleatorio: GeradorAleatorio;

    constructor(
        jogador1: Personagem,
        jogador2: Personagem,
        jogador3: Personagem,
        jogador4: Personagem,
        aleatorio: GeradorAleatorio = Math.random
    ) {
        super(jogador1, jogador2);

        const todos = [jogador1, jogador2, jogador3, jogador4];

        if (new Set(todos).size !== todos.length) {
            throw new ParticipanteInvalidoError("jogadores idênticos!");
        }

        if (todos.some((p) => !p.estaVivo())) {
            throw new ParticipanteInvalidoError("jogador morto!");
        }

        this._timeA = [jogador1, jogador2];
        this._timeB = [jogador3, jogador4];
        this._ordem = [jogador1, jogador2, jogador3, jogador4];
        this._indiceTurno = 0;
        this._turnoAtual = jogador1;
        this._aleatorio = aleatorio;
    }


    override get lados(): Personagem[][]{
        return [this._timeA, this._timeB];
    }


    public override atacar(): void {
        if (this._estado === "encerrada") {
            throw new BatalhaEncerradaError("batalha encerrada!");
        }

        const atacante = this._turnoAtual;
        const inimigos = this._timeA.includes(atacante) ? this._timeB : this._timeA;
        const vivos = inimigos.filter((p) => p.estaVivo());

        if (vivos.length > 0) {
            const indice = Math.floor(this._aleatorio() * vivos.length);
            atacante.atacar(vivos[indice]);
        }

        if (!this._timeA.some((p) => p.estaVivo())) {
            this._vencedor = this._timeB.find((p) => p.estaVivo()) ?? this._timeB[0];
            this._estado = "encerrada";
            return;
        }

        if (!this._timeB.some((p) => p.estaVivo())) {
            this._vencedor = this._timeA.find((p) => p.estaVivo()) ?? this._timeA[0];
            this._estado = "encerrada";
            return;
        }

        this.avancarTurno();
    }


    public override passarTurno(): void {
        if (this._estado === "encerrada") {
            throw new BatalhaEncerradaError("batalha encerrada!");
        }

        this.avancarTurno();
    }


    public override batalhar(): void {
        if (this._estado === "encerrada") {
            throw new BatalhaEncerradaError("batalha encerrada!");
        }

        while (this._estado === "em andamento") {
            const vidaAntes = this.vidaTotal();
            this.atacar();

            if (this.estado === "em andamento" && this.vidaTotal() === vidaAntes) {
                throw new BatalhaSemVencedorError("nenhum participante causou dano!");
            }
        }
    }


    private vidaTotal(): number {
        return this._ordem.reduce((total, p) => total + p.vida, 0);
    }


    private avancarTurno(): void {
        for (let passo = 1; passo <= this._ordem.length; passo++) {
            const indice = (this._indiceTurno + passo) % this._ordem.length;
            if (this._ordem[indice].estaVivo()) {
                this._indiceTurno = indice;
                this._turnoAtual = this._ordem[indice];
                return;
            }
        }
    }
}
