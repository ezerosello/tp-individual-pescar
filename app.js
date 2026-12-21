// ============================================================
// app.js - Pick&Roll Reservas
// Lógica principal: cobro de una reserva en caja
// ============================================================

// ------------------------------------------------------------
// DATOS FIJOS DEL NEGOCIO
// ------------------------------------------------------------
const NOMBRE_EMPRESA = "Pick&Roll Reservas";

// Precios de los turnos según su duración
const PRECIO_TURNO_1_HORA = 10000;
const PRECIO_TURNO_90_MIN = 15000;
const PRECIO_TURNO_2_HORAS = 20000;

// ------------------------------------------------------------
// DATOS DE LA RESERVA (simulan lo que se carga en caja)
// Opciones de servicioElegido: "1 hora", "90 minutos", "2 horas"
// ------------------------------------------------------------
let cliente = "Juan Perez";
let canchaSeleccionada = 3;
let servicioElegido = "90 minutos";
let dineroIngresado = 20000;

let precioServicio = 0;     // se completa según el servicio elegido
let servicioValido = true;  // pasa a false si el servicio no existe

// ------------------------------------------------------------
// PASO 1: identificar el servicio y su precio
// ------------------------------------------------------------
console.log(`=== ${NOMBRE_EMPRESA} ===`);

if (servicioElegido === "1 hora") {
    precioServicio = PRECIO_TURNO_1_HORA;
} else if (servicioElegido === "90 minutos") {
    precioServicio = PRECIO_TURNO_90_MIN;
} else if (servicioElegido === "2 horas") {
    precioServicio = PRECIO_TURNO_2_HORAS;
} else {
    // El servicio no existe en el catálogo
    servicioValido = false;
    console.log(`Error: el servicio "${servicioElegido}" no existe.`);
    console.log("Servicios disponibles: 1 hora, 90 minutos, 2 horas.");
}

// ------------------------------------------------------------
// PASO 2: verificar si el dinero alcanza (solo si el servicio existe)
// ------------------------------------------------------------
if (servicioValido) {
    if (dineroIngresado >= precioServicio) {
        // El dinero alcanza: se calcula el vuelto
        let vuelto = dineroIngresado - precioServicio;
        console.log(`Reserva confirmada para ${cliente}.`);
        console.log(`Cancha ${canchaSeleccionada} - turno de ${servicioElegido}.`);
        console.log(`Precio: $${precioServicio} | Pagó: $${dineroIngresado} | Vuelto: $${vuelto}`);
    } else {
        // El dinero no alcanza: se informa cuánto falta
        let dineroFaltante = precioServicio - dineroIngresado;
        console.log(`Atención ${cliente}: el dinero no alcanza.`);
        console.log(`Precio: $${precioServicio} | Pagó: $${dineroIngresado} | Faltan: $${dineroFaltante}`);
    }
}

// ------------------------------------------------------------
// PRUEBAS SUGERIDAS (cambiar servicioElegido y dineroIngresado)
// ------------------------------------------------------------
// "90 minutos" con $20000 -> confirmada, vuelto $5000
// "2 horas"    con $15000 -> faltan $5000
// "3 horas"    con $20000 -> error: el servicio no existe
