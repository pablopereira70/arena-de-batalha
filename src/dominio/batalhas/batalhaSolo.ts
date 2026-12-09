import { Personagem, type GeradorAleatorio } from "../personagens/personagem.ts";
import { Guerreiro } from "../personagens/guerreiro.ts";
import { Mago } from "../personagens/mago.ts";
import { Arqueiro } from "../personagens/arqueiro.ts";
import { Vampiro } from "../personagens/vampiro.ts";
import { Barbaro } from "../personagens/barbaro.ts";
import { Batalha } from "./batalha.ts";
import { BatalhaEncerradaError, BatalhaSemVencedorError } from "../excecoes.ts";

const classesDeOponentes = ["Guerreiro", "Mago", "Arqueiro", "Vampiro", "Barbaro"];

const nomesPorClasse: Record<string, string[]> = {
    Guerreiro: ["Ogro", "Goblin", "Troll"],
    Mago: ["Bruxo", "Feiticeiro", "Xamã"],
    Arqueiro: ["Caçador", "Batedor", "Atirador"],
    Vampiro: ["Morcego", "Sanguessuga", "Nosferatu"],
    Barbaro: ["Bruto", "Selvagem", "Berserker"],
};

export class BatalhaSolo extends Batalha {
    private _vitorias: number;
    private readonly _aleatorio: GeradorAleatorio;

    constructor(jogador: Personagem, aleatorio: GeradorAleatorio = Math.random) {
        super(jogador, BatalhaSolo.gerarOponente(aleatorio, 0));
        this._vitorias = 0;
        this._aleatorio = aleatorio;
    }


    get vitorias(): number {
        return this._vitorias;
    }


    public override atacar(): void {
        if (this._estado === "encerrada") {
            throw new BatalhaEncerradaError("batalha encerrada!");
        }

        const jogador = this.jogador1;

        if (this._turnoAtual === jogador) {
            jogador.atacar(this._jogador2);

            if (!this._jogador2.estaVivo()) {
                this._vitorias++;
                this._jogador2 = BatalhaSolo.gerarOponente(this._aleatorio, this._vitorias);
                this._turnoAtual = jogador;
                return;
            }

            this._turnoAtual = this._jogador2;
            return;
        }

        this._jogador2.atacar(jogador);

        if (!jogador.estaVivo()) {
            this._vencedor = this._jogador2;
            this._estado = "encerrada";
            return;
        }

        this._turnoAtual = jogador;
    }


    public override batalhar(): void {
        if (this._estado === "encerrada") {
            throw new BatalhaEncerradaError("batalha encerrada!");
        }

        while (this._estado === "em andamento") {
            const vidaAntes = this.jogador1.vida + this._jogador2.vida;
            this.atacar();

            if (this.estado === "em andamento" && this.jogador1.vida + this._jogador2.vida === vidaAntes) {
                throw new BatalhaSemVencedorError("nenhum participante causou dano!");
            }
        }
    }


    private static gerarOponente(aleatorio: GeradorAleatorio, vitorias: number): Personagem {
        const indiceClasse = Math.floor(aleatorio() * classesDeOponentes.length);
        const classe = classesDeOponentes[indiceClasse];
        const nomes = nomesPorClasse[classe];
        const nome = nomes[Math.floor(aleatorio() * nomes.length)];

        const vidaMaxima = 50 + Math.floor(aleatorio() * 20) + vitorias * 30;
        const ataque = 8 + Math.floor(aleatorio() * 8) + vitorias * 3;
        const defesa = Math.floor(aleatorio() * 2);

        if (classe === "Mago") {
            return new Mago(nome, vidaMaxima, ataque, defesa, 40 + vitorias * 5, aleatorio);
        }

        if (classe === "Arqueiro") {
            return new Arqueiro(nome, vidaMaxima, ataque, defesa, undefined, aleatorio);
        }

        if (classe === "Vampiro") {
            return new Vampiro(nome, vidaMaxima, ataque, defesa, undefined, aleatorio);
        }

        if (classe === "Barbaro") {
            return new Barbaro(nome, vidaMaxima, ataque, defesa, aleatorio);
        }

        return new Guerreiro(Math.floor(vitorias / 2), nome, vidaMaxima, ataque, defesa, aleatorio);
    }
}
