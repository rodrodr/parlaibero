# 05 · Herramientas en la landing · propuesta para la Puerta 1

> ✅ **Puerta 1 SUPERADA el 2026-10-03.** Decisiones del investigador: página propia «Herramientas» en el
> menú · skills para investigadores Y para parlamentos y organismos · se actualiza la errata del
> formulario · Argentina y la figura de Inicio se dejan como están · ejemplos de un país y comparados.
> Copy ES en `06_COPY_herramientas_es.md` (Puerta 2, pendiente). Si se aprueba, sigue el camino de siempre: copy ES (Puerta 2) → EN y pt-BR
> (Puerta 3) → construcción → publicación (Puerta 5, suya).

## Qué hay que contar

Desde el 3 de octubre existen dos cosas públicas que la landing no menciona, ambas en
`github.com/rodrodr/parlaibero-tools`:

1. **Un servidor MCP** (`parlaibero-mcp`, en PyPI). Conecta Claude, Cursor, Codex, Gemini CLI y otros
   asistentes con los 16 corpus: los descarga de Dataverse a la máquina de quien lo usa y les permite
   buscar, contar, comparar grupos, leer turnos y dibujar series tipo Ngram. Avisa por sí mismo de
   las trampas medidas (documentos leídos dentro de los turnos, presidencia, filas sin fecha, años
   con poca base).
2. **Los 21 skills `diaries-*`** y su código: la tubería que convierte diarios de sesiones (PDF,
   HTML) en la matriz canónica, para reproducir el método o construir un corpus nuevo.

## Para quién es cada una

| lector (los ocho del plan) | qué necesita | qué le sirve |
|---|---|---|
| investigador que no programa, o no en R/Python | preguntar al corpus sin aprender a programar | el MCP |
| investigador con métodos de texto | rapidez para explorar antes de programar; trazabilidad | el MCP (y `query_log` para el método) |
| evaluador o revisor | saber cómo se hizo la base | los skills, como método aplicado |
| servicio parlamentario u organismo | construir o ampliar su propio corpus | los skills |
| docente | un camino de entrada con preguntas en lenguaje natural | el MCP |

## Dónde ponerlo: dos opciones

**A · Sin página nueva (recomendada).** Encaja en lo que ya existe y no toca la navegación congelada:
- *Usar los datos*, §6.1 «Por dónde empezar» elige por lo que el lector sabe hacer: hoy son tres
  caminos (sin programar · R o Python · métodos de texto). Se añade un **cuarto: «Con un asistente
  de IA»**, y una sección corta nueva tras §6.2 con la línea de instalación, qué puede hacer, qué
  avisa y qué no hace. Presupuesto: ≈ 60 + 250 palabras.
- *Para parlamentos y organismos* gana un bloque **«Construir su propio corpus»** con los skills
  (≈ 150 palabras): es el lector que más los necesita.
- *Metodología* gana una frase con el enlace al código del método.

**B · Página nueva «Herramientas»** en la navegación, con las dos cosas y enlaces desde Usar e
Instituciones. Más espacio, pero cambia la cabecera congelada en tres lenguas y añade una página que
la AEI exige con su mención y su comprobación.

## Ejemplos de uso del MCP (petición del investigador, 2026-10-03)

Un ejemplo enseña más que una lista de herramientas. Cada uno: **la pregunta tal como la escribiría
un usuario → qué hace el asistente → qué obtiene**. Todos se han ejecutado de verdad el 3-oct sobre
los paquetes depositados; **sus cifras son provisionales y se vuelven a medir en la Puerta 4** con
la versión publicada del MCP. Sin nombres de parlamentarios.

| # | pregunta | herramientas | lo que se obtiene (medido el 3-oct) | qué enseña |
|---|---|---|---|---|
| 1 | «¿Cuándo aparece *feminicidio* —o *femicidio*— en cada parlamento, y cómo crece?» | `term_counter`, `ngram_viewer` con gráfico | primera aparición por país con su turno citable; series por millón de palabras. Guatemala cae a cero tras 2009 si solo se busca *feminicidio*: su ley dice *femicidio* | variantes con `+`; la figura sale en SVG lista para un artículo |
| 2 | «¿Qué palabras distinguen a diputadas y diputados en España desde 2016?» | `distinctive_words` | con la presidencia: *votación, votos, pausa*; sin ella: *mujeres, violencia, igualdad, género* | el asistente avisa de que la presidencia domina la comparación y repite sin ella |
| 3 | «¿Con qué palabras va *seguridad* en El Salvador?» | `collocations`, `kwic` | *pública, justicia, jurídica, combate, alimentaria, ciudadana*; y las líneas en contexto para leerlas | de la cifra al texto en dos pasos |
| 4 | «Compara cuánto se habla de *corrupción* en Argentina y en España» | `coverage`, `ngram_viewer` | aviso: en Argentina el 54 % de las palabras está en turnos de más de 10.000 palabras (documentos leídos); sin ellos, 2010 pasa de 18,6 a 31,3 por millón y España no cambia (45,8) | el MCP no deja comparar volúmenes sin decir lo que pesa debajo |
| 5 | «Guárdame la serie y dime cómo lo cito» | `export_result`, `how_to_cite`, `query_log` | CSV o Parquet para R o Python; la cita con DOI y versión; una nota de métodos con todo lo ejecutado | reproducibilidad |

Propuesta de formato: tres o cuatro de estos ejemplos en *Usar*, como pares «usted pregunta / el
asistente hace», con **una** figura real (el ejemplo 1, rehecha con la identidad del sitio en la
Puerta 4) y el ejemplo 4 siempre presente, porque es el que enseña la prudencia. Los cinco, completos,
en el README del repositorio, que no pasa por estas puertas.

## Lo que se puede afirmar, y con qué procedencia

- 16 países, 20 herramientas, instalación en una línea, licencia MIT: el repositorio y PyPI.
- Que los datos se descargan de Dataverse y se consultan **en el equipo de quien lo usa**: el código
  (`store.py`); lo único que sale son descargas.
- Que el SQL no puede escribir ni leer otros ficheros: probado el 3-oct (`COPY` y `read_csv` bloqueados).
- Peso: ≈ 12 GB de descarga y 15 GB de base para los 16; El Salvador, 99 MB.

## Lo que NO se debe afirmar

- Que los skills son **el código exacto** que produjo los corpus depositados. No lo son: el repositorio
  publica la versión viva; la que certifica los depósitos es la instantánea del 31-ago
  (`code_snapshot/`), que no es pública. Decir «el método con el que se construyeron, en su versión
  actual».
- Que el asistente «entiende» o «analiza» el corpus por sí solo. Cuenta y busca; la interpretación,
  y la responsabilidad de citar con DOI y versión, son de quien pregunta.
- Nombres de parlamentarios en los ejemplos (directiva de divulgación).

## Dos asuntos que esta propuesta destapa y que deciden fuera de ella

1. **Errata viva en *Usar*, §6.2 (`usar.camino.p2`)**: dice que Dataverse pedirá nombre, correo,
   institución, cargo y uso previsto. Desde que el guestbook está desactivado (comprobado el 3-oct:
   `enabled: false`, descarga anónima con 200) ya no es así. Corregirla no depende de esta propuesta.
2. **Los documentos leídos dentro de turnos de la presidencia pesan en la figura principal.** Medido
   el 3-oct sobre los paquetes: la cuota de palabras de diputadas (habla, vinculadas, sexo conocido)
   en **Argentina es 15,4 % con todo y 21,4 % sin los turnos de más de 10.000 palabras** (25,4 % sin
   ellos ni la presidencia). En UY, MX, ES y CL la diferencia es de 0 a 1 punto. Si la figura de
   Inicio usa el corpus de Argentina tal cual, su valor está deprimido por anexos que el acta no
   separa. Decidir si se declara, se recalcula o se deja como está es metodología, no landing.

## Decisiones que se piden

1. ¿Opción A (sin página nueva) u opción B (página «Herramientas»)?
2. ¿Los skills se presentan solo a parlamentos y organismos, o también en *Usar* para investigadores?
3. ¿Se corrige ya la errata del formulario, aparte de esta propuesta?
4. ¿Cómo se trata lo de Argentina en la figura principal?
5. ¿Qué ejemplos van en la landing (propuesta: 1, 2 y 4, con la figura del 1)?

---

## Ampliación pedida el 2026-10-03: la parte de los skills es demasiado corta (pendiente de Puerta 1)

Observación del investigador: «no has añadido casi nada de los skills cuando hay una página entera de documentación».

**Lo que existe** (leído el 3-oct; sin nombres del padrón ni rutas personales, comprobado con `.cache/nombres_vetados.json`):
- `diaries/docs/documentation/diaries_index.html` (6-sep, ~4.100 palabras): mapa del pipeline de fuente a corpus, modelo
  AUTO · FLAG · HALT, los 13 skills del pipeline, los 8 de control, flujos de trabajo e instalación.
- `diaries/docs/documentation/pipeline_procedure_tree.html` (6-sep, ~6.300 palabras): árbol de decisiones de cada skill,
  umbrales por skill (tag 0,80/0,60; match 0,90/0,70), opciones de invocación.
- ⚠ El repositorio público `parlaibero-tools` publica la versión VIEJA de ambas (`skills/diaries-lib/docs/`, 4-jun):
  hay que actualizar la fuente única `~/.claude/skills/diaries-lib/docs/` y re-exportar.

**Propuesta para decidir:**
1. En «Herramientas», la sección de skills crece a: el recorrido de la fuente al corpus (los 13 pasos, una línea cada uno),
   el modelo de confianza AUTO · FLAG · HALT (quién decide y cuándo para), los 8 comandos de control y el registro de
   decisiones con evidencia. ≈ 600-800 palabras más, en las tres lenguas.
2. La documentación completa se publica en el repositorio (GitHub Pages de `parlaibero-tools`) y la página la enlaza:
   [Leer la documentación de los skills].
3. Alternativa: subpágina propia `/herramientas/skills/` con el mapa del pipeline.
