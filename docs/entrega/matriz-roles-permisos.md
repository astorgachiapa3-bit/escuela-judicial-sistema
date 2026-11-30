# Matriz de roles y permisos

Dos mundos separados: lo que cada persona puede hacer dentro del sistema (parte A) y quién puede tocar el código y la infraestructura (parte B).

## Parte A. Permisos operativos dentro de la aplicación

Fuente única: `api/permisos.php` (se valida en el servidor en cada petición, no solo se esconde el botón) y `docs/especificacion.md`, sección 4. Coordinación es la administradora del sistema para la organización. V = ver, C = crear, M = modificar o cambiar de estado, aceptar, devolver, reabrir; vacío = sin acceso. "Propios" = sus grupos o asignaciones.

| Entidad | Coordinación | Docente | Dirección | Carga externa | Auxiliar | Alumno |
|---|---|---|---|---|---|---|
| Periodos | V C M | V | V | V | V | V |
| Grupos | V C M | V propios | V | V | V propios | V propios |
| Alumnos | V C M | V de sus grupos | V | | V de sus grupos | V solo él |
| Inscripciones | V C M | V de sus grupos | V | | V de sus grupos | |
| Usuarios | V C M | | V | | | |
| Roles | V C M | | V | | | |
| Ver como otra cuenta | V | | | | | |
| Materias | V C M | V | V | V | | |
| Asignaciones docentes | V C M | V propias | V | | | |
| Derecho a evaluación | V C | V propias | V, M solo lo que requiere autorización | | | V solo su resultado |
| Entrega de calificaciones | V C M, aceptar, devolver, reabrir | V C M propias en borrador | V | | | |
| Calificaciones | V | V C M propias | V | | | V propias aceptadas |
| Pendientes académicos | V C M | | V | | | V propios |
| Cierres | V C M | | V, M solo en autorización | V aprobados | | |
| Documentos (boletas) | V C | | V | | | |
| Lotes de entrega | V C | | V | V | | |
| Registro de carga externa | V | | V | V C M | | |
| Bitácora | V | | V | | | |
| Métricas | V C | | V | | | |
| Aula (módulos, archivos, tareas, exámenes, foros, mensajes) | ver tabla 12.12 de la especificación | de sus cursos | consulta y mensajes | | | lo suyo y lo publicado de sus cursos |

Reglas que no cambian: nadie borra registros, nadie firma documentos ni escribe en la plataforma oficial, una petición fuera de la matriz responde 403 sin revelar si el registro existe. Un rol personalizado nunca tiene más que su rol base y nunca administra usuarios, roles ni "ver como". La cuenta de Coordinación es la única que crea, inactiva y cambia roles de otras cuentas.

## Parte B. Permisos de desarrollo fuera de la aplicación

Nada de esto vive en la aplicación. Se otorga en cada servicio, a personas o cuentas concretas.

| Capacidad | Dónde se controla | Hoy | Después de la transferencia |
|---|---|---|---|
| Leer el código | GitHub (repositorio público) | Cualquier persona | Igual, salvo que la organización lo vuelva privado |
| Proponer cambios (pull request) | GitHub | Cualquier persona con cuenta | Igual; solo se fusionan con aprobación del dueño del repositorio (CODEOWNERS) |
| Fusionar a `main`, cambiar arquitectura y migraciones | GitHub: rol Write o Admin, reglas de rama | Elevalia (`@marcosrzzm`) | Quien la organización designe como dueño; Elevalia solo si se le da rol de colaborador |
| Desplegar (subir `publicar/` al hosting) | Hosting | Elevalia, desde su cuenta | Quien tenga el acceso al hosting transferido |
| Infraestructura (hosting, cron, dominio, correo) | Cuentas de cada proveedor | Elevalia (titular) | El titular que designe la organización |
| Base de datos | Panel del hosting y usuario de la base | Elevalia | Quien administre el hosting; ninguna persona de la aplicación entra a la base |
| Secretos (base, correo) | `ej-config.env` en el hosting, `seguridad/` fuera de git | Elevalia | Quien administre el hosting, tras rotarlos |

### Separación

- Ningún usuario de la aplicación (ni Coordinación) puede tocar el código ni la infraestructura. Ser administradora del sistema es administrar personas y datos académicos, no el servidor.
- Ningún desarrollador necesita una cuenta dentro de la aplicación para desplegar o mantener: despliega con acceso al hosting y al repositorio, y no ve datos de alumnos por ese hecho. Si necesitara ver datos para dar soporte, la organización le crea una cuenta con el rol mínimo y la inactiva después, y queda en bitácora.
- No existe un rol "desarrollador" en la aplicación, ni cuentas ocultas ni accesos remotos de Elevalia. La organización puede operar sin Elevalia.
