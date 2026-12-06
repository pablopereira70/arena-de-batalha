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
