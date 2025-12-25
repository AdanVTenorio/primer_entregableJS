/* variables y Constantes */

let ingresosTotales = 0; // Mi ingreso total
let gastosTotales = 0; // Mis gastos
const ahorroPorcentaje = 0.20; // Mi meta  de ahorro mensualmente seria del 20%
const listaGastos = []; // Array para almacenar mis gastos
console.log("*****Control de Finanzas Personales*****");
console.log("===GASTOS===")
/* Funciones*/

//solicita ingresar el ingreso mensual 
function solicitarIngreso() {
    let ingreso = parseFloat(prompt("Cuál es tu ingreso total este mes?"));
    return ingreso;
}

/* Con esta funcion para calcular mi saldo */
function calcularSaldo(ingresos, gastos) {
    return ingresos - gastos;
}

/*va mostrando resultados por consola*/
function mostrarResumen(saldo, meta) {
    console.log("===RESUMEN TOTAL===");
    console.log("Ingresos totales: $" + ingresosTotales);
    console.log("Gastos totales: $" + gastosTotales);
    console.log("Saldo restante: $" + saldo);
    console.log(" \n")
    if (saldo >= meta) {
        alert("Has cumplido tu meta de ahorro de $" + meta);
    } else if (saldo > 0) {
        alert("No alcanzaste tu meta de ahorro");
    } else {
        alert("Tus gastos han superado tus ingreso");
    }
}

/* Usando las funciones */

ingresosTotales = solicitarIngreso();
let metaAhorro = ingresosTotales * ahorroPorcentaje;
let continuar = confirm("Tuviste algun gasto que quieras registrar?");

/* ciclo para agregar los gastos */
while (continuar) {
    let nombreGasto = prompt("En que gastaste?");
    let montoGasto = parseFloat(prompt("Cuanto gastaste en " + nombreGasto +
        "?"));
    /* usando !isNaN para verificar si el valor ingrsado es un numero y que sea un numero mayor a 0 */
    if (!isNaN(montoGasto) && montoGasto > 0) {
        gastosTotales = gastosTotales + montoGasto; // aqui se acumulan los gastos
        listaGastos.push(montoGasto); //se agrega el gasto al array
        console.log("Gasto registrado: " + nombreGasto + " por $" + montoGasto);//muestra el gasto en consola
    } else {
        alert("Monto no válido");// si ingresas texto  numeros negativos 
    }
    //si ingresas un texto, un numero negativo  o el espacio vacio
    continuar = confirm("Deseas agregar otro gasto?");
}

/* resultado final */
let saldoFinal = calcularSaldo(ingresosTotales, gastosTotales);
mostrarResumen(saldoFinal, metaAhorro);

/* se muestra la meta de ahorro en consola */
console.log("===META DE AHORRO===");
console.log("Lograste tu meta de ahorro de:  " + metaAhorro);


