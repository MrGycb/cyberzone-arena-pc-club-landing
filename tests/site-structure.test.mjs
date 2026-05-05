import { readFile } from "node:fs/promises";
import assert from "node:assert/strict";

const root = new URL("../", import.meta.url);

async function readProjectFile(path) {
  return readFile(new URL(path, root), "utf8");
}

async function testLandingPageContent() {
  const html = await readProjectFile("index.html");
  const requiredTexts = [
    "CyberZone Arena",
    "Главная",
    "Залы",
    "Тарифы",
    "Турниры",
    "Бронь",
    "Контакты",
    "CyberZone Arena — твоя территория игры",
    "Забронировать место",
    "Смотреть тарифы",
    "Standard Zone",
    "Pro Zone",
    "VIP Room",
    "Team Room",
    "Console Zone",
    "Counter-Strike 2",
    "Dota 2",
    "Valorant",
    "Демонстрационный проект для портфолио"
  ];

  for (const text of requiredTexts) {
    assert.match(html, new RegExp(text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")));
  }
}

async function testBookingFormFields() {
  const html = await readProjectFile("index.html");
  const requiredFields = [
    'name="name"',
    'name="phone"',
    'name="date"',
    'name="time"',
    'name="people"',
    'name="zone"',
    'name="comment"'
  ];

  for (const field of requiredFields) {
    assert.match(html, new RegExp(field));
  }
}

async function testResponsiveStyles() {
  const css = await readProjectFile("styles.css");

  assert.match(css, /overflow-x:\s*hidden/);
  assert.match(css, /@media\s*\(min-width:\s*760px\)/);
  assert.match(css, /\.nav-toggle/);
  assert.match(css, /\.reveal/);
  assert.match(css, /\.site-header\s*>\s*\.header-cta\s*{/);
  assert.match(css, /\.booking-copy h2,\s*\.contact-info h2\s*{/);
  assert.match(css, /grid-template-columns:\s*minmax\(0,\s*0\.78fr\)\s*minmax\(22rem,\s*1\.22fr\)/);
}

await testLandingPageContent();
await testBookingFormFields();
await testResponsiveStyles();

console.log("Site structure checks passed.");
