export abstract class Personagem{
    private _nome:string
    private _vidaMaxima:number
    private _vida:number
    private _ataque:number
    private _defesa:number


    constructor(nome:string, vidaMaxima:number, ataque:number, defesa:number ){
        this._ataque = ataque
        this._defesa = defesa
        this._nome = nome
        this._vida=vidaMaxima
        this._vidaMaxima = vidaMaxima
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


    abstract calcularDano(alvo:Personagem):number

}
