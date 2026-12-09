import { AtributoInvalidoError, NomeInvalidoError } from "../excecoes.ts"

export type GeradorAleatorio = () => number


export abstract class Personagem{
    private _nome:string
    private _vidaMaxima:number
    private _vida:number
    private _ataque:number
    private _defesa:number
    protected readonly _aleatorio: GeradorAleatorio;



    constructor(nome:string, vidaMaxima:number, ataque:number, defesa:number,aleatorio: GeradorAleatorio = Math.random){
        if(nome.trim() === ""){
            throw new NomeInvalidoError();
        }

        
        if(vidaMaxima <= 0){
            throw new AtributoInvalidoError("Vida máxima inválida!");
        }
        

        if (ataque < 0){
            throw new AtributoInvalidoError("Ataque inválido!");
        }

        
        if(defesa < 0){
            throw new AtributoInvalidoError("Defesa inválida!");
        }


        this._ataque = ataque
        this._defesa = defesa
        this._nome = nome
        this._vida=vidaMaxima
        this._vidaMaxima = vidaMaxima
        this._aleatorio = aleatorio
    }


    get nome():string{
        return this._nome
    }


    get vida():number{
        return this._vida
    }


    get vidaMaxima():number{
        return this._vidaMaxima
    }


    get ataque():number{
        return this._ataque
    }


    get defesa():number{
        return this._defesa
    }


    public estaVivo(): boolean{
        return this.vida > 0;
    }

    
    public receberDano(valorDano: number): void{
        if(valorDano <=0 || !this.estaVivo()){
            return;
        }
        this._vida -=valorDano;
            
        if(this._vida <0){
            this._vida = 0;
        }
    }


    protected recuperarVida(valorCura: number): void{
        if(valorCura <= 0 || !this.estaVivo()){
            return;
        }
        this._vida = Math.min(this._vidaMaxima, this._vida + valorCura);
    }

    

    public atacar(alvo:Personagem): void{
        if(this.estaVivo()){
            this.prepararAtaque();
            alvo.receberDano(this.calcularDano(alvo))
        }
    }


    protected prepararAtaque(): void {
    }
    

    abstract calcularDano(alvo:Personagem):number

}



