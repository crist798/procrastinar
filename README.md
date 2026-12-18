# PROCRASTINAR.EXE 🕹️

Minijuegos retro para matar el tiempo en el trabajo, en clase o donde sea que *deberías* estar haciendo otra cosa.

- **No necesitan internet.** Son archivos HTML normales: se abren en cualquier ordenador que tenga navegador.
- **No hay nada que instalar.**
- **Tienen botón del pánico.** 🚨

## ▶️ [Jugar en línea](https://crist798.github.io/procrastinar/)

> ⚠️ Proyecto de broma. No nos hacemos responsables de informes sin entregar, plazos vencidos ni jefes que se acercan por detrás.

## Juegos

Nave, Bloques y Rebote tienen estilo de pantalla verde de celular antiguo.

| Juego | Qué hay que hacer |
|---|---|
| **Invasores** | Dispara a las filas de aliens antes de que lleguen abajo |
| **Invasores (franja)** | Lo mismo, pero en una franja finita pegada a la barra de tareas |
| **Serpiente** | Come, crece y no te muerdas la cola. Modo **laberinto**: paredes, las orillas te pasan al otro lado y cada 8 bocados cambia el nivel |
| **Nave** | Tu nave avanza de lado: dispara a los enemigos que vienen de la derecha y esquiva sus tiros |
| **Bloques** | Acomoda las piezas que caen (de 2, 3 y 5 cuadros) y llena filas para borrarlas |
| **Rebote** | Lleva la pelota por 3 niveles: junta todos los aros para abrir la salida, sin tocar pinchos ni caer en los huecos |
| **Ladrillos** | Rompe la pared con la pelota |
| **Carretera** | Esquiva los carros cambiando de carril; cada 5 que rebasas ganas un salto para volar por encima |
| **Luchitas** | Peleas 1 contra 1 a 2 rondas ganadas, contra la compu o contra un amigo en el mismo teclado |

## 🚨 Botón del pánico

| Tecla | Qué hace |
|---|---|
| `ESC` | **Cierra la ventana al instante** |
| `TAB` | Se disfraza de *notas_reunion.txt - Bloc de notas* (también cambia el título y el icono de la barra de tareas) |
| `Alt+Tab` / clic en otra ventana / minimizar | Se disfraza solo |
| `F2` | Quita el disfraz (el juego queda en pausa: `P` para seguir) |
| `F8` | **Modo discreto**: el juego se ve casi en blanco y en gris; hay que acercarse a la pantalla para ver qué es |
| `Retroceso` | Volver al menú |

Mientras está disfrazado puedes escribir en las "notas" como si estuvieras trabajando de verdad.

## 📱 En el teléfono

Abre el [enlace para jugar en línea](https://crist798.github.io/procrastinar/). Los controles táctiles aparecen solos.

| Juego | Controles |
|---|---|
| **Serpiente** | Desliza el dedo para girar. En el título, toca arriba para clásico o abajo para laberinto |
| **Nave** | Arrastra para mover la nave; mientras el dedo esté puesto, dispara |
| **Bloques** | Arrastra a los lados para mover, toca para girar, desliza rápido hacia abajo para soltar |
| **Rebote** | Botones ◀ ▶ y SALTAR |
| **Ladrillos** | Arrastra para mover la pala, toca para lanzar |
| **Invasores** | Arrastra para mover la nave, toca o deja el dedo puesto para disparar |
| **Carretera** | Desliza a los lados para cambiar de carril, toca para saltar |
| **Luchitas** | Botones en pantalla, contra la compu. Mejor con el teléfono acostado |

Los botones de la esquina son **menú**, **pausa** y **pánico** (el de la hoja). Para quitar el disfraz, toca **3 veces seguidas la barra gris de abajo** del Bloc de notas. Invasores (franja) y el modo de dos jugadores son solo para computadora.

## Cómo jugar en la computadora

1. Descarga el proyecto (**Code → Download ZIP**) y **descomprímelo** en una carpeta. Si abres los archivos desde dentro del zip no funciona.
2. En Windows, doble clic en uno de estos:
   - `jugar.bat` → menú de juegos en una ventana normal.
   - `jugar-esquina.bat` → ventanita discreta en la esquina inferior derecha.
   - `jugar-barra.bat` → los invasores en una franja justo encima de la barra de tareas.
3. En Mac, Linux o si no quieres usar los `.bat`: abre `index.html` con el navegador.

Los `.bat` abren el juego con Microsoft Edge en "modo app": una ventana propia, sin barra de direcciones y con su propio icono en la barra de tareas. Puedes hacer clic derecho en ese icono → **Anclar a la barra de tareas**.

> Si Windows muestra "Windows protegió su PC", pulsa **Más información → Ejecutar de todas formas**. Son scripts de texto de pocas líneas: puedes abrirlos con el Bloc de notas (el de verdad) para ver lo que hacen.

> Si abres `index.html` en una pestaña normal del navegador, `ESC` no puede cerrar la pestaña (los navegadores no lo permiten) y en su lugar la disfraza.

## Estructura

```
index.html          menú
juegos/             un archivo HTML por juego
comun/panico.js     el botón del pánico, compartido por todos
jugar*.bat          lanzadores para Windows
```

¿Quieres añadir un juego? Crea un HTML en `juegos/`, incluye `<script src="../comun/panico.js"></script>`, no actualices la lógica cuando `Panico.activo` sea `true`, y añádelo a la lista de `index.html`.
