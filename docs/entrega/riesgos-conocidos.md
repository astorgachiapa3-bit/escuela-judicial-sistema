# Riesgos y pendientes conocidos

Salen del repositorio (especificación, secciones 2, 8 y 10, `AGENTS.md`, bitácora del 22 y 23 de noviembre de 2026). Nada aquí es nuevo ni inventado.

## Antes de usar datos reales (bloqueantes)

1. Hoy todos los datos son ficticios. Usar datos reales está prohibido hasta tener autorización escrita de la Escuela (especificación, sección 8, punto 5).
2. Función de bloqueo y supresión de datos personales: pendiente de construir antes de datos reales. Hoy el sistema no borra nada por diseño (solo cambios de estado); la Escuela debe decidir cómo atender solicitudes de supresión y de bloqueo. Sin información todavía sobre el procedimiento.
3. Cuentas de prueba (`@prueba.local`, siete) y la entrada de demostración (botones de entrada sin contraseña, `ENTRADA_DEMO` y `DATOS_FICTICIOS` en `api/ajustes.php`) deben quitarse antes de cargar datos reales. Mientras existan, cualquier visitante del sitio temporal puede entrar con esos perfiles.
4. Aviso de privacidad (`/privacidad`): es un borrador; el nombre del responsable, el domicilio, el contacto, los plazos de conservación, los derechos y la fecha dicen "Sin información todavía". Lo debe completar y revisar la Escuela (y un abogado).
5. Licencia (`LICENSE`): es una propuesta pendiente de aceptación y de revisión legal, sujeta a los derechos de la participación del equipo escolar del ITESO y a los reglamentos aplicables.

## Operación

6. Correo: sin `RESEND_API_KEY`, remitente verificado y `SITIO_URL` no sale ningún correo; la pantalla ofrece el enlace o la contraseña temporal. Mientras `DATOS_FICTICIOS` esté encendido, solo sale a `CORREO_PERMITIDOS`.
7. Respaldo diario: programado en el hosting temporal; en la bitácora del 23 de noviembre se anotó que aún no había corrido. Verificar que aparezca la fecha en Catálogos. Los archivos del aula no están en ese respaldo.
8. Hosting y cuenta: el sistema vive en un dominio temporal dentro del plan de Elevalia. Dominio propio: decisión con costo de la Escuela, sin información todavía.
9. Calificación mínima aprobatoria de 8.0: supuesto sin confirmar con la Escuela. También están por confirmar qué registro es el oficial si dos fuentes difieren, cuándo un cierre requiere a Dirección y el formato del lote que pide Carga externa.
10. El sitio temporal se sirve como `noindex`. Si se pasa a un dominio definitivo, decidir si se mantiene.

## Técnicos

11. No hay Content-Security-Policy; sí hay las demás cabeceras de `infraestructura.md`.
12. Restauración de un respaldo en el phpMyAdmin del hosting: sin probar. En local sí se probó.
13. La aceptación completa (`pruebas/aceptacion.mjs`) corre contra una API local con semilla; no corre en el CI de GitHub.
14. El repositorio es público: no debe recibir credenciales ni datos reales jamás.

## Fuera del alcance (no se construye)

Admisión, asistencia completa, integración con la plataforma oficial, firma digital, comunicaciones masivas, migración del histórico, API pública (especificación, sección 2 de `AGENTS.md`).
