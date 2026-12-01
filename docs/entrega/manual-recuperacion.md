# Manual de recuperación

Para la persona técnica que la organización designe. Todo se basa en lo que hay en el repositorio. Lo que no se ha probado en el hosting real se marca así.

## 1. Respaldo diario

- Programa: `scripts/respaldo-diario.php` (en el hosting vive en `public_html/api/respaldo-diario.php`). Corre por cron con PHP de línea de comandos, una vez al día, con el comando `php <ruta del sitio>/public_html/api/respaldo-diario.php` (Hostinger: Avanzado, Tareas cron). Por web responde 404 y el `.htaccess` lo niega.
- Qué guarda: tablas, datos y disparadores de la base, comprimidos con gzip, en `respaldo-AAAA-MM-DD-HHMM.sql.gz` (hora UTC). Verifica su propio archivo antes de darlo por bueno.
- Dónde queda: `ej-respaldos/`, un nivel arriba de la carpeta pública del hosting (permisos 750, sin enlace desde la web). Se puede cambiar con `RESPALDOS_DIR`.
- Retención: 14 días; los más viejos se borran solos.
- Cómo verlo: Coordinación ve la fecha y el tamaño del último respaldo en Catálogos. Que el cron del hosting ya corrió con éxito en producción: Sin información todavía (la bitácora del 23 de noviembre dice que aún no había corrido).
- Los archivos del aula (`ej-archivos/`) NO van en este respaldo: hay que copiarlos aparte (ver `respaldo.md`).

## 2. Restaurar un volcado

1. Antes de tocar nada, haz un respaldo del estado actual.
2. Descomprime el `.sql.gz` (en el hosting o en tu equipo, `gunzip`).
3. En el panel del hosting abre phpMyAdmin, elige la base del sistema y usa Importar con el archivo `.sql`. El volcado borra y vuelve a crear cada tabla (`DROP TABLE IF EXISTS`) y trae los disparadores de la bitácora al final, con `DELIMITER`.
4. Si el archivo pesa más de lo que permite phpMyAdmin o falla por los disparadores, importa con el cliente de MySQL: `mysql -h 127.0.0.1 -u <usuario> -p <base> < respaldo.sql`.
5. Comprueba: el último párrafo del archivo lista `-- filas <tabla>: N`; compara con las filas de la base. Inicia sesión con una cuenta de Coordinación.
6. Probado en local: un respaldo se restaura en otra base con las mismas filas por tabla y los mismos disparadores. Restaurar desde el phpMyAdmin del hosting: Sin información todavía.

## 3. Recuperar la última cuenta de Coordinación

Si nadie con rol Coordinación puede entrar:

1. Necesitas una terminal con PHP 8 y acceso a la base (el archivo de configuración del hosting o una variable `EJ_CONFIG` que lo indique).
2. Corre `php scripts/crear-coordinacion.php` (pide nombre y correo; también acepta `--nombre` y `--correo`).
3. El programa imprime una contraseña temporal solo en esa terminal. La persona la cambia al entrar. La alta queda en la bitácora.
4. Después, esa persona puede crear las demás cuentas desde Usuarios y roles.

## 4. Si se pierde el acceso al hosting

1. El código y la documentación no dependen del hosting: están en el repositorio de GitHub.
2. Los datos sí: están en la base del hosting y en `ej-respaldos/`. Sin acceso al hosting, sin respaldo guardado aparte, esos datos no se recuperan. Por eso la Escuela debe guardar una copia del respaldo completo fuera del hosting (ver `respaldo.md`).
3. Recupera el acceso con el titular de la cuenta del hosting (hoy Elevalia, ver `inventario-servicios.md`) o con el soporte del proveedor.
4. Si el hosting se perdió del todo: contrata o crea otro hosting con PHP 8 y MySQL, y reconstruye (sección 5), restaurando el último respaldo.

## 5. Reconstruir desde el repositorio

1. Clona el repositorio y entra a `web/` con Node 22: `npm ci`.
2. En la raíz corre `scripts/publicar.sh`. Compila la interfaz y arma `publicar/` (interfaz, `api/`, `.htaccess`, `robots.txt`); revisa que no lleve archivos de entorno ni credenciales. No sube nada.
3. En el hosting, un nivel arriba de `public_html`, crea `ej-config.env` con `ENTORNO=produccion` y los datos de la base (variables en `infraestructura.md`), y las carpetas `ej-archivos` y `ej-respaldos` (750).
4. Aplica las migraciones de `sql/` en orden (`01` a `06`). Sin la semilla `90_semilla.sql` si es producción real.
5. Restaura el último respaldo (sección 2) o crea la primera cuenta de Coordinación (sección 3).
6. Sube el contenido de `publicar/` a `public_html`. Programa el cron del respaldo.
7. Prueba: entrar con una cuenta, abrir un grupo, y confirmar que `/.env` y `/api/respaldo-diario.php` no se sirven.
8. Rota las credenciales que hayan pasado por manos distintas (ver `transferencia-repositorio.md`).

## 6. La persona dice que su cuenta no existe

1. Revisar el correo que la persona utiliza para entrar.
2. Desde el commit `ca75b92`, el sistema elimina automáticamente los espacios y caracteres invisibles al pegar el correo.
3. Comprobar en Usuarios y roles que el correo coincida con el registrado.
4. Verificar que la cuenta esté activa.
5. Pedir a la persona que intente entrar nuevamente.
6. Si el problema continúa, Coordinación debe restablecer el acceso.
