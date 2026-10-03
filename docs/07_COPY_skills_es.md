# 07 · COPY ES · El método, paso a paso (`/[lang]/herramientas/skills/`) · Puerta 2

> 🔁 **2026-10-03, corrección del investigador**: «skill» NO se traduce (es la palabra de todos los arneses) y se explica
> qué es (`skills.que.definicion`). Aplicado en ES, EN y PT.
>
> ✅ **Puerta 2 SUPERADA el 2026-10-03** («Ok, acepto tus sugerencias»: títulos de lectura con el comando pequeño, la frase
> de `skills.que.persona` y el enlace al repositorio). Volcada a `02_COPY_es.md` §10 y traducida en `03_COPY_{en,pt}.md`
> (Puerta 3, a su revisión): 55 claves nuevas por lengua, 616 en total, `check-i18n --strict` en verde. Puerta 1 superada el mismo día: el investigador eligió la
> **opción 3** de `05_NARRATIVA_herramientas.md` («subpágina propia con el mapa del pipeline»). Aplica la hoja de estilo
> de `02_COPY_es.md` §0.1: usted, ninguna frase de más de treinta palabras, sin jerga de taller (ni «mobiliario» ni
> «canónico»), ninguna cifra tecleada.
>
> **Fuente**: `diaries/docs/documentation/diaries_index.html` y `pipeline_procedure_tree.html` (6-sep), que son la
> documentación técnica. Esta página no la transcribe: la cuenta para quien investiga o trabaja en un parlamento. Los
> umbrales y las fórmulas de confianza se quedan en la documentación del repositorio, que la página enlaza.
>
> Al aprobarse: se vuelca a `02_COPY_es.md` (§9.5), se traduce (Puerta 3), se mide lo que lleva `{{NUEVO:…}}` y se
> construye (Puerta 4). Publicar es suyo (Puerta 5).

---

## 1. En la página «Herramientas»

La sección «Construir o reproducir un corpus» se queda como está y gana un enlace a la subpágina:

<!-- herramientas.skills.ver -->
[Ver el método, paso a paso]

> [nota de diseño] Botón principal, tras `herramientas.skills.quien.parlamento`, antes del bloque de instalación.

---

## 2. La subpágina

<!-- skills.meta.titulo --> El método, paso a paso · ParlaIbero
<!-- skills.meta.descripcion --> Cómo se convierte un Diario de sesiones en una tabla de turnos de palabra: los pasos, quién decide en cada uno y cómo se registra cada decisión.

<!-- skills.titulo -->
El método, paso a paso

<!-- skills.entradilla -->
Cómo se convierte un Diario de sesiones en una tabla, un turno de palabra por fila. Es el mismo método con el que se hicieron los {{corpus.n}} corpus, y cualquiera puede aplicarlo.

### 2.1 Qué es

<!-- skills.que.titulo -->
Skills y código

<!-- skills.que.definicion -->
Una skill es un archivo de instrucciones que un asistente de IA sigue cuando la tarea lo pide: qué hacer, en qué orden, con qué herramientas y cuándo parar. Es la palabra con que Claude Code y otros asistentes llaman a estos archivos; por eso aquí no se traduce.

<!-- skills.que.texto -->
Son {{NUEVO:skills.n|letra}} skills de Claude Code. Cada una describe un paso: qué lee, qué hace, qué escribe y cuándo debe detenerse.

<!-- skills.que.reparto -->
El trabajo repetible lo hace código determinista: el mismo archivo da siempre el mismo resultado. El asistente solo interviene donde hace falta juicio, como un orador mal reconocido o un nombre que admite dos lecturas.

<!-- skills.que.persona -->
Y ninguna de esas decisiones es definitiva sin una persona. El método está hecho para que quien investiga vea lo que la máquina no ve.

### 2.2 El recorrido

<!-- skills.recorrido.titulo -->
De la fuente a la tabla

<!-- skills.recorrido.entrada -->
{{NUEVO:skills.pipeline_n|letra}} pasos, en este orden. Cada uno deja su resultado en una carpeta propia, de modo que se puede volver a cualquier punto sin rehacer lo anterior.

<!-- skills.fase.preparar -->
Preparar

<!-- skills.paso.bootstrap -->
**Configurar el país.** Lee unos pocos Diarios, deduce su formato —cómo se escriben las fechas, cómo se anuncia a un orador— y pregunta lo que no puede deducir.

<!-- skills.fase.texto -->
Del documento al texto

<!-- skills.paso.ocr -->
**Reconocer el texto.** Solo para los PDF escaneados. Un modelo que funciona en su equipo lee cada página; nada se envía fuera.

<!-- skills.paso.extract -->
**Extraer.** Reúne cada sesión en un texto fiel, con sus saltos de página. No corrige nada: es el punto al que siempre se puede volver.

<!-- skills.paso.correct -->
**Limpiar.** Quita cabeceras, pies y números de página, une las palabras partidas al final de línea y deja cada intervención en su párrafo.

<!-- skills.fase.sesion -->
De la sesión a los turnos

<!-- skills.paso.meta -->
**Fechar y describir la sesión.** Fecha, número, tipo, legislatura y quién preside, tramo a tramo, con los relevos.

<!-- skills.paso.dedupe -->
**Apartar duplicados.** Una misma sesión publicada dos veces se aparta, sin borrarla, antes de seguir.

<!-- skills.paso.tag -->
**Marcar los turnos.** Señala dónde empieza cada turno de palabra y quién lo toma. Es el paso más delicado, y el que tiene el umbral más exigente.

<!-- skills.paso.matrix -->
**Pasar a tabla.** Convierte el texto marcado en filas, un turno de palabra por fila, con su orden en la sesión.

<!-- skills.fase.personas -->
De los turnos a las personas

<!-- skills.paso.deputies -->
**Reunir el padrón.** La lista de quien tuvo escaño en cada legislatura, de la fuente oficial o del pase de lista.

<!-- skills.paso.match -->
**Vincular.** Une cada orador con su diputado o diputada. Lo dudoso pasa por revisión humana, y lo revisado se conserva.

<!-- skills.paso.merge -->
**Completar.** Añade a cada turno el partido, el distrito y el sexo de quien habla, según el mandato vigente aquel día.

<!-- skills.fase.publicar -->
Publicar

<!-- skills.paso.standardize -->
**Igualar.** Lleva la tabla de cada país a las mismas {{columnas.n}} columnas, con identificadores estables dentro de una edición.

<!-- skills.paso.document -->
**Documentar.** Escribe el LÉAME, el diccionario de datos, las limitaciones conocidas y los metadatos de cada país.

<!-- skills.recorrido.orden -->
El orden importa. Los duplicados se apartan antes de marcar los turnos: si no, la misma sesión contaría dos veces al aprender cómo anuncia cada cámara a sus oradores.

> [nota de diseño] El recorrido es la figura de la página: cinco fases en columna, cada paso con su número, su nombre de
> comando en monoespaciada pequeña (`/diaries-bootstrap`…) y su frase. En escritorio, las fases como bandas
> horizontales; en móvil, una sola columna. Sin cifras dentro de la figura. Los nombres de comando vienen del código,
> no del copy.

### 2.3 Quién decide

<!-- skills.confianza.titulo -->
Quién decide en cada paso

<!-- skills.confianza.texto -->
Cada paso puntúa la confianza en su propio resultado, y la puntuación decide qué pasa después.

<!-- skills.confianza.auto -->
**Sigue (AUTO).** La confianza es alta: el resultado se guarda y el proceso continúa.

<!-- skills.confianza.flag -->
**Se marca (FLAG).** El resultado vale, pero tiene dudas. El proceso continúa y el caso queda en una lista para revisarlo a mano.

<!-- skills.confianza.halt -->
**Se detiene (HALT).** La confianza no basta. Nada avanza hasta que una persona interviene.

<!-- skills.confianza.umbrales -->
Marcar los turnos y vincular a los oradores tienen umbrales más exigentes que el resto: un error ahí atribuye palabras a quien no las dijo.

### 2.4 Control

<!-- skills.control.titulo -->
Para controlar el proceso

<!-- skills.control.entrada -->
Además de los pasos, {{NUEVO:skills.control_n|letra}} skills sirven en cualquier momento.

<!-- skills.control.status -->
**Estado.** Qué está hecho, qué espera revisión y qué se ha detenido, por país y por sesión.

<!-- skills.control.review -->
**Revisión.** Recorre uno a uno los casos marcados: aceptar, corregir, saltar.

<!-- skills.control.feedback -->
**Corrección.** Aplica un arreglo a una sesión, a un tramo de sesiones o a todo un paso, y marca lo que hay que rehacer.

<!-- skills.control.decide -->
**Decisión.** Registra una decisión de método con su evidencia medida. Sin evidencia no se guarda.

<!-- skills.control.validate -->
**Validación.** Toma una muestra al azar y la revisa, para medir los errores que el proceso no ve.

<!-- skills.control.report -->
**Informe.** Reúne en un documento lo hecho en un país, con sus decisiones y sus cifras.

<!-- skills.control.teach -->
**Guía.** Explica el método a quien empieza y le propone por dónde seguir.

<!-- skills.control.refine -->
**Mejora.** Corrige una skill a partir de lo que se observó al usarla, y deja escrito el cambio.

### 2.5 Las decisiones

<!-- skills.decisiones.titulo -->
Cada decisión, con su prueba

<!-- skills.decisiones.texto -->
Toda decisión que alguien podría discutir después se escribe en el momento: qué se decidió, qué alternativas había y qué medida lo justifica.

<!-- skills.decisiones.superadas -->
Las decisiones superadas no se borran: se marcan y se enlazan desde la que las sustituye. De ese registro sale, generado, el documento de metodología del proyecto.

### 2.6 Para empezar

<!-- skills.empezar.titulo -->
Para empezar

<!-- skills.empezar.texto -->
Instale las skills, abra Claude Code en la carpeta de su proyecto y pida la guía. Le preguntará qué tiene y le dirá por dónde seguir.

```bash
git clone https://github.com/rodrodr/parlaibero-tools.git
cd parlaibero-tools
bash install_skills.sh
```

<!-- skills.empezar.guia -->
Después, dentro de Claude Code: `/diaries-teach` para la guía, o `/diaries-bootstrap` para configurar un país.

<!-- skills.empezar.pide -->
Pide Claude Code, Python y, solo para los PDF escaneados, Ollama, que reconoce el texto en su equipo. Las skills están escritas en español.

<!-- skills.empezar.doc -->
La documentación técnica, con las fórmulas de confianza y las opciones de cada paso, está en el repositorio. [Ver el repositorio]

<!-- skills.empezar.noes -->
Es el método tal como se aplicó, en su versión actual. La copia exacta del código que produjo cada edición publicada se conserva aparte.

---

## Anexo A · Recuento

≈ 921 palabras de lectura, sin el bloque de código ni los nombres de comando.

## Anexo B · Marcadores nuevos

| marcador | valor | de dónde sale |
|---|---|---|
| `skills.pipeline_n` | 13 | instrucciones del recorrido: `parlaibero-tools/skills/` cotejado con la lista del instalador (`PIPELINE_SKILLS` de `diaries-lib/install.sh`) |
| `skills.control_n` | 8 | ídem, `CONTROL_SKILLS` |
| `skills.n` | 21 | ya medido (Puerta 4 de «Herramientas») |

Los tres se miden en `medir_ejemplos_mcp.py`, y la puerta 9 de `exportar_sitio.py` exige que la suma de los dos
primeros sea el tercero.

## Anexo C · Preguntas para usted

1. Los nombres de los pasos en la copy son de lectura («Limpiar», «Vincular»); el nombre del comando
   (`/diaries-correct`) va pequeño al lado. ¿Le parece, o prefiere el comando como título?
2. «El método está hecho para que quien investiga vea lo que la máquina no ve» (`skills.que.persona`): ¿lo suscribe?
3. ¿Enlazamos la documentación técnica al repositorio en general (propuesta) o directamente al archivo HTML?
