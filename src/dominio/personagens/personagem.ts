// Classe base para todos os personagens

public estaVivo(): boolean{
        return this.vida > 0;
    }
    
public receberDano(valor: number): void{
        if(valor <=0 || !this.estaVivo()){
            return;
        }
        this._vida -=valor;
        
        if(this._vida <0){
            this._vida = 0;
        }
}
