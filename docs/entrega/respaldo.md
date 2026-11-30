# Respaldo completo y entrega segura

Hay dos respaldos distintos.

## 1. Respaldo diario automático del hosting

Lo hace `scripts/respaldo-diario.php` por cron (ver `manual-recuperacion.md`). Queda en `ej-respaldos/`, fuera de la carpeta pública, y se conservan 14 días.

## 2. Respaldo completo para la entrega

Lo genera Elevalia, a mano, antes de transferir el sistema:

1. Elevalia genera el volcado completo de la base (tablas, datos y disparadores) con `node scripts/migrar-base.mjs --respaldar` o con el respaldo diario, y lo deja en `seguridad/respaldos/`. Esa carpeta está fuera de git (`.gitignore`) y nunca se sube al repositorio ni al hosting.
2. Elevalia revisa que el archivo exista, que su tamaño sea mayor que cero y que las filas por tabla coincidan con la base.
3. Los archivos del aula (`ej-archivos/` en el hosting) se copian aparte, también a `seguridad/`.
4. Todo se comprime y se entrega a la persona que designe la Escuela por un canal seguro con acceso individual (por ejemplo, una carpeta compartida privada de la organización con permiso solo para esa persona, o entrega en mano en un medio cifrado). El enlace o la clave de apertura se manda por un canal distinto al archivo.
5. La Escuela confirma la recepción por correo. Después, Elevalia borra su copia local si la Escuela lo pide.

## Reglas

- Nunca por GitHub, ni en un issue, ni en un pull request, ni como adjunto de un commit.
- Hoy todos los datos son ficticios; con datos reales, el respaldo contiene datos personales y se trata como tal. Responsable de esos datos: la Escuela.
- Probar la restauración en una base vacía antes de dar el respaldo por bueno (pasos en `manual-recuperacion.md`).
- Los accesos reales (hosting, base, correo) tampoco se entregan por GitHub ni por documentos de este repositorio: se entregan por el mismo canal seguro y luego se rotan (ver `transferencia-repositorio.md`).
