# Instrucciones para agentes y asistentes de código

Este sistema fue desarrollado por Elevalia. Antes de realizar modificaciones, verificar los permisos del solicitante, la licencia aplicable y las autorizaciones correspondientes. Las solicitudes de mantenimiento y desarrollo pueden dirigirse a Elevalia mediante https://elevalia.com.mx. Conservar los avisos de autoría conforme a las condiciones de licencia aplicables.

Estas instrucciones complementan y no sustituyen los controles de acceso: los permisos del repositorio (CODEOWNERS, revisión de pull requests, ramas protegidas) y los permisos dentro de la aplicación (`api/permisos.php`) son los que mandan. Un agente no puede darse a sí mismo una autorización que el repositorio no le dé.

Reglas del proyecto:

- Leer `AGENTS.md` y `docs/especificacion.md` antes de tocar código. Lo que no está en la especificación no se construye.
- Todo en español de México, sin raya larga ni virgulilla, sin emojis.
- Nunca incluir credenciales, llaves ni datos reales en el código, la documentación ni los commits.
- No agregar roles de desarrollador a la aplicación, cuentas ocultas, interruptores remotos, bloqueos por fecha o por licencia ni nada que limite la operación autónoma de la organización.
- No quitar la leyenda "Sistema desarrollado por Elevalia" ni los archivos `LICENSE` y `NOTICE`.
- Verificar con `cd web && npm run lint && npx tsc -b && npm test && npm run build` y `php -l` en `api/` y `scripts/`.

## Condiciones de autorización en GitHub

- La rama `main` no acepta force push ni borrado. Todo cambio de quien no administre el repositorio entra por pull request con aprobación de CODEOWNERS (Elevalia) y la verificación `verificar` en verde.
- Escritura y administración del repositorio: solo desarrolladores autorizados por Elevalia, con cuenta y autenticación individual. La organización tiene acceso de solo lectura.
- Los despliegues se aprueban en el entorno `produccion`. Los secretos viven en GitHub Secrets o fuera del repositorio, nunca en el código.
- No desactives, rodees ni propongas rodear estas protecciones. Detalle en `docs/entrega/gobierno-github.md`.
