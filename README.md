# SUPER POWER SOCCER 3D

Prototipo web de fútbol arcade 3D para celulares en orientación horizontal.

## Estado actual

Prototipo inicial de partido local contra IA. Incluye cancha 3D, dos futbolistas provisionales, balón arcade, marcador, cronómetro, controles táctiles y de teclado, orbe de poder y secuencia Hyper Shot con dos pulsaciones de precisión. Si el disparo especial termina en gol, suma dos puntos.

La mecánica Hyper Shot está en fase de prototipo y requiere pruebas reales de juego y ajuste de dificultad. Los personajes, animaciones, porteros avanzados y multijugador online todavía no están implementados. No se considera una versión lista para producción.

## Requisitos

Node.js 20.19+ o 22.12+ y npm.

## Desarrollo

```bash
npm install
npm run dev
```

## Compilar

```bash
npm run build
npm run preview
```

## Controles

- Móvil: cruceta izquierda, CORRER, TIRAR y PODER.
- Teclado: WASD/flechas, Shift, Espacio y E.

La web solicita pantalla completa y orientación horizontal al iniciar. El bloqueo de orientación depende del navegador y dispositivo.

## Próximas etapas

1. Validar compilación y corregir errores del prototipo.
2. Ajustar posesión, colisiones, disparos y comportamiento de la IA.
3. Diseñar personajes originales, animaciones y porteros.
4. Añadir poderes diferenciados e interrupción competitiva del Hyper Shot.
5. Implementar salas privadas y multijugador online 1 vs 1.
6. Optimizar para Android y empaquetar como APK.
