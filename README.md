# "TaskFlow" - API para Gestión de Tareas Colaborativas 

# Introducción: El Escenario 

Han sido contratados por "AgileFlow", una consultora de desarrollo de software, para construir su nueva herramienta interna de gestión de proyectos. Las herramientas existentes como Jira son demasiado complejas para sus necesidades. Quieren una API para una aplicación simple, ágil y colaborativa donde los equipos puedan organizar su trabajo en proyectos y tareas. 

# Descripción del Sistema 

El sistema se organiza en torno a Equipos de trabajo. Un Usuario puede ser miembro de múltiples Equipos, y cada Equipo está compuesto por varios Usuarios. Dentro de cada Equipo, se pueden crear diferentes Proyectos. 

Cada Proyecto se organiza en Listas de Tareas (ej: "Por Hacer", "En Progreso", "Hecho"). Cada una de estas listas contiene múltiples Tareas. Una Tarea puede ser asignada a uno o más Usuarios del equipo para su ejecución. Además, los miembros del equipo pueden dejar Comentarios en las tareas para facilitar la comunicación. 

La seguridad es clave: un usuario solo debe poder ver y manipular la información de los equipos a los que pertenece. 

# Requerimientos Funcionales 

* RF-001 - Autenticación de Usuarios 
  * Descripción: El sistema debe permitir el registro y login de usuarios con JWT. Las contraseñas deben estar hasheadas. 

* RF-002 - Gestión de Equipos y Miembros 

  * Descripción: Un usuario autenticado puede crear un nuevo Equipo, convirtiéndose en su líder. El líder del equipo puede invitar a otros usuarios a unirse y también eliminarlos. 

* RF-003 - Gestión de Proyectos 

  * Descripción: Cualquier miembro de un equipo puede crear un nuevo Proyecto dentro de ese equipo. 

* RF-004 - Gestión de Tareas 

  * Descripción: Dentro de un proyecto, cualquier miembro del equipo puede crear nuevas Tareas en cualquiera de las Listas de Tareas. También puede asignar la tarea a otros miembros del mismo equipo. 

* RF-005 - Autorización Basada en Pertenencia 

  * Descripción: El requerimiento más crítico. El sistema debe validar en cada endpoint relevante (ej: GET /proyectos/:id) que el usuario autenticado es miembro del equipo al que pertenece el recurso solicitado. Si no lo es, debe devolver un error 403 Forbidden. 

* RF-006 - Movimiento de Tareas 

  * Descripción: Implementar un endpoint que permita mover una Tarea de una Lista de Tareas a otra (ej: de "En Progreso" a "Hecho"), actualizando su estado. 

  * Dependencias: RF-004. 

# Criterios de Aceptación 

* [ ] Un usuario recibe un error 403 Forbidden si intenta acceder a un proyecto de un equipo del que no es miembro. 

* [ ] El líder de un equipo puede añadir y eliminar miembros. Un miembro normal no puede. 

* [ ] El sistema permite crear la jerarquía completa: Equipo → Proyecto → Lista → Tarea. 

* [ ] Al asignar una tarea, la API valida que el usuario asignado pertenezca al mismo equipo que el proyecto. 

* [ ] Todas las rutas están protegidas y solo accesibles para usuarios autenticados. 

* [ ] Todas las contraseñas están hasheadas. 

* [ ] Todos los endpoints que reciben datos usan DTOs con validaciones. 

# Restricciones:

* Se deben usar respuestas estandarizadas. 

* Bajo ningún concepto puede "caerse" el servidor sin importar el escenario. 

* Se deben manejar excepciones personalizadas. 

* Se deben crear diferentes módulos según sea necesario. 

* Se deben hacer validaciones de DTO y más profundas de ser necesario . 

* Deben manejarse los roles con ayuda de guardas. 

* Debe ser un proyecto que puedan mostrar y decir "yo hice esto" como carta de presentación. 

* No se debe tener que configurar ninguna base de datos de manera local * 

# Guia endpoints API:
* Register: POST /auth/register
* Login: POST /auth/login
* Crear equipo: POST /teams
* Agregar miembro al equipo: POST /teams/:id/add_member
* Borrar un miembro del equipo: DELETE teams/:id/delete_member
* Crear un proyecto: POST /teams/:id/projects
* Crear tarea: POST /teams/:teamId/projects/:projectId/tasks
* Mover tarea: POST /teams/:teamId/projects/:projectId/tasks/move