let carro = {
    cor:"Branco",
    modelo:"UP",
    motor:"1.0 Turbo",
    motoristas:["Ziggelson", "Poradelson"],
    potencia_combustivel:{
        gasolina:"130cv",
        alcool: "135cv"
    }
}

carro.portas = 2;
console.log(carro.cor+" | "+carro.modelo+" | "+carro.motor+" | "+carro.portas+ " | "
    +carro.motoristas[0]+ " | "+carro.motoristas[1]+ " | "+carro.potencia_combustivel.gasolina+ " | "+carro.potencia_combustivel.alcool);