# 06 · COPY ES · Herramientas, enlaces y errata del formulario (Puerta 2)

> ✅ **Puerta 2 SUPERADA el 2026-10-03** («apruebo, traduce tú y yo reviso»). Volcado a `02_COPY_es.md` (§9 y los
> enlaces) y traducido en `03_COPY_en.md` y `03_COPY_pt.md`, pendientes de SU revisión (Puerta 3). Tres ajustes de
> precisión al volcar, avisados: «Después, en Claude Code, una línea»; «el {{…}} de las palabras está» (artículo del
> porcentaje, hoja de estilo §0.1.5); «COP25» → «la cumbre del clima de Madrid» (la puerta no admite dígitos en prosa).
> Comprobado: `check-i18n --strict` sobre los JSON generados en temporal, 557 claves en las tres lenguas, mismos
> marcadores, ningún número tecleado. `src/i18n/` aún NO se ha regenerado: se hace al construir (Puerta 4). Aplica la hoja de estilo de `02_COPY_es.md` §0.1.
> Al aprobarse se vuelca a `02_COPY_es.md` (que sigue siendo el documento único) y de ahí a `src/i18n/`
> con `scripts/copy2i18n.py`. Después: EN y pt-BR (Puerta 3), datos y la figura (Puerta 4),
> publicación (Puerta 5, suya).

**Decisiones del investigador (2026-10-03), no re-litigar:**
1. Página propia, **«Herramientas»**, como pestaña nueva del menú.
2. Los skills se presentan **a investigadores y a parlamentos y organismos**.
3. Se **actualiza** todo lo que dice que Dataverse pide un formulario: el guestbook está desactivado.
4. La figura de Inicio y Argentina **se dejan como están**.
5. Ejemplos de uso **de un país y comparados**.

**Cifras.** Ninguna se teclea: van como `{{NUEVO:…}}` y se miden en la Puerta 4 sobre los datos
**publicados**, con la versión publicada del MCP. Los valores provisionales (medidos el 3-oct sobre
los paquetes locales) están en el Anexo B, solo para que usted juzgue los ejemplos.

---

## 1. Menú

<!-- comun.nav.herramientas --> [Herramientas]

> [nota de diseño] Sexta pestaña, a la derecha de «Explorador». En anchos estrechos va al menú como las
> demás. La mención de la AEI y su comprobación (`check-funding.mjs`) se extienden a la página nueva.

## 2. Herramientas (`/[lang]/herramientas/`)

<!-- herramientas.meta.titulo --> Herramientas · ParlaIbero
<!-- herramientas.meta.descripcion --> Preguntar a los {{corpus.n}} corpus desde un asistente de IA, y el método con el que se construyeron, abierto para reproducirlo o ampliarlo.

<!-- herramientas.titulo -->
Herramientas

<!-- herramientas.entradilla -->
Dos herramientas abiertas. Una sirve para preguntar a los datos sin programar. La otra, para construir un corpus como este.

### 2.1 Preguntar a los datos desde un asistente de IA

<!-- herramientas.mcp.titulo -->
Preguntar a los datos desde un asistente de IA

<!-- herramientas.mcp.que -->
Un asistente de IA, como Claude, puede consultar los {{corpus.n}} corpus por usted. Escriba la pregunta con sus palabras. El asistente busca, cuenta y le devuelve cifras, pasajes y gráficos.

<!-- herramientas.mcp.como -->
Lo hace con un conector abierto, `parlaibero-mcp`. MCP es el estándar con el que los asistentes usan herramientas externas. Funciona con Claude, ChatGPT en su aplicación de escritorio, Antigravity, OpenCode, Cursor y otros.

<!-- herramientas.mcp.instalar.titulo -->
Instalarlo

<!-- herramientas.mcp.instalar -->
Necesita `uv`, un instalador gratuito de Python. Después, una línea:

```bash
claude mcp add parlaibero -s user -- uvx parlaibero-mcp
```

<!-- herramientas.mcp.instalar.otros -->
Para otros programas, el LÉAME (`README`) del repositorio trae la configuración. [Ver el repositorio]

<!-- herramientas.mcp.local -->
Los datos se descargan de Harvard Dataverse a su equipo y se consultan allí. Sus preguntas no salen de su equipo hacia nosotros. Los {{corpus.n}} países ocupan unos {{NUEVO:mcp.disco}}; El Salvador, {{pais.sv.csv}}.

> [nota de diseño] La frase «Sus preguntas no salen…» es exacta para el conector: no envía nada a
> ParlaIbero. Lo que el usuario escribe sí llega al proveedor de su asistente, como cualquier conversación;
> no lo decimos porque no es nuestro, pero tampoco afirmamos más de lo que el conector garantiza.

<!-- herramientas.mcp.hace.titulo -->
Lo que puede pedirle

<!-- herramientas.mcp.hace -->
- Cuántas veces se dice una palabra o una frase, año a año, en una cámara o en varias.
- Cuándo aparece un término por primera vez en cada cámara, y quién lo dijo.
- Qué palabras distinguen a dos grupos: diputadas y diputados, dos partidos, dos periodos.
- Cuánto habla cada grupo frente a su peso en la cámara.
- Los pasajes en su contexto, para leerlos.
- La serie lista para R o Python, su gráfico y la cita de cada conjunto.

<!-- herramientas.mcp.avisa.titulo -->
Lo que le avisa

<!-- herramientas.mcp.avisa -->
El conector conoce los límites medidos de cada corpus y los dice. Avisa cuando un año tiene poca base, cuando quien preside domina una comparación y cuando documentos leídos en el pleno inflan un recuento.

<!-- herramientas.mcp.noes -->
Cuenta y busca; no interpreta. La lectura, y citar cada conjunto con su DOI y su edición, son de quien pregunta.

### 2.2 Ejemplos

<!-- herramientas.ejemplos.titulo -->
Ejemplos

<!-- herramientas.ejemplos.entrada -->
Preguntas reales, escritas como las escribiría usted. Debajo, lo que hace el asistente y lo que devuelve.

> [nota de diseño] Tarjetas en dos grupos con su rótulo: «Una cámara» y «Varias cámaras». Cada tarjeta: la
> pregunta en grande, entre comillas · «Qué hace» en una línea · «Qué obtiene» con la cifra · el nombre de la
> herramienta en monoespaciada pequeña, para quien quiera repetirlo. Sin nombres de parlamentarios.
> La única figura es la del ejemplo 4, rehecha con la identidad del sitio (Puerta 4).

<!-- herramientas.ejemplos.uno.rotulo -->
Una cámara

<!-- herramientas.ej1.pregunta -->
«¿Cuándo se habla de vacancia presidencial en el Congreso de Perú?»

<!-- herramientas.ej1.hace -->
Cuenta la palabra año a año, por millón de palabras dichas.

<!-- herramientas.ej1.obtiene -->
Una serie con picos en {{NUEVO:ej1.picos}}: los años de las mociones de vacancia. Con su gráfico, listo para un artículo.

<!-- herramientas.ej1.herramienta --> `ngram_viewer`

<!-- herramientas.ej2.pregunta -->
«En la Cámara de Diputados de México, ¿quién habla de paridad?»

<!-- herramientas.ej2.hace -->
Cuenta la palabra por sexo desde {{NUEVO:ej2.desde}} y la divide por todo lo que dice cada grupo.

<!-- herramientas.ej2.obtiene -->
Las diputadas la dicen {{NUEVO:ej2.f}} veces por millón de palabras; los diputados, {{NUEVO:ej2.m}}.

<!-- herramientas.ej2.herramienta --> `term_frequency`

<!-- herramientas.ej3.pregunta -->
«¿Qué palabras distinguen a diputadas y diputados en el Congreso de los Diputados entre {{NUEVO:ej3.desde}} y {{NUEVO:ej3.hasta}}?»

<!-- herramientas.ej3.hace -->
Compara el vocabulario de los dos grupos. Avisa de que quien preside domina la comparación, y la repite sin la presidencia.

<!-- herramientas.ej3.obtiene -->
Con la presidencia, gana el vocabulario de las votaciones: {{NUEVO:ej3.con}}. Sin ella, entre las primeras: {{NUEVO:ej3.sin}}.

<!-- herramientas.ej3.herramienta --> `distinctive_words`

<!-- herramientas.ejemplos.varios.rotulo -->
Varias cámaras

<!-- herramientas.ej4.pregunta -->
«¿Cuándo llega la palabra feminicidio, o femicidio, a cada parlamento?»

<!-- herramientas.ej4.hace -->
Busca las dos formas a la vez y fecha su primera aparición en cada cámara, con el turno que la contiene.

<!-- herramientas.ej4.obtiene -->
Llega a {{NUEVO:ej4.n|letra}} cámaras entre {{NUEVO:ej4.primera}} y {{NUEVO:ej4.ultima}}. Si se busca solo «feminicidio», Guatemala casi desaparece después de {{NUEVO:ej4.gt_corte}}: su ley dice «femicidio».

<!-- herramientas.ej4.herramienta --> `term_counter` · `ngram_viewer`

<!-- herramientas.ej5.pregunta -->
«Compara cuánto se habla de cambio climático en los parlamentos de España, Portugal y América Latina.»

<!-- herramientas.ej5.hace -->
Suma las formas en español y en portugués, y dibuja una línea por cámara.

<!-- herramientas.ej5.obtiene -->
{{NUEVO:ej5.n_pico|letra}} cámaras tienen su máximo en {{NUEVO:ej5.anio}}, el año de la COP25.

<!-- herramientas.ej5.herramienta --> `ngram_viewer`

<!-- herramientas.ej6.pregunta -->
«¿Se habla más de corrupción en Argentina o en España?»

<!-- herramientas.ej6.hace -->
Antes de comparar, revisa la base. Avisa de que en Argentina {{NUEVO:ej6.pct_largos}} de las palabras están en turnos de más de diez mil, casi siempre documentos leídos.

<!-- herramientas.ej6.obtiene -->
Sin esos turnos, la tasa de Argentina en {{NUEVO:ej6.anio}} pasa de {{NUEVO:ej6.antes}} a {{NUEVO:ej6.despues}} por millón; la de España no cambia. La comparación honesta es la segunda.

<!-- herramientas.ej6.herramienta --> `coverage` · `ngram_viewer`

<!-- herramientas.ejemplos.cierre -->
Cada respuesta lleva la edición de los datos que usó. El asistente le puede escribir también una nota de métodos con todo lo que ha ejecutado.

### 2.3 Construir o reproducir un corpus

<!-- herramientas.skills.titulo -->
Construir o reproducir un corpus

<!-- herramientas.skills.que -->
El método con el que se construyeron los {{corpus.n}} corpus está publicado. Son {{NUEVO:skills.n|letra}} instrucciones para Claude Code y el código que ejecutan.

<!-- herramientas.skills.recorrido -->
Llevan un Diario de sesiones desde el PDF escaneado o el HTML hasta las {{columnas.n}} columnas de ParlaIbero. Reconocimiento de texto, limpieza, oradores, vinculación con el padrón y documentación, con un registro de cada decisión.

<!-- herramientas.skills.quien.titulo -->
Para quién

<!-- herramientas.skills.quien.investigacion -->
**Para investigar.** Reproduzca el proceso de un país, revise una decisión de método o añada años, comisiones u otra cámara con el mismo formato.

<!-- herramientas.skills.quien.parlamento -->
**Para un parlamento o un organismo.** Convierta los Diarios de su cámara en una tabla consultable, turno por turno, sin depender de nosotros.

<!-- herramientas.skills.pide -->
Pide Claude Code, Python y, para los PDF escaneados, Ollama, que reconoce el texto en su equipo. Las instrucciones están en español.

```bash
git clone https://github.com/rodrodr/parlaibero-tools.git
cd parlaibero-tools
bash install_skills.sh
```

<!-- herramientas.skills.noes -->
Es el método tal como se aplicó, en su versión actual; no es una aplicación cerrada. La copia exacta del código que produjo cada edición publicada se conserva aparte.

[Ver el repositorio]

### 2.4 Licencia y cita

<!-- herramientas.licencia -->
El código es abierto, con licencia MIT. Si lo usa en un trabajo, cite el software como indica su archivo `CITATION.cff` y cite además el conjunto de cada país con su DOI.

---

## 3. Enlaces desde otras páginas

### 3.1 Usar los datos · §6.1 «Por dónde empezar» — un cuarto camino

<!-- usar.empezar.s4.titulo -->
Con un asistente de IA

<!-- usar.empezar.s4.texto -->
Pregunte con sus palabras: el asistente busca, cuenta y le devuelve cifras, pasajes y gráficos. Avisa de los límites de cada corpus.

[Ver las herramientas]

> [nota de diseño] Va cuarto, después de «Con métodos de texto». No sustituye a ninguno de los tres.

### 3.2 Para parlamentos y organismos · cierre

<!-- instituciones.cierre.construir -->
¿Quiere el mismo formato para sus comisiones o para otra cámara? El método está publicado y es abierto. [Ver las herramientas]

> [nota de diseño] Entre `instituciones.cierre.estabilidad` y `instituciones.cierre.contacto`.

### 3.3 Metodología · donde se describe el proceso

<!-- metodologia.codigo -->
El método completo, con su código, está publicado para reproducirlo o ampliarlo. [Ver las herramientas]

> [nota de diseño] Una sola frase. El lugar exacto lo decide usted: propongo el final de la sección que
> describe la cadena de procesamiento.

---

## 4. Errata del formulario — todo lo que cambia

Desde que el guestbook está desactivado (comprobado el 3-oct: `enabled: false`; la descarga anónima
devuelve 200), Harvard Dataverse **no pide datos** para descargar. Propuesta: **retirar el aviso en
todas partes**, no sustituirlo por otro; un sitio que avisa de que no hay formulario sigue hablando
del formulario. Si un día se reactiva, todo vuelve desde git.

| unidad | hoy | propuesta |
|---|---|---|
| `glosario.formulario` | «Formulario de descarga. Lo que Harvard Dataverse pide…» | **se retira** |
| `glosario` «Datos de la figura» | «…Son agregados y se descargan sin formulario.» | «…Son agregados.» |
| `comun.fija.formulario` | «Antes de descargar, Harvard Dataverse le pedirá nombre, correo, institución, cargo y uso previsto.» | **se retira**, con sus seis repeticiones (`↺`) en Inicio, ficha de país, Metodología, Explorador |
| `comun.fija.formulario.motivo` | «Nos gustaría conocer a quienes usan los datos…» | **se retira** (decisión del investigador) |
| `comun.fija.sin_formulario` | «Sin formulario: son datos agregados.» | «Son datos agregados.» |
| `comun.fig.datos.nota` | «CSV y Excel, con su LÉAME. Sin formulario: son datos agregados.» | «CSV y Excel, con su LÉAME. Son datos agregados.» |
| Inicio §2.6 | «…en el explorador: {{pais.sv.csv}}, de … a …, con formulario.» | «…de {{pais.sv.inicio}} a {{pais.sv.fin}}.» |
| Metodología §5 | «Pruébelo. Descargue los datos de la figura de apertura… Sin formulario.» | se quita «Sin formulario.» |
| `usar.camino.p2` | «**Antes del clic.** Antes de descargar, Harvard Dataverse le pedirá… Los datos de las figuras no lo piden.» | **se retira el paso**; el camino queda en tres pasos |
| `instituciones.parlamento.paso1` | «Elija su cámara. Antes de descargar, Harvard Dataverse le pedirá… De los … archivos necesita uno…» | «Elija su cámara. De los {{paquete.ficheros}} archivos necesita uno: el que termina en `_interventions.csv`.» |
| `instituciones.organismo.sellleva` | «…en CSV y Excel, sin formulario.» | «…en CSV y Excel.» |
| Anexo A (recuento) | «Avisos de uso: el formulario y los límites del explorador suman 31 palabras.» | se recuenta en la Puerta 4 |
| Notas de diseño y comentarios del código | «El aviso del formulario va SIEMPRE encima…» (`usar.astro`, copy §1.2, §2.6, fichas, §8) | se retiran; el orden de la lista de cámaras de `usar` ya no depende del aviso |

> En EN y pt-BR, las mismas unidades (Puerta 3). Ninguna cifra depende de este cambio, salvo el recuento
> de palabras del Anexo A.

---

## Anexo A · Recuento

Página «Herramientas», sin código ni rótulos de herramienta: **≈ 1.535 palabras** (contador en memoria
sobre este borrador). No hay umbral fijado para esta página; Inicio tiene 700 y Metodología ≈ 1.500-1.800.
Los seis ejemplos son casi la mitad: con cuatro, la página bajaría a unas 1.250.

## Anexo B · Marcadores nuevos y su valor provisional (3-oct, paquetes locales)

| marcador | provisional | de dónde sale |
|---|---|---|
| `mcp.disco` | 27 GB (12 de descarga + 15 de base) | descarga de los 16 + tamaño de la base |
| `skills.n` | 21 | `skills/` del repositorio |
| `ej1.picos` | 2017, 2018, 2020 y 2022 | `ngram_viewer("vacancia", PE)`, cuatro máximos sin año de base escasa |
| `ej2.desde` · `ej2.f` · `ej2.m` | 2014 · 74,8 · 22,3 | `term_frequency("paridad", MX, desde 2014, por sexo)` |
| `ej3.desde` · `ej3.hasta` · `ej3.con` · `ej3.sin` | 2016 · 2023 · votación, votos, pausa · mujeres, violencia, igualdad, género | `distinctive_words(sexo, F/M, ES, 2016-2023)`. Lista completa, en su orden: con presidencia *votación, votos, pausa, parlamentario, favor, grupo, siguiente, resultado*; sin ella *mujeres, las, violencia, personas, igualdad, sexual, género, familias*. La copy nombra cuatro sustantivos de los ocho primeros y lo dice («entre las primeras»). ⚠ Desde 2023 entran palabras en catalán (*per, els*): las lenguas cooficiales se admiten en el pleno; por eso el ejemplo acaba en 2023 |
| `ej4.n` · `ej4.primera` · `ej4.ultima` · `ej4.gt_corte` | 13 · 2001 (Costa Rica) · 2018 (El Salvador) · 2009 | `term_counter("feminicidio+femicidio", 13 cámaras latinoamericanas)`. Guatemala, solo «feminicidio»: 23,7 por millón en 2008, 1,0 en 2009 y 0 en 2010-2025 salvo dos años con 0,7; «femicidio» sigue entre 0,8 y 39 |
| `ej5.n_pico` · `ej5.anio` | 5 (Argentina, Chile, Rep. Dominicana, España, Portugal) · 2019 | `ngram_viewer` con las formas en español y portugués; máximo de cada cámara entre 2000 y 2023, sin años de base escasa. Comprobado con el máximo exacto de las 16 |
| `ej6.pct_largos` · `ej6.anio` · `ej6.antes` · `ej6.despues` | 54 % · 2010 · 18,6 · 31,3 | `coverage` y `ngram_viewer("corrupción", AR+ES)` con y sin `max_turn_words` |

> ⚠ `ej5`: «el año de la COP25» es contexto, no medición. Se mantiene solo si en la Puerta 4 el máximo de esas
> cámaras sigue cayendo en 2019; si no, la frase pierde el inciso. ⚠ `ej4`: una primera aparición puede ser
> una mención aislada; en la Puerta 4 se lee el turno de cada una antes de publicarla.

## Anexo C · Respuestas del investigador (2026-10-03)

1. **Programas:** «Claude, ChatGPT, Antigravity, OpenCode, Cursor, etc.». Comprobado el 3-oct que todos admiten
   un servidor MCP local: ChatGPT **solo en su aplicación de escritorio** (configuración compartida con Codex,
   `~/.codex/config.toml`; la web solo admite servidores remotos), por eso la copy lo dice. Fuentes: documentación
   de OpenAI (`learn.chatgpt.com/docs/extend/mcp`), de Antigravity (`antigravity.google/docs/mcp`) y de OpenCode.
2. **Formulario:** se retira en todas partes (tabla de la sección 4).
3. **Línea del motivo:** se retira.
4. **Ejemplos:** los seis.
