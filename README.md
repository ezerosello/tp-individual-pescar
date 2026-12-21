# Pick&Roll Reservas

Trabajo práctico individual: una plataforma simple e intuitiva para reservar turnos en una cancha de básquet.

## El producto

- **Rubro:** reserva de canchas de básquet.
- **Cliente ideal:** personas de cualquier edad que quieran jugar al básquet y necesiten organizar sus horarios de juego de forma clara.
- **Servicios iniciales:**
  1. Ver qué turnos están disponibles y cuáles están ocupados.
  2. Reservar horarios en bloques de 1 hora como mínimo (después, de a 30 minutos).
  3. Ver el precio de cada turno.

El detalle completo está en [Definición del producto y modelo de negocio.pdf](<Definición del producto y modelo de negocio.pdf>).

## Contenido del repositorio

| Archivo | Descripción |
|---|---|
| [motor_turnos.js](motor_turnos.js) | Módulo 2: motor de turnos en JavaScript que aplica las reglas de negocio. |
| `Definición del producto y modelo de negocio.pdf` | Ficha del producto, cliente ideal y catálogo de servicios. |

## Motor de turnos (Módulo 2)

### Reglas de negocio

1. **Disponibilidad:** un turno solo se confirma si el horario elegido está libre. Si no hay cupo, se le avisa al cliente y no se le cobra nada.
2. **Cupón:** si el cliente tiene un cupón de descuento, se le descuenta el 15% del precio. Si no tiene, paga el precio completo.

### Valores fijos

| Constante | Valor | Significado |
|---|---|---|
| `PRECIO_BASE` | `15000` | Precio de un turno de 1 h 30 min |
| `DESCUENTO_CUPON` | `0.15` | Descuento del cupón (15%) |

### Cómo ejecutarlo

Hace falta tener [Node.js](https://nodejs.org/) instalado.

```bash
node motor_turnos.js
```

Para probar otro caso, cambiá el valor de `ESCENARIO` (1, 2 o 3) al principio de [motor_turnos.js](motor_turnos.js) y volvé a ejecutarlo.

### Escenarios de prueba

| Escenario | Cliente | Cupón | Horario libre | Resultado esperado |
|---|---|---|---|---|
| 1 · Estándar | Juan Perez | No | Sí | Reserva confirmada, total **$15000** |
| 2 · VIP / Cupón | Maria Gomez | Sí | Sí | Reserva confirmada, total **$12750** (15000 − 15%) |
| 3 · Sin cupo | Carlos Lopez | No | No | Mensaje de "no disponible", sin cobro |

Ejemplo de salida (escenario 3):

```
=== Pick&Roll Reservas | Escenario 3 ===
Lo sentimos Carlos Lopez, la cancha 3 no está disponible el 20/12/2026 de 17:00 a 18:30.
Por favor, elegí otro horario.
```
