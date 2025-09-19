# Frontend – README

> Proyecto frontend (Angular/TypeScript). Este documento describe cómo instalar y ejecutar el proyecto, e incluye una sección de preguntas y respuestas técnicas.

---

## Stack principal
- **Framework:** Angular (SPA)
- **Lenguaje:** TypeScript
- **Gestor de paquetes:** npm
- **Linting/format:** ESLint + Prettier

---

##  Requisitos
- Node.js LTS (recomendado)
- npm (incluido con Node.js)
- Angular CLI (`npm i -g @angular/cli`)

---

##  Instalación
```bash
npm install
```

## Ejecución
```bash
npm start
php artisan serve(Backend)
Xampp habilitado Apache y MYSQL
```
###  Registro inicial de usuarios

El sistema no incluye una pantalla de registro dentro del login, por lo tanto es necesario **crear manualmente el primer usuario** antes de comenzar a usar la aplicación.

Para registrar un usuario, realiza una petición `POST` al endpoint:
http://127.0.0.1:8000/api/register
```json
{
  "name": "John Doe",
  "email": "john@mail.com",
  "password": "123456",
  "password_confirmation": "123456"
}
```

##  Variables de entorno
Crea un archivo `.env` o usa `environment.ts` / `environment.prod.ts` (Angular) para tus claves y endpoints:
- `API_BASE_URL`
- `APP_ENV` 

---


##  Preguntas y respuestas

### 1. ¿Qué ventajas encuentras en usar Angular frente a otros frameworks?
Considero que Angular es bastante escalable, ideal para proyectos grandes. Tiene una comunidad amplia, bastante documentación y soporte continuo. Además, al ser un framework SPA (Single Page Application), mejora mucho la experiencia del usuario al reducir recargas. También me gusta que usa TypeScript, lo que da más robustez al código.

### 2. ¿Qué estructura usás al desarrollar un backend en PHP y por qué?
Principalmente uso la arquitectura MVC (Modelo–Vista–Controlador) porque permite separar responsabilidades: el modelo maneja la lógica de datos, el controlador procesa las peticiones y la vista se encarga de la presentación. Esto hace que el código sea más ordenado, mantenible y fácil de escalar. En algunos casos también complemento con servicios y repositorios para mejorar la reutilización de la lógica de negocio.

### 3. ¿Cómo aplicarías buenas prácticas de CI/CD en un equipo ágil?
En backend procuro manejar try–catch, excepciones claras y transacciones (BEGIN/COMMIT/ROLLBACK) para asegurar consistencia en creaciones o actualizaciones. También considero importante implementar tests automáticos y pipelines de integración continua para validar cada cambio antes de subirlo.
En frontend la clave es generar y reutilizar componentes, mantener código modular y aplicar revisiones por pares (code reviews) antes del despliegue.

### 4. ¿Cómo manejarías un bug crítico en producción que afecta a todos los usuarios?
Primero me anticiparía con buenas prácticas de despliegue, como mantener respaldos antes de subir cambios. En caso de que ocurra, evaluaría la causa lo más rápido posible y aplicaría un rollback inmediato (con Git revert/reset según corresponda). Luego auditaría el proceso para documentar la falla y generar un fix que pase por pruebas antes de volver a producción.

### 5. ¿Qué consideraciones tomás para optimizar una consulta MySQL con muchos registros?
Primero ejecutaría un EXPLAIN/ANALYZE para identificar cuellos de botella. A partir de ahí, consideraría:
- Generar índices en las columnas más consultadas.
- Evitar `SELECT *` y traer solo los campos necesarios.
- Reescribir la consulta para reducir _joins_ innecesarios.
- Usar particionamiento o paginación si los datos son muy grandes.

Con eso se puede mejorar bastante la performance.

### 6. ¿Has usado servicios en la nube como AWS? ¿Cuáles y para qué?
No he trabajado directamente con AWS, pero sí con Oracle Cloud, que es similar en concepto. Ahí alojamos repositorios, configuramos servidores y programamos tareas automáticas. Esto me ha dado experiencia en despliegues en la nube, manejo de entornos y administración de servicios.

---
