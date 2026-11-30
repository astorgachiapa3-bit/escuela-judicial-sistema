# Transferencia del repositorio y de los servicios

Repositorio: https://github.com/marcosrzzm/escuela-judicial-sistema (público, rama `main`). Quién hace cada paso se indica entre paréntesis.

## Antes de empezar

1. La organización designa a una persona responsable y la cuenta u organización de GitHub que recibirá el repositorio (organización).
2. Elevalia hace el respaldo completo y lo entrega por canal seguro (ver `respaldo.md`).
3. Se firma o se confirma por correo el acta (`acta-entrega.md`).

## Opción A. Transferir el repositorio

1. (Elevalia) En GitHub: repositorio, Settings, bajar a Danger Zone, Transfer ownership.
2. (Elevalia) Escribir el usuario u organización destino y confirmar con el nombre del repositorio.
3. (Organización) Aceptar la transferencia desde el correo o las notificaciones de GitHub.
4. (Organización) Revisar y ajustar `.github/CODEOWNERS`: sustituir `@marcosrzzm` por quien corresponda. Si no se cambia, solo `@marcosrzzm` seguirá siendo el revisor obligatorio donde se exija.
5. (Organización) Volver a crear las reglas de rama y los entornos (tabla de abajo).
6. (Elevalia, opcional) Pedir ser agregado como colaborador con el rol mínimo necesario si se contrata mantenimiento.

## Opción B. Dar acceso como colaborador

1. (Elevalia) Settings, Collaborators, agregar a la persona de la organización con rol Admin, o dejar a Elevalia como dueño y a la organización como colaborador con rol Write.
2. Esta opción deja el repositorio en la cuenta de Elevalia: ver la columna "dependen de Elevalia" abajo. No se recomienda si la meta es la operación autónoma.

## Qué pasa al transferir

- Reglas de rama (rulesets) y protección de ramas: no se pueden dar por conservadas. Hay que revisarlas y volver a crearlas en el destino.
- CODEOWNERS: el archivo viaja con el código, pero apunta a `@marcosrzzm`.
- Actions: el flujo `verificar.yml` viaja con el repositorio y no usa secretos.
- Secretos y entornos de GitHub: este repositorio no define ninguno. Si se crearon en la configuración, hay que recrearlos.
- Enlaces y estrellas: GitHub redirige la dirección anterior, pero no conviene depender de eso.
- Colaboradores y equipos: se conservan los que ya tenían acceso directo; se revisan.

## Transferir hosting, base y cron

1. (Organización) Contratar o abrir un hosting con PHP 8 y MySQL a su nombre, o acordar con Hostinger la transferencia de la cuenta. Costos: los decide la organización, no se tratan aquí.
2. (Elevalia) Entregar el respaldo; (organización o quien designe) crear la base y el usuario de base nuevos.
3. Reconstruir según `manual-recuperacion.md`, sección 5: `ej-config.env`, `ej-archivos`, `ej-respaldos`, migraciones, restauración y carga de `publicar/`.
4. Programar el cron del respaldo diario y probar una vez a mano.
5. Cuenta de correo (Resend) de la organización, con remitente verificado.
6. Dominio: si se contrata uno, apuntarlo al hosting y actualizar `SITIO_URL`.

## Rotar todas las credenciales tras la entrega

Cada una la cambia quien sea su nuevo titular, y las anteriores se invalidan:

1. Contraseña del usuario de la base y `DB_CONTRASENA` en `ej-config.env`.
2. Llave `RESEND_API_KEY` y, si se cambia de cuenta, remitente verificado.
3. Contraseñas y llaves de acceso del hosting (panel, FTP o SSH) y llaves de API del proveedor.
4. Contraseñas de todas las cuentas de la aplicación: Coordinación restablece las de todo el personal. Las cuentas de prueba (`@prueba.local`) se inactivan o se eliminan de la base antes de datos reales.
5. Tokens de GitHub o llaves de despliegue que haya usado Elevalia.
6. Elevalia borra de sus equipos las copias de accesos y respaldos y lo confirma por correo.

## Protecciones

| Siguen vigentes tras la transferencia | Dependen de que Elevalia conserve la titularidad o la administración |
|---|---|
| Permisos por rol en el servidor (`api/permisos.php`) | Reglas de rama y rulesets del repositorio actual |
| Bitácora inmutable por disparadores | CODEOWNERS apuntando a `@marcosrzzm` |
| Cabeceras de seguridad, sesión httpOnly y SameSite=Strict | Cuenta y plan del hosting, base y cron |
| Archivos y respaldos fuera de la carpeta pública | Cuenta de Resend y su llave |
| Respaldo diario por cron (una vez reprogramado) | Secretos que Elevalia tiene guardados en `seguridad/` |
| Licencia propuesta, `NOTICE` y leyenda de autoría (si se aceptan) | Dominio temporal de Hostinger |
| CI de `verificar.yml` | Que el repositorio siga en la cuenta de Elevalia (opción B) |
| Código, documentación y procedimientos de recuperación | Soporte y mantenimiento (solo si se contrata) |
