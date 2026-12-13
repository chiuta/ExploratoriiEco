// Exploratorii Eco — căutare în jurnalul de teren (fără diacritice), mesaje traduse în 8 limbi. Rulare: node tests/journal-filter.test.mjs
import {launch, check, summary} from "./_lib.mjs";
const {browser, page, st} = await launch({w: 1100, h: 900});
await page.waitForTimeout(1200);
await page.evaluate(() => { const b = document.querySelector('[data-sec="jurnal"]'); b && b.click(); });
const add = async (sp, loc, note) => { await page.fill("#jSpecies", sp); await page.fill("#jLoc", loc); await page.fill("#jNote", note); await page.click("#jAddBtn"); await page.waitForTimeout(80); };
await add("Bufniță", "Cheile Turzii", "noapte"); await add("Vulpe", "Buzău", "urmă în zăpadă"); await add("Barză", "Delta", "cuib");
const n = () => page.evaluate(() => document.querySelectorAll("#jList .journal-entry").length);
check("3 observații adăugate", await n() === 3, await n());
await page.fill("#jFilter", "bufnita"); check("filtru fără diacritice (bufnita -> Bufniță)", await n() === 1);
check("contor «1 din 3» anunțat", /1.*3/.test(await page.textContent("#jFilterInfo")), await page.textContent("#jFilterInfo"));
await page.fill("#jFilter", "BUZAU"); check("filtru pe loc, fără diferență de majuscule", await n() === 1);
await page.fill("#jFilter", "zapada"); check("filtru pe note", await n() === 1);
await page.fill("#jFilter", "zzz"); check("niciun rezultat: mesaj, nu listă", await n() === 0 && (await page.textContent("#jList")).length > 10);
await page.fill("#jFilter", ""); check("filtru gol: toate revin, info gol", await n() === 3 && (await page.textContent("#jFilterInfo")) === "");
await page.fill("#jFilter", "<img src=x onerror=1>"); check("input ostil nu injectează HTML", await page.evaluate(() => !document.querySelector("#jList img")));
await page.fill("#jFilter", "");
const seen = new Set();
for (const l of ["ro", "en", "fr", "it", "es", "pt", "de", "hu"]) {
  await page.selectOption("#langSel", l); await page.waitForTimeout(150);
  const ph = await page.getAttribute("#jFilter", "placeholder"), al = await page.getAttribute("#jFilter", "aria-label");
  check(l + ": placeholder + aria-label traduse la fel", !!ph && ph === al, [ph, al]); seen.add(ph);
  await page.fill("#jFilter", "zzz"); await page.waitForTimeout(60);
  seen.add(await page.textContent("#jList")); await page.fill("#jFilter", "");
}
check("texte distincte în cele 8 limbi (>=7 variante)", seen.size >= 14, seen.size);
check("fără erori JS", st.errs.length === 0, st.errs);
await browser.close(); summary();
