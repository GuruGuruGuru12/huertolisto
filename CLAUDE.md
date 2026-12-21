# Instrucciones para Claude en este repositorio

## Flujo obligatorio de skills

En cualquier tarea dentro de este repositorio, ejecuta este flujo automáticamente, sin esperar a que el usuario lo pida:

1. **Al iniciar cualquier tarea o integración:** `/findskills` (skill `zizi-skills:find-skills`). Busca si hay una skill que cubra la tarea antes de empezar.
2. **Antes de escribir código o cambiar arquitectura:** `/grillme` (skill `mattpocock-skills:grilling`). Cuestiona supuestos y casos borde con el usuario y espera sus respuestas antes de programar.
3. **Durante toda la implementación:** `/ponytail` (skill `ponytail:ponytail`). Mantén el cambio mínimo y completo, y el orden del flujo de trabajo.
4. **Antes de entregar:** `/grill` (skill `ponytail:ponytail-review`). Audita el código y corrige los fallos que encuentre antes de dar la tarea por terminada.

Si una de estas skills no está instalada en la sesión, dilo en una línea y sigue con el resto del flujo.

## Sobre el proyecto

- Sitio catálogo estático de Huerto Listo (HTML, CSS y JS sin build), publicado en Vercel desde `main` (ver `README.md`).
- Textos y comunicación con el usuario en español de Chile.
