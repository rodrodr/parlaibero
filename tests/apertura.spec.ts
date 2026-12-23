import { test, expect, type Page } from '@playwright/test';
import { createServer } from 'node:http';
import type { AddressInfo } from 'node:net';
import { APERTURAS } from '../src/config/portada';

/**
 * La apertura rotativa de Inicio, en lo que se cita desde fuera y en lo que pasa al cambiar de pregunta.
 *
 *  · `/<lang>/#voz` es la dirección que imprimen la cita de la figura, el PNG/SVG y el LÉAME de `voz_por_camara`: tiene
 *    que enseñar ESA figura en cualquier visita, aunque viaje en un `<template>` y aunque a la visita le toque rotar.
 *  · La figura que entra después —con el botón o con un ancla— lleva su isla (nota emergente y enlace a las otras
 *    medidas), y la que ya estaba no la lleva dos veces.
 *
 * El azar se fija SIEMPRE en la última apertura, que no es ninguna de las que se piden: así un acierto no es suerte.
 */
const LANGS = ['es', 'en', 'pt'] as const;
const VOZ = APERTURAS.findIndex((a) => a.tipo === 'voz');
const anclaDe = (a: (typeof APERTURAS)[number]) => (a.tipo === 'voz' ? 'voz' : `termino-${a.familia}`);

// Sin movimiento: el salto suave mueve la página varios fotogramas, y al moverse la nota emergente se cierra sola.
test.use({ contextOptions: { reducedMotion: 'reduce' } });

/** Prepara la visita: el azar, fijo en la última apertura; y, si `repite`, el navegador ya ha pasado por Inicio. */
async function visita(page: Page, repite: boolean) {
  await page.addInitScript((r) => {
    Math.random = () => 0.999999;
    if (r) localStorage.setItem('parlaibero.portada', '1');
  }, repite);
}

/** La apertura está puesta, es la única y el elemento del ancla ha quedado arriba, a la vista. */
async function seVe(page: Page, ancla: string) {
  await expect(page.locator('h1'), 'un solo h1').toHaveCount(1);
  await expect(page.locator(`[data-actual] [id="${ancla}"]`), `la apertura trae #${ancla}`).toHaveCount(1);
  await expect.poll(() => page.locator(`[id="${ancla}"]`).evaluate((e) => Math.abs(Math.round(e.getBoundingClientRect().top))), {
    message: `la página ha ido a #${ancla}`,
  }).toBeLessThanOrEqual(8); // el cambio de fuente puede correrlo unos píxeles después del salto
}

/** Lleva la portada hasta la figura de la voz con «Otra pregunta», desde la primera apertura. */
async function hastaLaVoz(page: Page) {
  for (let i = 0; i < VOZ; i++) await page.locator('[data-otra]').click();
  await expect(page.locator('#voz')).toHaveCount(1);
}

/** Desde aquí se cuentan los manejadores que recibe cada nodo: un duplicado no se ve en la página, pero está. */
async function cuentaManejadores(page: Page) {
  await page.addInitScript(() => {
    const cuenta = new Map<EventTarget, Record<string, number>>();
    (window as any).manejadores = (nodo: EventTarget, tipo: string) => cuenta.get(nodo)?.[tipo] ?? 0;
    const original = EventTarget.prototype.addEventListener;
    EventTarget.prototype.addEventListener = function (this: EventTarget, tipo: string, ...resto: any[]) {
      const nodo = this ?? window;
      const suyos = cuenta.get(nodo) ?? {};
      suyos[tipo] = (suyos[tipo] ?? 0) + 1;
      cuenta.set(nodo, suyos);
      return (original as any).call(nodo, tipo, ...resto);
    };
  });
}

/** Con la voz puesta hay dos figuras —ella y la rejilla de cobertura—, y cada cosa está enganchada UNA vez. */
async function unaVezCadaUno(page: Page) {
  await expect.poll(() => page.evaluate(() => {
    const n = (window as any).manejadores as (nodo: EventTarget, tipo: string) => number;
    return {
      figuras: [...document.querySelectorAll('[data-figura]')].map((f) => n(f, 'pointerover')),
      rejillas: [...document.querySelectorAll('[data-rejilla]')].map((r) => n(r, 'keydown')),
      enlaces: [...document.querySelectorAll('a[data-voz-medidas]')].map((a) => n(a, 'click')),
      escape: n(document, 'keydown'),
    };
  })).toEqual({ figuras: [1, 1], rejillas: [1], enlaces: [1], escape: 1 });
}

for (const lang of LANGS) {
  for (const repite of [false, true]) {
    for (const ancla of ['voz', 'voz-medidas', anclaDe(APERTURAS[0]), anclaDe(APERTURAS[VOZ + 1])]) {
      test(`ancla de apertura · /${lang}/#${ancla} · ${repite ? 'visita repetida' : 'primera visita'}`, async ({ page }) => {
        await visita(page, repite);
        await page.goto(`${lang}/#${ancla}`);
        await page.evaluate(() => document.fonts.ready);
        await seVe(page, ancla);
      });
    }
  }

  test(`ancla de apertura · /${lang}/ · cambia sin recargar`, async ({ page }) => {
    await visita(page, false);
    await page.goto(`${lang}/`);
    await page.evaluate(() => { (window as any).sinRecargar = true; });
    // Todas, y al final otra vez la primera: es la única que no sale de un `<template>`.
    for (const a of [...APERTURAS.slice(1), APERTURAS[0]]) {
      await page.evaluate((h) => { location.hash = h; }, anclaDe(a));
      await seVe(page, anclaDe(a));
    }
    // Atrás vuelve a la anterior, que ya no está en la página.
    await page.goBack();
    await expect(page.locator(`[id="${anclaDe(APERTURAS.at(-1)!)}"]`)).toHaveCount(1);
    expect(await page.evaluate(() => (window as any).sinRecargar), 'la página no se ha recargado').toBe(true);
  });

  test(`ancla de apertura · /${lang}/ · sin ancla, o con una ajena, todo sigue igual`, async ({ page }) => {
    const errores: string[] = [];
    page.on('pageerror', (e) => errores.push(String(e)));
    await visita(page, false);
    // Primera visita: abre la primera de la lista. `%E0%A4%A` no se puede descodificar, y no debe romper nada.
    await page.goto(`${lang}/#%E0%A4%A`);
    await expect(page.locator(`[data-actual] #${anclaDe(APERTURAS[0])}`)).toHaveCount(1);
    await page.evaluate(() => { location.hash = 'rejilla'; });
    await expect(page.locator(`[data-actual] #${anclaDe(APERTURAS[0])}`)).toHaveCount(1);
    // A partir de la segunda, rota.
    await page.reload();
    await expect(page.locator(`[data-actual] #${anclaDe(APERTURAS.at(-1)!)}`)).toHaveCount(1);
    expect(errores, 'sin errores').toEqual([]);
  });

  test(`isla en la figura que entra · /${lang}/ · nota emergente y otras medidas`, async ({ page }) => {
    await visita(page, false);
    await page.goto(`${lang}/`);
    await hastaLaVoz(page);

    const punto = page.locator('#voz [data-m="0"] [data-tip]').first();
    // Primero la página en su sitio y después el puntero: la nota se cierra si la página se mueve debajo.
    await punto.scrollIntoViewIfNeeded();
    await page.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));
    await punto.hover();
    await expect(page.locator('.fig-tip')).toBeVisible();
    await expect(page.locator('.fig-tip')).toHaveText((await punto.getAttribute('data-tip'))!);

    await page.locator('a[data-voz-medidas]').click();
    const segunda = page.locator('#voz input[data-conmuta="1"]');
    await expect(segunda, 'el enlace abre la segunda medida').toBeChecked();
    await expect(segunda, 'y lleva allí el foco').toBeFocused();
    await expect(page.locator('#voz svg [data-m="1"]').first()).toBeVisible();
    // El enlace cambia el ancla: no por eso se vuelve a montar la apertura y se pierde lo elegido.
    expect(new URL(page.url()).hash).toBe('#voz-medidas');
    await expect(segunda).toBeChecked();
  });

  test(`isla en la figura que entra · /${lang}/ · sin manejadores duplicados`, async ({ page }) => {
    await visita(page, false);
    await cuentaManejadores(page);
    await page.goto(`${lang}/`);
    // Una vuelta entera y otra vez hasta la voz: la figura entra dos veces y la rejilla de abajo no se mueve de su sitio.
    for (let i = 0; i < APERTURAS.length; i++) await page.locator('[data-otra]').click();
    await hastaLaVoz(page);

    await unaVezCadaUno(page);
  });

  test(`isla en la figura que entra · /${lang}/#voz · la rejilla de abajo también, si la página llega despacio`, async ({ page, baseURL }) => {
    // Con el ancla, la figura de la voz entra mientras la página aún se lee, y su `<script>` puede ejecutarse antes de que
    // exista la rejilla de cobertura. Un servidor que parte el HTML justo antes de ella lo hace ocurrir siempre.
    const servidor = createServer(async (pet, res) => {
      const origen = await fetch(new URL(pet.url!, baseURL));
      const cuerpo = Buffer.from(await origen.arrayBuffer());
      res.writeHead(origen.status, { 'content-type': origen.headers.get('content-type') ?? 'application/octet-stream' });
      const corte = pet.url!.endsWith(`/${lang}/`) ? cuerpo.indexOf('data-figura="rejilla"') : -1;
      if (corte < 0) return res.end(cuerpo);
      res.write(cuerpo.subarray(0, cuerpo.lastIndexOf('<', corte)));
      setTimeout(() => res.end(cuerpo.subarray(cuerpo.lastIndexOf('<', corte))), 1200);
    });
    await new Promise<void>((listo) => servidor.listen(0, listo));
    try {
      await visita(page, false);
      await cuentaManejadores(page);
      await page.goto(`http://localhost:${(servidor.address() as AddressInfo).port}${new URL(baseURL!).pathname}${lang}/#voz`);
      await unaVezCadaUno(page);
    } finally {
      servidor.closeAllConnections();
      servidor.close();
    }
  });
}
