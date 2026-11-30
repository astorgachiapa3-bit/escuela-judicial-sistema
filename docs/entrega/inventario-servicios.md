# Inventario de servicios

Sin precios. "Titular hoy" se refiere a la cuenta que contrata y administra el servicio.

| Servicio | Para qué sirve | Titular hoy | Qué hay que transferir |
|---|---|---|---|
| Hostinger, hosting PHP y MySQL (dominio temporal `breezy-lawngreen-cassowary-34.hostingersite.com`) | Corre la interfaz, la API en PHP y la base de datos | Elevalia (plan de Elevalia) | Un hosting a nombre de la organización con PHP 8 y MySQL; migrar archivos, base y `ej-archivos`; o transferir la cuenta si el proveedor lo permite. Sin información todavía sobre si el plan actual se puede transferir tal cual |
| Base de datos MySQL | Todos los datos del sistema | Elevalia, dentro del hosting | Respaldo completo, restauración en la base nueva y usuario de base nuevo |
| Cron del hosting | Ejecuta el respaldo diario | Elevalia, dentro del hosting | Volver a programar `api/respaldo-diario.php` en el hosting nuevo |
| GitHub, repositorio `marcosrzzm/escuela-judicial-sistema` (público) | Código, historial, CI y documentación | Elevalia (`@marcosrzzm`) | Transferir el repositorio o dar acceso como colaborador (ver `transferencia-repositorio.md`) |
| GitHub Actions | Revisión automática (`verificar.yml`) | Elevalia, con el repositorio | Se va con el repositorio; no usa secretos |
| Resend (https://resend.com) | Envío de correos de invitación y restablecimiento (`api/lib/correo-resend.php`) | Elevalia, si ya hay cuenta y llave. Sin información todavía sobre si ya está configurada en producción | Cuenta de Resend de la organización, remitente verificado, llave nueva en `ej-config.env` (`RESEND_API_KEY`, `CORREO_REMITENTE`, `SITIO_URL`) |
| Tipografía Poppins | Letra de la interfaz | Sin titular: se empaqueta con `@fontsource/poppins` (licencia OFL); no se pide a Google Fonts | Nada |
| Dominio propio | Dirección definitiva del sistema | Sin información todavía: no hay dominio propio; lo decide la organización | La organización lo contrata a su nombre y apunta el hosting; actualizar `SITIO_URL` |
| Sitio de Elevalia (https://elevalia.com.mx) | Canal de solicitudes de mantenimiento y desarrollo | Elevalia | Nada: es el canal de contacto |
