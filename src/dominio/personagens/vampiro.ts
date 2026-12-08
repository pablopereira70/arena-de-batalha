import { AtributoInvalidoError } from "../excecoes.ts";
import { Personagem, type GeradorAleatorio } from "./personagem.ts";

export const proporcao_cura_vampiro = 0.3;

export class Vampiro extends Personagem {
    private readonly _proporcaoCura: number;
    private _ultimaCura: number;

    constructor(nome: string, vidaMaxima: number, ataque: number, defesa: number, proporcaoCura: number = proporcao_cura_vampiro, aleatorio: GeradorAleatorio = Math.random) {
        super(nome, vidaMaxima, ataque, defesa, aleatorio);

        if (proporcaoCura < 0 || proporcaoCura > 1) {
            throw new AtributoInvalidoError("Proporção de cura inválida!");
        }

        this._proporcaoCura = proporcaoCura;
        this._ultimaCura = 0;
    }


    get proporcaoCura(): number {
        return this._proporcaoCura;
    }


    get ultimaCura(): number {
        return this._ultimaCura;
    }



    public receberDano(valorDano: number): void {
        super.receberDano(valorDano - this.defesa);
    }


    public override recuperarVida(valorCura: number): void{
        if(!(this instanceof Vampiro)){
            return;
        }
        super.recuperarVida(valorCura);
    }

    

    public override atacar(alvo: Personagem): void {
       
        this._ultimaCura = 0;

        const vidaAlvoAntes = alvo.vida;
        super.atacar(alvo);

        
        const danoCausado = Math.max(0, vidaAlvoAntes - alvo.vida);
        this._ultimaCura = Math.round(danoCausado * this._proporcaoCura);
        this.recuperarVida(this._ultimaCura);
    }


    public calcularDano(_alvo: Personagem): number {
        const variacao = this._aleatorio();
        return Math.round(this.ataque * (0.9 + variacao * 0.2));
    }
}