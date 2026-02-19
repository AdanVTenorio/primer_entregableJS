/* variables y Constantes */

let ingresosTotales = 0; // Mi ingreso total
let gastosTotales = 0; // Mis gastos
const ahorroPorcentaje = 0.20; // Mi meta  de ahorro mensualmente seria del 20%
const listaGastos = []; // Array para almacenar mis gastos

function calcularSaldo(ingresos, gastos) {
    return ingresos - gastos;
}

function Gasto(nombre, monto) {
    this.nombre = nombre;
    this.monto = monto;
}

const inputIngreso = document.getElementById("ingreso");
const inputNombreGasto = document.getElementById("nombreGasto");
const inputMontoGasto = document.getElementById("montoGasto");

const listaHTML = document.getElementById("listaGastos");
const resumenHTML = document.getElementById("resumen");

const btnIngreso = document.getElementById("btnIngreso");
const btnAgregar = document.getElementById("btnAgregar");
const btnLimpiar = document.getElementById("btnLimpiar");

btnIngreso.addEventListener("click", guardarIngreso);
btnAgregar.addEventListener("click", agregarGasto);
btnLimpiar.addEventListener("click", limpiarDatos);

function guardarIngreso() {
    ingresosTotales = Number(inputIngreso.value);
    localStorage.setItem("ingreso", ingresosTotales);
    mostrarResumen();
}

function agregarGasto() {
    const nombre = inputNombreGasto.value;
    const monto = Number(inputMontoGasto.value);

    if (nombre && monto > 0) {
        const gasto = new Gasto(nombre, monto);
        listaGastos.push(gasto);

        localStorage.setItem("gastos", JSON.stringify(listaGastos));

        inputNombreGasto.value = "";
        inputMontoGasto.value = "";

        mostrarGastos();
        mostrarResumen();
    }
}

function calcularGastosTotales() {
    return listaGastos.reduce((total, gasto) => total + gasto.monto, 0);
}

function mostrarGastos() {
    listaHTML.innerHTML = "";

    listaGastos.forEach(gasto => {
        listaHTML.innerHTML += `
            <li>${gasto.nombre} - $${gasto.monto}</li>
        `;
    });
}

function mostrarResumen() {
    gastosTotales = calcularGastosTotales();
    const saldo = calcularSaldo(ingresosTotales, gastosTotales);
    const meta = ingresosTotales * ahorroPorcentaje;

    resumenHTML.innerHTML = `
        Ingresos: $${ingresosTotales}<br>
        Gastos: $${gastosTotales}<br>
        Saldo: $${saldo}<br>
        Meta de ahorro (20%): $${meta}
    `;
}

function cargarDatos() {
    ingresosTotales = Number(localStorage.getItem("ingreso")) || 0;
    const gastosGuardados = JSON.parse(localStorage.getItem("gastos")) || [];

    listaGastos.push(...gastosGuardados);

    mostrarGastos();
    mostrarResumen();
}

function limpiarDatos() {
    localStorage.clear();
    ingresosTotales = 0;
    gastosTotales = 0;
    listaGastos.length = 0;

    mostrarGastos();
    mostrarResumen();
}

cargarDatos();

const btnCargarGastos = document.getElementById("btnCargarGastos");
btnCargarGastos.addEventListener("click", cargarGastosJSON);

async function cargarGastosJSON() {
    try {
        const response = await fetch("json/gastos.json");
        const datos = await response.json();

        datos.forEach(item => {
            listaGastos.push(new Gasto(item.nombre, item.monto));
        });

        localStorage.setItem("gastos", JSON.stringify(listaGastos));
        mostrarGastos();
        mostrarResumen();

        Swal.fire("Gastos cargados", "Se agregaron gastos frecuentes", "success");

    } catch (error) {
        Swal.fire("Error", "No se pudieron cargar los gastos", "error");
    }
}

//Cuando hay ingreso guardado, lo mostramos automáticamente.
function precargarFormulario() {
    inputIngreso.value = ingresosTotales || "";
}

precargarFormulario();

function agregarGasto() {
    const nombre = inputNombreGasto.value;
    const monto = Number(inputMontoGasto.value);

    if (!nombre || monto <= 0) {
        Swal.fire("Datos inválidos", "Completa todos los campos", "warning");
        return;
    }

    const gasto = new Gasto(nombre, monto);
    listaGastos.push(gasto);

    localStorage.setItem("gastos", JSON.stringify(listaGastos));

    inputNombreGasto.value = "";
    inputMontoGasto.value = "";

    mostrarGastos();
    mostrarResumen();
}

function mostrarResumen() {
    gastosTotales = calcularGastosTotales();
    const saldo = calcularSaldo(ingresosTotales, gastosTotales);
    const meta = ingresosTotales * ahorroPorcentaje;

    resumenHTML.innerHTML = `
        <strong>Ingresos:</strong> $${ingresosTotales}<br>
        <strong>Gastos:</strong> $${gastosTotales}<br>
        <strong>Saldo:</strong> $${saldo}<br>
        <strong>Meta ahorro:</strong> $${meta}<br>
        <strong>Estado:</strong> 
        <span style="color:${saldo >= meta ? 'orange' : 'red'}">
            ${saldo >= meta ? 'Meta cumplida' : 'Meta no alcanzada'}
        </span>
    `;
}

