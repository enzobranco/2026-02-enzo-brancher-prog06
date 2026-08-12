///Exercício 1:


let nomes = ["Amapelson", "Conelson", "Poradelson", "Ziggelson", "Manobrelson"];
let idades = [17, 16, 15, 18, 17];
let notas = [10, 6, 7, 8, 10];


for (let i = 0; i < 5; i++ ){
    console.log("Nomes: " + nomes[i] + "   Idade: " + idades[i] + "   Notas: " + notas[i] );
}


var soma = function(idades){
    let cont = 0;
    while(cont < idades.length){
        console.log(idades[cont]+10);
        cont++;
    }


};

soma(idades);



let mult = (notas)=> {
    for (let i in notas){
        console.log((notas[i] * 2) / 5);
    }
};

mult(notas);



//Exercício 2:


var dobro = (numero) => {console.log(numero * 2)};
var par = function(numero){
    if (numero % 2 === 0) console.log(numero + " É par");
    else console.log(numero + " É impar");
}
dobro(10);
par(2);
par(7);
