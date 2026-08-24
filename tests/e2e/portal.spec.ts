import { expect, test } from "@playwright/test";
test("početna vodi do lekcije", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "Engleski",
  );
  await page.getByRole("link", { name: "Počni od prvih koraka" }).click();
  await expect(page).toHaveURL(/\/nivoi\/pre-a1\//);
  await page.getByRole("link", { name: /Hello! My name is/ }).click();
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Hello!");
});
test("vežba prikazuje objašnjenje", async ({ page }) => {
  await page.goto("/nivoi/a1/clanovi-a-an-the/");
  const exercise = page
    .getByRole("heading", { name: "Proveri razumevanje" })
    .locator("..");
  await exercise.getByRole("radio", { name: "an", exact: true }).check();
  await exercise
    .getByRole("button", { name: "Proveri odgovor" })
    .first()
    .click();
  await expect(exercise.getByRole("status").first()).toContainText("Tačno");
});
test("tema se čuva lokalno", async ({ page }) => {
  await page.goto("/");
  await page
    .getByRole("button", { name: /Promeni svetlu ili tamnu temu/ })
    .click();
  await expect(page.locator("html")).toHaveClass(/dark/);
  await page.reload();
  await expect(page.locator("html")).toHaveClass(/dark/);
});
test("početna pretraga prosleđuje upit i nalazi lekciju", async ({ page }) => {
  await page.goto("/");
  await page
    .getByRole("searchbox", { name: "Pretraži portal", exact: true })
    .fill("present perfect");
  await page.getByRole("button", { name: "Pretraži" }).click();
  await expect(page).toHaveURL(/pretraga\/\?q=present\+perfect/);
  await expect(
    page.getByText("Present Perfect or Past Simple?", { exact: true }),
  ).toBeVisible();
});
test("rečnik se pregledava po slovu bez učitavanja cele liste", async ({
  page,
}) => {
  await page.goto("/recnik/");
  await page.getByRole("link", { name: /Reči na slovo A/ }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Slovo A");
  await page
    .getByRole("searchbox", { name: "Filtriraj ovo slovo" })
    .fill("able");
  await page.getByRole("link", { name: /able/ }).first().click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("able");
});
test("veliki rečnik učitava izvorni unos iz paketa po slovu", async ({
  page,
}) => {
  await page.goto("/recnik/pojam/?rec=aboard");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("aboard");
  await expect(page.getByText(/Izvor|Dvojezični|oblik/i).first()).toBeVisible();
});
test("kviz završava test i čuva rezultat lokalno", async ({ page }) => {
  await page.goto("/kvizovi/pre-a1/");
  for (let index = 0; index < 15; index += 1) {
    await page.getByRole("radio").first().check();
    await page
      .getByRole("button", {
        name: index === 14 ? "Završi i prikaži rezultat" : "Potvrdi i nastavi",
      })
      .click();
  }
  await expect(page.getByRole("heading", { name: /\/15/ })).toBeVisible();
  const saved = await page.evaluate(() =>
    localStorage.getItem("nauci-engleski:quiz:level-pre-a1"),
  );
  expect(saved).toContain('"attempts":1');
});
test("glavna navigacija radi na desktopu i u mobilnom meniju", async ({
  page,
}) => {
  await page.goto("/");
  if ((page.viewportSize()?.width ?? 1280) < 1024) {
    await page.getByLabel("Otvori ili zatvori meni").click();
  }
  await page.getByRole("link", { name: "Gramatika", exact: true }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Program gramatike",
  );
});
