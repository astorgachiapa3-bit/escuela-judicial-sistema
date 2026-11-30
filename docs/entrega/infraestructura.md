# Infraestructura

Descripción técnica, basada en `scripts/publicar.sh`, `api/ajustes.php`, `.env.example` y `sql/`.

## Piezas

- Interfaz: React 19, Vite, TypeScript y Tailwind 4 (carpeta `web/`), que se compila a archivos estáticos.
- API: PHP 8 sin framework, con PDO (carpeta `api/`). `index.php` es el único punto de entrada.
- Base de datos: MySQL 8 o superior.
- Correo: Resend, solo con una llave configurada.
- No hay Docker, colas ni servicios propios. Hostinger solo corre PHP y MySQL.

## Estructura de carpetas en el hosting

`scripts/publicar.sh` arma la carpeta local `publicar/` (ignorada por git) que se sube a `public_html`:

```
(un nivel arriba de la carpeta pública)
  ej-config.env      configuración y secretos, fuera de lo público
  ej-archivos/       archivos del aula, fuera de lo público
  ej-respaldos/      respaldos diarios, fuera de lo público
  public_html/       lo que sirve la web
    index.html, assets/, favicon.svg, robots.txt, .htaccess
    api/             index.php, nucleo.php, ajustes.php, permisos.php, rutas.php, lib/, respaldo-diario.php
```

El script se niega a terminar si `publicar/` contiene archivos `.env*`, `ej-config*`, `.sql` o una credencial conocida.

## Configuración (`ej-config.env`, variables de `.env.example`)

`ENTORNO` (en el hosting, `produccion`), `DB_HOST`, `MYSQL_PUERTO` (por omisión 3306), `DB_NOMBRE`, `DB_USUARIO`, `DB_CONTRASENA`, `RESEND_API_KEY`, `CORREO_REMITENTE`, `SITIO_URL` (sin diagonal final), `CORREO_PERMITIDOS`, `CORREO_TOPE_DIARIO` (50 por omisión), `ARCHIVOS_DIR` y `RESPALDOS_DIR` (si se quieren en otra ubicación). La API busca la configuración en la variable `EJ_CONFIG`, en `.env` de la raíz (local) y en `ej-config.env` un nivel arriba de la carpeta pública. Si no la encuentra, responde un error genérico. Nunca se versiona ni se copia a `publicar/`. Los valores reales no están en este repositorio.

## Migraciones (`sql/`, en este orden)

1. `01_esquema.sql`: tablas base.
2. `02_bitacora_inmutable.sql`: disparadores que impiden editar la bitácora.
3. `03_administracion.sql`: usuarios, roles y catálogos desde pantalla.
4. `04_acceso_por_correo.sql`: invitaciones y restablecimiento.
5. `05_plataforma.sql`: fechas, avisos, tema, rol Alumno.
6. `06_aula.sql`: aula.
7. `90_semilla.sql`: datos ficticios y cuentas de prueba; solo para demostración, nunca en producción real.

Las migraciones 03 a 06 solo agregan y se pueden repetir. Antes de migrar una base con datos, respaldo.

## Seguridad que ya existe

- Cabeceras desde el `.htaccess` generado por `publicar.sh`: redirección a HTTPS, `Strict-Transport-Security`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: same-origin`, `Permissions-Policy` sin cámara, micrófono ni geolocalización, y `X-Robots-Tag: noindex, nofollow`. La API agrega `X-Content-Type-Options`, `Referrer-Policy` y `Cache-Control: no-store`. No hay Content-Security-Policy: Sin información todavía de que se haya evaluado.
- Se niegan por web los archivos que empiezan con punto y `respaldo-diario.php`.
- Sesión: cookie `ej_sesion`, `httponly`, `SameSite=Strict`, duración de 8 horas, y `Secure` fuera de local. Cambiar rol, inactivar o restablecer contraseña cierra las sesiones de la cuenta.
- Control de acceso por rol (RBAC) en el servidor, en cada petición, con la matriz de `api/permisos.php`. La API compara el origen de las escrituras con el host.
- Contraseñas con `password_hash`. Los enlaces de correo guardan solo el hash del token.
- Bitácora de cambios sensibles con valores antes y después, inmutable por disparadores.
- Los archivos del aula y los respaldos están fuera de la carpeta pública y se descargan solo con permiso.

## Para el dominio definitivo

El sitio temporal es `noindex` (cabecera y `robots.txt` con `Disallow: /`). Al pasar a un dominio real hay que decidir si se mantiene así (sistema interno) y actualizar `SITIO_URL`.
