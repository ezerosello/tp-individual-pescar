// ============================================================
// motor_turnos.js - Pick&Roll Reservas
// Módulo 2 · Motor en JavaScript
// ============================================================

// ------------------------------------------------------------
// REGLAS DE NEGOCIO (en lenguaje humano)
// ------------------------------------------------------------
// Regla 1 (disponibilidad): Un turno solo se confirma si el horario
//   elegido está disponible. Si no hay cupo, se avisa al cliente
//   y no se cobra nada.
//
// Regla 2 (cupón): Si el cliente tiene un cupón de descuento, se le
//   descuenta el 15% del precio del turno. Si no tiene cupón,
//   paga el precio completo.
// ------------------------------------------------------------

// ------------------------------------------------------------
// ESCENARIO A PROBAR: cambiar este número (1, 2 o 3) y ejecutar
//   1 = Estándar (sin cupón, horario disponible)
//   2 = VIP / Cupón (con cupón, horario disponible)
//   3 = Sin cupo (horario NO disponible)
// ------------------------------------------------------------
const ESCENARIO = 3;

// ------------------------------------------------------------
// VARIABLES FIJAS (no cambian entre reservas)
// ------------------------------------------------------------
const NOMBRE_NEGOCIO = "Pick&Roll Reservas";
const PRECIO_BASE = 15000;       // precio del turno (1h 30min)
const DESCUENTO_CUPON = 0.15;    // 15% de descuento

// ------------------------------------------------------------
// VARIABLES DE LA RESERVA (cambian según el cliente)
// ------------------------------------------------------------
let nombreCliente = "Juan Perez";
let mailCliente = "jperez@gmail.com";
let telefonoCliente = "1122334455";
let canchaSeleccionada = 3;
let fechaTurno = new Date(2026, 11, 20); // 11 es diciembre, 0 es enero
let horarioComienzo = "17:00";
let horarioFin = "18:30";
let horarioDisponible = true;
let cuponDescuento = false;
let precio = PRECIO_BASE;

// ------------------------------------------------------------
// CARGA DEL ESCENARIO (solo para las pruebas)
// ------------------------------------------------------------
if (ESCENARIO === 1) {
    // Estándar: sin cupón, horario libre
    nombreCliente = "Juan Perez";
    mailCliente = "jperez@gmail.com";
    telefonoCliente = "1122334455";
    cuponDescuento = false;
    horarioDisponible = true;
} else if (ESCENARIO === 2) {
    // VIP / Cupón: con cupón, horario libre
    nombreCliente = "Maria Gomez";
    mailCliente = "mgomez@gmail.com";
    telefonoCliente = "1155667788";
    cuponDescuento = true;
    horarioDisponible = true;
} else {
    // Sin cupo: el horario ya está ocupado
    nombreCliente = "Carlos Lopez";
    mailCliente = "clopez@gmail.com";
    telefonoCliente = "1199887766";
    cuponDescuento = false;
    horarioDisponible = false;
}

// ------------------------------------------------------------
// MOTOR DE TURNOS
// ------------------------------------------------------------
console.log(`=== ${NOMBRE_NEGOCIO} | Escenario ${ESCENARIO} ===`);

// Regla 1: ¿hay disponibilidad?
if (horarioDisponible) {

    // Regla 2: ¿tiene cupón?
    if (cuponDescuento) {
        precio = PRECIO_BASE - PRECIO_BASE * DESCUENTO_CUPON;
    } else {
        precio = PRECIO_BASE;
    }

    console.log(`Reserva confirmada para ${nombreCliente} (${mailCliente} / ${telefonoCliente})`);
    console.log(`Cancha ${canchaSeleccionada} - ${fechaTurno.toLocaleDateString("es-AR")} de ${horarioComienzo} a ${horarioFin}`);
    console.log(`Cupón aplicado: ${cuponDescuento ? "Sí (15% off)" : "No"}`);
    console.log(`Total a pagar: $${precio}`);

} else {
    console.log(`Lo sentimos ${nombreCliente}, la cancha ${canchaSeleccionada} no está disponible el ${fechaTurno.toLocaleDateString("es-AR")} de ${horarioComienzo} a ${horarioFin}.`);
    console.log("Por favor, elegí otro horario.");
}

// ------------------------------------------------------------
// PRUEBAS (resultados esperados)
// ------------------------------------------------------------
// Escenario 1 (Estándar):  total $15000
// Escenario 2 (VIP/Cupón): total $12750 (15000 - 15%)
// Escenario 3 (Sin cupo):  mensaje de "no disponible", sin precio