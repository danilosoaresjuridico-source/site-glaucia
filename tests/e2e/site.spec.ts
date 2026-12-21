import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const serviceSlugs = [
  "consulta-integrativa",
  "mapeamento-bioinformacional",
  "biorressonancia",
  "agua-vitalizada",
  "toque-bioeletroquantico",
  "relaxamento-neurofuncional",
  "terreno-biologico",
];

const kitSlugs = [
  "kit-acalmamento",
  "kit-renovacao",
  "kit-recomposicao",
  "kit-acolhimento",
  "kit-clareza",
  "kit-fluxo",
  "kit-autoafeto",
];

const keyPaths = [
  "/",
  "/kit",
  "/kit/kit-acalmamento",
  "/kit/kit-recomposicao",
  "/servicos/consulta-integrativa",
  "/servicos/mapeamento-bioinformacional",
  "/servicos/relaxamento-neurofuncional",
];

const redirects = [
  ["/index.html", "/"],
  ["/servico-consulta-integrativa.html", "/servicos/consulta-integrativa"],
  ["/servico-mapeamento-bioinformacional.html", "/servicos/mapeamento-bioinformacional"],
  ["/servico-biorressonancia.html", "/servicos/biorressonancia"],
  ["/servico-agua-vitalizada.html", "/servicos/agua-vitalizada"],
  ["/servico-toque-bioeletroquantico.html", "/servicos/toque-bioeletroquantico"],
  ["/servico-relaxamento-neurofuncional.html", "/servicos/relaxamento-neurofuncional"],
  ["/servico-terreno-biologico.html", "/servicos/terreno-biologico"],
] as const;

test("todas as rotas públicas respondem", async ({ request }) => {
  for (const path of [
    "/",
    "/kit",
    "/robots.txt",
    "/sitemap.xml",
    "/manifest.webmanifest",
    ...serviceSlugs.map((slug) => `/servicos/${slug}`),
    ...kitSlugs.map((slug) => `/kit/${slug}`),
  ]) {
    const response = await request.get(path);
    expect(response.status(), path).toBe(200);
  }
});

test("URLs HTML antigas redirecionam diretamente com 308", async ({ request }) => {
  for (const [source, destination] of redirects) {
    const response = await request.get(source, { maxRedirects: 0 });
    expect(response.status(), source).toBe(308);
    expect(response.headers().location, source).toBe(destination);
  }
});

test("serviço suspenso de homecare leva à lista de serviços e sai do sitemap", async ({ request }) => {
  for (const path of ["/servicos/enfermagem-homecare", "/servico-enfermagem-homecare.html"]) {
    const response = await request.get(path, { maxRedirects: 0 });
    expect(response.status(), path).toBe(307);
    expect(response.headers().location, path).toBe("/#servicos");
  }
  expect(await (await request.get("/sitemap.xml")).text()).not.toContain("homecare");
});

test("slug de kit desconhecido retorna 404 real", async ({ request }) => {
  const response = await request.get("/kit/kit-inexistente");
  expect(response.status()).toBe(404);
});

test("catálogo agrupa ativos primeiro com cards alinhados e responsivos", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/kit");

  const allCards = page.locator("[data-kit-card]");
  await expect(allCards).toHaveCount(7);
  expect(await allCards.evaluateAll((cards) => cards.map((card) => card.getAttribute("data-kit-card")))).toEqual([
    "KF-01",
    "KF-05",
    "KF-02",
    "KF-04",
    "KF-03",
    "KF-06",
    "KF-07",
  ]);

  const available = page.locator('[data-kit-group="available"] [data-kit-card]');
  const upcoming = page.locator('[data-kit-group="upcoming"] [data-kit-card]');
  await expect(available).toHaveCount(2);
  await expect(upcoming).toHaveCount(5);
  expect(await available.locator("h3").allTextContents()).toEqual([
    "Kit Frequencial de Acalmamento Interior",
    "Kit Frequencial de Renovação e Leveza",
  ]);
  expect(await upcoming.locator("h3").allTextContents()).toEqual([
    "Kit Frequencial de Recomposição Interior",
    "Kit Frequencial de Acolhimento e Vitalidade",
    "Kit Frequencial de Clareza e Ânimo",
    "Kit Frequencial de Clareza e Fluxo",
    "Kit Frequencial de Autoafeto e Alegria Suave",
  ]);

  const activeGeometry = await available.evaluateAll((cards) => cards.map((card) => {
    const cardRect = card.getBoundingClientRect();
    const wrapperRect = card.parentElement!.getBoundingClientRect();
    return { cardHeight: cardRect.height, wrapperHeight: wrapperRect.height, x: cardRect.x, y: cardRect.y };
  }));
  expect(Math.abs(activeGeometry[0].y - activeGeometry[1].y)).toBeLessThanOrEqual(1);
  expect(activeGeometry[0].x).toBeLessThan(activeGeometry[1].x);
  expect(Math.abs(activeGeometry[0].cardHeight - activeGeometry[1].cardHeight)).toBeLessThanOrEqual(1);
  expect(activeGeometry.every(({ cardHeight, wrapperHeight }) => Math.abs(cardHeight - wrapperHeight) <= 1)).toBe(true);

  const upcomingGeometry = await upcoming.evaluateAll((cards) => cards.map((card) => {
    const rect = card.getBoundingClientRect();
    return { height: rect.height, y: Math.round(rect.y) };
  }));
  for (const rowY of new Set(upcomingGeometry.map(({ y }) => y))) {
    const rowHeights = upcomingGeometry.filter(({ y }) => y === rowY).map(({ height }) => height);
    expect(Math.max(...rowHeights) - Math.min(...rowHeights)).toBeLessThanOrEqual(1);
  }

  await page.setViewportSize({ width: 360, height: 800 });
  const mobileGeometry = await allCards.evaluateAll((cards) => cards.map((card) => {
    const rect = card.getBoundingClientRect();
    return { right: rect.right, width: rect.width, x: rect.x, y: rect.y };
  }));
  expect(new Set(mobileGeometry.map(({ y }) => Math.round(y))).size).toBe(7);
  expect(mobileGeometry.every(({ right, width, x }) => x >= 0 && right <= 360 && width > 0)).toBe(true);

  // Fechar a página enquanto o `next start` local gera uma imagem pela primeira vez
  // deixa essa imagem travada até reiniciar o servidor, derrubando os testes seguintes.
  await page.waitForLoadState("networkidle");
});

test("contato exibe ícones locais e preserva links acessíveis", async ({ page }) => {
  await page.goto("/#contato");
  for (const [network, href, label] of [
    ["whatsapp", /^https:\/\/wa\.me\/5517996823466/, "(17) 99682-3466"],
    ["instagram", "https://instagram.com/terapiaglau", "@terapiaglau"],
  ] as const) {
    const link = page.locator(`[data-contact-link="${network}"]`);
    await expect(link).toHaveAttribute("href", href);
    await expect(link).toContainText(label);
    const icon = link.locator("svg");
    await expect(icon).toBeVisible();
    await expect(icon).toHaveAttribute("aria-hidden", "true");
    await expect(icon).toHaveAttribute("focusable", "false");

    const before = await icon.evaluate((element) => getComputedStyle(element).color);
    await link.hover();
    const after = await icon.evaluate((element) => getComputedStyle(element).color);
    expect(after).not.toBe(before);

    const alignment = await link.evaluate((element) => {
      const iconRect = element.querySelector("svg")!.getBoundingClientRect();
      const textRect = element.querySelector("span")!.getBoundingClientRect();
      return Math.abs((iconRect.top + iconRect.bottom) / 2 - (textRect.top + textRect.bottom) / 2);
    });
    expect(alignment).toBeLessThanOrEqual(1);
  }
});

test("kits futuros não exibem preço, compra ou formulário", async ({ page }) => {
  await page.goto("/kit/kit-recomposicao");
  await expect(page.getByText("Em breve", { exact: true }).first()).toBeVisible();
  await expect(page.getByText(/R\$\s*37/)).toHaveCount(0);
  await expect(page.locator('a[href*="kiwify"]')).toHaveCount(0);
  await expect(page.locator("form")).toHaveCount(0);
});

test("KF-01 mostra checkout oficial e Offer correspondente", async ({ page }) => {
  await page.goto("/kit/kit-acalmamento");
  await expect(page.getByText("R$ 37", { exact: true })).toBeVisible();
  const checkout = page.getByRole("link", { name: "Quero este kit · R$ 37" });
  await expect(checkout).toHaveAttribute("href", "https://pay.kiwify.com.br/gTxAIDr");
  await expect(checkout).toHaveAttribute("target", "_blank");
  await expect(checkout).toHaveAttribute("rel", "noopener noreferrer");
  await expect(page.getByText(/checkout oficial/i)).toHaveCount(0);

  const product = await page.locator('script[type="application/ld+json"]').evaluateAll((scripts) =>
    scripts
      .map((script) => JSON.parse(script.textContent || "{}"))
      .find((data) => data["@type"] === "Product"),
  );
  expect(product.offers).toEqual({
    "@type": "Offer",
    availability: "https://schema.org/InStock",
    price: 37,
    priceCurrency: "BRL",
    url: "https://pay.kiwify.com.br/gTxAIDr",
  });
});

test("KF-05 mostra checkout oficial e Offer correspondente", async ({ page }) => {
  await page.goto("/kit/kit-renovacao");
  await expect(page.getByText("R$ 37", { exact: true })).toBeVisible();
  const checkout = page.getByRole("link", { name: "Quero este kit · R$ 37" });
  await expect(checkout).toHaveAttribute("href", "https://pay.kiwify.com.br/yT9ZvJS");
  await expect(checkout).toHaveAttribute("target", "_blank");
  await expect(checkout).toHaveAttribute("rel", "noopener noreferrer");
  await expect(page.getByText(/checkout oficial/i)).toHaveCount(0);

  const product = await page.locator('script[type="application/ld+json"]').evaluateAll((scripts) =>
    scripts
      .map((script) => JSON.parse(script.textContent || "{}"))
      .find((data) => data["@type"] === "Product"),
  );
  expect(product.offers).toEqual({
    "@type": "Offer",
    availability: "https://schema.org/InStock",
    price: 37,
    priceCurrency: "BRL",
    url: "https://pay.kiwify.com.br/yT9ZvJS",
  });
});

test("menu móvel é operável por teclado e restaura foco", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto("/");
  const button = page.getByRole("button", { name: "Abrir menu" });
  await button.focus();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("button", { name: "Fechar menu" })).toHaveAttribute("aria-expanded", "true");
  await page.keyboard.press("Escape");
  await expect(button).toBeFocused();
  await expect(button).toHaveAttribute("aria-expanded", "false");
});

test("WhatsApp fica sempre a um toque", async ({ page }) => {
  for (const width of [360, 1440]) {
    await page.setViewportSize({ width, height: 800 });
    for (const path of ["/", "/kit", "/servicos/agua-vitalizada"]) {
      await page.goto(path);
      const button = width === 360
        ? page.getByRole("link", { name: "Agendar pelo WhatsApp" }).last()
        : page.getByRole("banner").getByRole("link", { name: "Agendar" });
      for (const position of [0, 1500]) {
        await page.evaluate((top) => window.scrollTo({ top, behavior: "instant" }), position);
        await expect(button, `${path} em ${width}px`).toBeInViewport();
      }
      await expect(button).toHaveAttribute("href", /wa\.me\/5517996823466/);
      await expect(button).toHaveAttribute("rel", "noopener noreferrer");
      expect((await button.boundingBox())!.height).toBeGreaterThanOrEqual(44);
    }
  }
});

test("textos retirados pela Glaucia não aparecem em nenhuma página", async ({ page }) => {
  for (const path of ["/", "/kit", ...serviceSlugs.map((slug) => `/servicos/${slug}`), ...kitSlugs.map((slug) => `/kit/${slug}`)]) {
    await page.goto(path);
    const text = `${await page.title()} ${await page.locator("body").innerText()} ${await page.locator('meta[name="description"]').getAttribute("content")}`;
    expect(text, path).not.toMatch(/home ?care|domiciliar|enfermagem clássica|biorresson|escuta|enfermagem integrativa|enfermeira integrativa/i);
    expect(text, path).toContain("As práticas integrativas são complementares e não substituem diagnóstico");
    expect(text, path).toContain("COREN-SP 101464");
  }
});

test("endereços atuais da produção estão no contato", async ({ page }) => {
  await page.goto("/");
  const contact = page.locator("#contato");
  await expect(contact).toContainText("Rua Dr. Presciliano Pinto, 1693 — Boa Vista");
  await expect(contact).toContainText("Centro (em reforma)");
});

for (const width of [360, 768, 1440, 1920]) {
  test(`páginas-chave respondem sem overflow em ${width} px`, async ({ page }) => {
    await page.setViewportSize({ width, height: width === 360 ? 800 : 900 });
    for (const path of keyPaths) {
      await page.goto(path);
      const dimensions = await page.evaluate(() => ({
        client: document.documentElement.clientWidth,
        scroll: document.documentElement.scrollWidth,
      }));
      expect(dimensions.scroll, `${path} em ${width}px`).toBeLessThanOrEqual(dimensions.client);
    }

    await page.goto("/");
    const menuButton = page.getByRole("button", { name: "Abrir menu" });
    if (width <= 960) await expect(menuButton).toBeVisible();
    else await expect(menuButton).toBeHidden();
  });
}

for (const width of [360, 768, 1440, 1920]) {
  test(`escala tipográfica atende aos mínimos e não corta títulos ou botões em ${width} px`, async ({ page }) => {
    await page.setViewportSize({ width, height: width === 360 ? 800 : 900 });
    for (const path of keyPaths) {
      await page.goto(path);
      const audit = await page.evaluate(({ viewportWidth }) => {
        const visible = (element: Element) => {
          const style = getComputedStyle(element);
          const rect = element.getBoundingClientRect();
          return style.visibility !== "hidden" && style.display !== "none" && Number(style.opacity) > 0 && rect.width > 1 && rect.height > 1;
        };
        const px = (value: string) => Number.parseFloat(value);
        const label = (element: Element) => element.textContent?.replace(/\s+/g, " ").trim().slice(0, 90) || element.tagName;
        const textElements = [...document.body.querySelectorAll("*")].filter((element) => {
          if (!visible(element) || element.closest("svg") || element.classList.contains("visually-hidden")) return false;
          return [...element.childNodes].some((node) => node.nodeType === Node.TEXT_NODE && node.textContent?.trim());
        });
        const undersized = textElements
          .filter((element) => px(getComputedStyle(element).fontSize) < 17)
          .map(label);
        const lightParagraphs = [...document.querySelectorAll("p")]
          .filter(visible)
          .filter((element) => Number(getComputedStyle(element).fontWeight) < 400)
          .map(label);
        const paragraphLineHeights = [...document.querySelectorAll("p:not([data-display])")]
          .filter(visible)
          .map((element) => {
            const style = getComputedStyle(element);
            return { label: label(element), ratio: px(style.lineHeight) / px(style.fontSize) };
          })
          .filter(({ ratio }) => ratio < 1.59 || ratio > 1.71);
        const clipped = [...document.querySelectorAll("h1, h2, h3, .button")]
          .filter(visible)
          .filter((element) => {
            const rect = element.getBoundingClientRect();
            return element.scrollWidth > element.clientWidth + 1 || rect.left < -1 || rect.right > viewportWidth + 1;
          })
          .map(label);
        const bodySize = px(getComputedStyle(document.body).fontSize);
        const footerSizes = [...document.querySelectorAll("footer p")].filter(visible).map((element) => px(getComputedStyle(element).fontSize));
        const buttonSizes = [...document.querySelectorAll(".button")].filter(visible).map((element) => px(getComputedStyle(element).fontSize));
        const cardTitleSizes = [...document.querySelectorAll('a[href^="/servicos/"] h3, a[href^="/kit/"] h3, article h3')]
          .filter(visible)
          .map((element) => px(getComputedStyle(element).fontSize));

        return { bodySize, buttonSizes, cardTitleSizes, clipped, footerSizes, lightParagraphs, paragraphLineHeights, undersized };
      }, { viewportWidth: width });

      expect(audit.bodySize, `${path} em ${width}px`).toBeGreaterThanOrEqual(17);
      expect(audit.undersized, `${path} em ${width}px`).toEqual([]);
      expect(audit.lightParagraphs, `${path} em ${width}px`).toEqual([]);
      expect(audit.paragraphLineHeights, `${path} em ${width}px`).toEqual([]);
      expect(audit.clipped, `${path} em ${width}px`).toEqual([]);
      expect(audit.footerSizes.every((size) => size >= 17), `${path} em ${width}px`).toBe(true);
      expect(audit.buttonSizes.every((size) => size >= 17), `${path} em ${width}px`).toBe(true);
      expect(audit.cardTitleSizes.every((size) => size >= 21 && size <= 23), `${path} em ${width}px`).toBe(true);
    }
  });
}

for (const width of [360, 768, 1440, 1920]) {
  test(`páginas-chave não têm violações Axe sérias ou críticas em ${width} px`, async ({ page }) => {
    test.setTimeout(90_000); // sete páginas analisadas por largura
    await page.setViewportSize({ width, height: width === 360 ? 800 : 900 });
    for (const path of keyPaths) {
      await page.goto(path);
      const result = await new AxeBuilder({ page }).analyze();
      const blocking = result.violations.filter((violation) => ["serious", "critical"].includes(violation.impact ?? ""));
      expect(blocking, `${path} em ${width}px: ${blocking.map((item) => item.id).join(", ")}`).toEqual([]);
    }
  });
}

test("links internos das páginas-chave não retornam erro", async ({ page, request }) => {
  for (const path of keyPaths) {
    await page.goto(path);
    const hrefs = await page.locator('a[href^="/"]').evaluateAll((anchors) =>
      [...new Set(anchors.map((anchor) => (anchor as HTMLAnchorElement).getAttribute("href")!).filter(Boolean))],
    );
    for (const href of hrefs) {
      const response = await request.get(href);
      expect(response.status(), `${path} → ${href}`).toBeLessThan(400);
    }
  }
});
