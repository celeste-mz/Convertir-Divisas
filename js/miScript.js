class Convertidor{
    constructor(){
        this.tasas = {
            USD: 18.5,
            EUR: 20.1,
            JPY: 0.12,
            GBP: 23.4
        };
    }

    convertir(pesos, tipo){
        const resultado = pesos / this.tasas[tipo];
        return resultado.toFixed(2);
    }

    generarResultado(pesos, tipo){
        const cantidad = this.convertir(pesos, tipo);
        const simbolos = {USD:"$", EUR:"€", JPY:"¥", GBP:"£"};
        return `$${pesos} MXN = ${simbolos[tipo]}${cantidad} ${tipo}`;
    }
}

//Escuchar evento del formulario
document.getElementById("forma").addEventListener("submit", function(e){
    e.preventDefault();

    const pesos = parseFloat(document.getElementById("pesos").value);
    const tipo = document.getElementById("moneda").value;

    const objConvertidor = new Convertidor();
    document.getElementById("resultado").innerHTML = objConvertidor.generarResultado(pesos, tipo);
});