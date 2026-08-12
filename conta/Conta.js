export class Conta{
    constructor(pessoa){
        this.pessoa = pessoa;
        this.saldo = 0;
        this.pessoa.verificar_idade(this,idade);
    }

    depositar(valor){
        this.saldo += valor;
    }
    
    sacar(valor){
        if (valor>this.saldo){
            throw "Saldo insuficiente.";
        }
        this.saldo -= valor;
    }

    transferir(c2, valor){
        if (valor>this.saldo){
            throw "Saldo insuficiente.";
        }
        this.sacar(valor);
        c2.depositar(valor);
    }
}