---
title: Ashtanga Yoga Costa
summary: 'Plataforma en producción para una escuela de yoga en Maitencillo: reservas, planes, pagos con Mercado Pago y paneles para alumnos, profesoras y administración.'
category: fullstack
year: 2026
featured: true
order: 2
stack: [React 19, TypeScript, Cloudflare Workers, Hono, Cloudflare D1, Mercado Pago, Google OAuth, Vitest]
flow:
  - label: Celular
    detail: app web en React
  - label: API en Cloudflare Workers
    detail: Hono + Zod · permisos por rol
  - label: Base de datos D1
    detail: cupos y créditos en una transacción
  - label: Mercado Pago
    detail: el plan se activa con un webhook firmado
  - label: Correos y tareas por hora
    detail: confirmaciones, recordatorios y vencimientos
metrics:
  - { label: Tests automatizados, value: '48' }
  - { label: Costo fijo de infraestructura, value: 'US$0' }
demo: https://ashtangayogacosta.com/
cover: ../../assets/projects/ashtanga-yoga-costa.png
coverAlt: Portada del sitio de Ashtanga Yoga Costa, con una clase de yoga y los botones para ver planes y reservar.
context: Diseño y desarrollo de punta a punta
---

## Problema

Una escuela de yoga con clases presenciales y online necesita mucho más que una página informativa. Tiene que mostrar el horario, vender planes con distintas reglas, controlar los cupos de cada clase y saber cuántas clases le quedan a cada persona. Y casi todo pasa desde el celular, muchas veces a partir de un enlace en Instagram.

## Qué hice

- **Sitio público:** la escuela, los estilos de clase, el horario y los planes.
- **Alumnos:** entran con Google o con un enlace al correo, sin contraseña. Compran un plan, reservan y cancelan hasta una hora antes de la clase.
- **Profesoras y administración:** cada rol tiene su propio panel, con permisos que se verifican en el servidor.
- **Pagos:** Mercado Pago o transferencia bancaria.
- **Correos automáticos:** bienvenida, compra, reserva y recordatorio de clase.

## Arquitectura y stack

La aplicación en **React** y la API en **Hono** se publican juntas en un solo **Cloudflare Worker**, con **D1** (SQLite) como base de datos. Al compartir origen se evitan problemas de cookies en Safari y se ahorran llamadas en redes móviles.

Está diseñada para operar dentro de las cuotas gratuitas de Cloudflare. El costo que queda es la comisión de Mercado Pago por cada venta.

## Decisiones técnicas

- **Nunca se vende un cupo de más.** Un trigger en la base de datos revisa la capacidad al reservar. Si la clase está llena, se deshace toda la operación y no se descuenta la clase del plan.
- **El pago se confirma en el servidor.** Volver a la página después de pagar no activa nada. El plan se activa solo cuando llega el aviso firmado de Mercado Pago y el monto coincide con la orden.
- **Reintentar no duplica.** Si se corta la señal y el celular repite la petición, no se crea otra reserva ni se cobra dos veces.
- **Historial que no se edita.** Cada clase comprada o usada queda en un registro al que solo se le pueden agregar movimientos.
- **Pensada para una mano.** Navegación abajo, botones grandes y opción de instalarla en la pantalla de inicio.

## Impacto

Está en producción en [ashtangayogacosta.com](https://ashtangayogacosta.com/), donde la escuela publica su horario, vende sus planes y recibe reservas.
