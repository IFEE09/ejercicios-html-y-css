import { expect, test } from '@playwright/test';

const solucion = 'ejercicio-1/Farid-Espadas/';

test('el índice lleva a cada solución', async ({ page }) => {
  await page.goto('');
  for (const enlace of await page.locator('li a').all()) {
    const respuesta = await page.request.get(new URL(await enlace.getAttribute('href'), page.url()).href);
    expect(respuesta.ok()).toBe(true);
  }
  await page.getByRole('link', { name: 'Farid Espadas' }).click();
  await expect(page.getByRole('heading', { name: 'Qué ver y hacer en Oahu, Hawaii.' })).toBeVisible();
});

test('todos los archivos de la solución cargan', async ({ page, baseURL }) => {
  const fallas = [];
  page.on('response', (respuesta) => {
    if (respuesta.url().startsWith(baseURL) && !respuesta.ok()) fallas.push(respuesta.url());
  });
  await page.goto(solucion, { waitUntil: 'load' });
  expect(fallas).toEqual([]);
});

test('al abrir un submenú se cierra el anterior', async ({ page }) => {
  await page.goto(solucion);
  await page.getByText('América', { exact: true }).click();
  await expect(page.getByRole('link', { name: 'Perú' })).toBeVisible();
  await page.getByText('Asia', { exact: true }).click();
  await expect(page.getByRole('link', { name: 'Japón' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Perú' })).toBeHidden();
});

test('el carrusel muestra una sola entrada y se mueve con el teclado', async ({ page }) => {
  await page.goto(solucion);
  await page.getByRole('radio', { name: 'Marrakech' }).check();
  await expect(page.getByRole('heading', { name: /Marrakech/ })).toBeVisible();
  await expect(page.getByRole('heading', { name: /Oahu/ })).toBeHidden();
  await page.keyboard.press('ArrowRight');
  await expect(page.getByRole('heading', { name: /Kioto/ })).toBeVisible();
});

test('la lupa abre la caja de búsqueda', async ({ page }) => {
  await page.goto(solucion);
  await page.locator('.busqueda label').click();
  await expect(page.getByRole('searchbox')).toBeFocused();
  await expect(page.getByRole('searchbox')).toHaveCSS('opacity', '1');
});

for (const ruta of ['', solucion]) {
  test(`${ruta || 'el índice'} cabe a lo ancho`, async ({ page }) => {
    await page.goto(ruta);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
  });
}
