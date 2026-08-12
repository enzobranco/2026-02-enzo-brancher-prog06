import {Conta} from "./Conta.js";
import {Pessoa} from "./Pessoa.js";

let p1 = new Pessoa("Ziggelson", 17, "4995555-0000")
let p2 = new Pessoa("Jair Bolsonarinelson", 71, "1895555-0000")
try{
    let c1 = new Conta(p1);
    c1.depositar(2);
}catch (error){
    console.error(error);
}
try{
    let c2 = new Conta(p2);

    c2.depositar(5000);
    c2.transferir(c1, 1500);

    console.log("Titular: "+ c1.pessoa.nome + " | Saldo: " + c1.saldo);
    console.log("Titular: "+ c2.pessoa.nome + " | Saldo: " + c2.saldo);
}catch (error){
    console.error(error);
}

c2.transferir(c1, 1500);


console.log(c2.pessoa.idade);
