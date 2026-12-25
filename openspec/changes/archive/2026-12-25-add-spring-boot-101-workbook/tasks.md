# Tasks

## 1. Assets and PDF Deliverables

- [x] 1.1 Download the README cover image from `https://raw.githubusercontent.com/masalinas/doc-spring-101-software-architect/master/dist/linkedin-cover.png` to `src/assets/docs/architecture/spring-boot-101-interview-workbook.png` and verify the file is a valid non-empty PNG.
- [x] 1.2 Download both compiled PDF workbooks from `masalinas/doc-spring-101-software-architect` (`dist/spring-boot-architect-interview-workbook_en.pdf` and `dist/spring-boot-architect-interview-workbook.pdf`) into `public/docs/` and verify both files are valid PDFs (`%PDF-` header, expected sizes and page counts).

## 2. Spring Boot Software Architect 101 Interview Workbook Page

- [x] 2.1 Author `src/content/docs/topics/architecture/spring-boot-101-interview-workbook.mdx` (`docKind: "topic"`, `topic: "Architecture"`, `repoUrl: "https://github.com/masalinas/doc-spring-101-software-architect"`, `order: 2`) featuring the Astro-optimized cover image, a prominent PDF deliverable card with primary English and secondary Spanish Open/Download links, a lazy-loaded expandable `<details>` + `<iframe>` inline PDF preview, and structured sections summarizing the 10 modules (`Q01–Q101`), key PDF features (227 bookmarks, bidirectional Q&A links, preserved code indentation), and Python/Chromium/`pypdf` build pipeline; verify the route `/docs/architecture/spring-boot-101-interview-workbook/index.html` and both PDFs in `dist/docs/` are generated cleanly by `ASTRO_TELEMETRY_DISABLED=1 npm run build`.

## 3. End-to-End Verification

- [x] 3.1 Run `npm test`, `ASTRO_TELEMETRY_DISABLED=1 npm run check`, and `ASTRO_TELEMETRY_DISABLED=1 npm run build`, and verify the workbook appears in `/docs`, the Curated Catalog Overview (`dist/index.html`), the Pagefind search index, and the Knowledge Map under `Architecture` with zero errors or warnings.
