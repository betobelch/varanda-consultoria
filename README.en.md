<div align="center">

# Varanda Consultoria Hoteleira

**Demo website for a fictional hotel consultancy, with an event page, sign-ups and technical SEO.**

![Node.js](https://img.shields.io/badge/Node.js-22+-1f3a33) ![JavaScript](https://img.shields.io/badge/JavaScript-no_framework-6b7058) ![License](https://img.shields.io/badge/license-MIT-b4532a)

[Português](README.md) · English · [See the site](https://varanda-consultoria.bittracos.workers.dev)

![Home page: the headline “Mais reservas diretas para hotéis e pousadas independentes” and a sample diagnosis report](docs/inicio.webp)

</div>

The consultancy, people, figures, phone numbers (`90000-0000`), emails (`.example`) and address are made up. The forms send nothing: data stays in the browser of whoever is testing. The site is in Portuguese.

## The problem

A consultancy sells something you cannot see, so its site has to show what the client receives. And when it promotes an event, it needs to know which campaign brought each sign-up, with data that search engines can read too.

## The solution

- **The service in plain sight:** the home page shows a sample diagnosis report, with fictional data and labelled as an example.
- **Event page with sign-up:** `Event` markup with time zone, in-person and online attendance and a free offer.
- **The source of every sign-up:** the campaign (UTM) travels in hidden form fields. GA4 and the Meta Pixel load only after “Accept”.
- **Consistent data:** phone, address and founding year come from a single file, and the validator fails if the JSON-LD differs from the visible text.
- **FAQ on four pages**, with `FAQPage` generated from the same text, plus `llms.txt` for AI assistants.
- **“Behind the SEO” panel:** shows, inside the site, the page’s JSON-LD blocks, the analytics events and a UTM link builder. It exists only for the demo.

| ![Event page](docs/evento.webp) | ![Event sign-up](docs/inscricao.webp) |
| --- | --- |
| ![Behind-the-SEO panel](docs/bastidores.webp) | ![Three phone screens](docs/celular.webp) |

## Technologies

Node.js with no dependencies (static generator), HTML, CSS and framework-free JavaScript, JSON-LD (schema.org) and Cloudflare Workers (static assets). Newsreader and Instrument Sans fonts, hosted on the site itself.

## Result

Measured on December 25, 2026, on the development computer:

- 7 pages, 20 JSON-LD blocks and 6 sitemap URLs, with no errors in the project’s validator.
- 7 of 7 flow tests passed: sign-up with UTM, consent, validation, panel and 404 page.
- WCAG AA contrast on the 528 texts measured.
- No page scrolls sideways between 320 and 1600 px.

One caveat: since 2023 Google shows FAQ rich results only for government and health sites. The markup helps search engines and AI assistants understand the content, but does not guarantee the rich result.

## How to run

You only need [Node.js](https://nodejs.org) 22 or newer. There is nothing to install.

```bash
node gerar.mjs                 # builds the site into public/
node servidor.mjs              # serves it at http://localhost:8080
node ferramentas/validar.mjs   # technical SEO audit
node ferramentas/capturas.mjs  # screenshots + flow tests (uses Edge or Chrome)
node ferramentas/imagens.mjs   # rebuilds the logo and sharing images
```

To see the whole flow: open the event page with `?utm_source=instagram&utm_medium=social&utm_campaign=encontro-2027`, accept cookies, sign up and open **Bastidores → Medição e UTM**.

The data lives in `src/dados.mjs`. For production, replace the analytics IDs, set `medicao.modo` to `producao`, update `SITE.url` and connect the forms to a delivery service. To publish: `node gerar.mjs` and `npx wrangler deploy`.

## Structure

```text
gerar.mjs            builds public/ (pages, sitemap, robots, llms.txt)
servidor.mjs         local server
src/dados.mjs        business data
src/layout.mjs       head, header, footer, FAQ and JSON-LD
src/paginas.mjs      page content and panel list
src/estaticos/       CSS, JS, fonts, images and _headers
src/imagens/         template for generated images
ferramentas/         validator, screenshots and image generator
```

## License

Code under the [MIT](LICENSE) license. The fonts keep their own license (SIL OFL), in `src/estaticos/fontes/`.

---

Made by **Roberto Belchior** · [Bit & Traço](https://any.bittracos.workers.dev)
