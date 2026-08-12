export class Pessoa{
    constructor(nome, idade, telefone){
        this.nome = nome;
        this.idade = idade;
        this.telefone = telefone;
        this.verificar_idade();
    }
    verificar_idade(idade) {
        if (this.pessoa.idade<18){
            console.log(this.nome + " não tem idade insuficiente para abrir conta")
            return false;
        }
        else{
            return true;
        }
        
    }
    
}