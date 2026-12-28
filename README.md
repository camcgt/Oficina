# Oficina Virtual Adelantos — primera versión

## Incluye
- Oficina pixel art con perspectiva isométrica.
- 7 estaciones elegibles: 6 colaboradores y 1 supervisor.
- Recepcionista y jefe como personajes fijos del escenario.
- Movimiento sincronizado entre navegadores mediante Socket.IO.
- Chat general en tiempo real.
- Emotes rápidos.
- Trivia local de preguntas rápidas.
- Música 8-bit generada en el navegador (requiere activación del usuario).
- Personalización básica del nombre y color del avatar.

## Ejecutar localmente
Requiere Node.js 18 o superior.

```bash
npm install
npm start
```
Abra http://localhost:3000 en el navegador. Para probar el multijugador, abra varias ventanas o dispositivos conectados a la misma red y use la IP del equipo servidor.

## Publicar en Render
1. Suba el contenido de esta carpeta a un repositorio GitHub.
2. En Render seleccione **New + → Web Service** y conecte el repositorio.
3. Runtime: Node. Build Command: `npm install`. Start Command: `npm start`.
4. Render asignará el puerto mediante `PORT`; el servidor ya lo utiliza.
5. Abra la URL HTTPS generada y compártala con el equipo.

## Alcance / siguientes mejoras
Esta es una primera versión funcional, no un producto final. La trivia lleva puntaje local por navegador; el chat y la posición de jugadores sí se sincronizan. Los asientos se eligen al entrar, pero todavía no hay autenticación ni persistencia de perfiles. Para producción conviene agregar acceso privado, reconexión, validación de movimientos, guardado de perfiles y trivia compartida.
