# andresdiagom.github.io

Personal site of Andres Diago — full-stack & AI systems engineer. Live at [andresdiagom.github.io](https://andresdiagom.github.io) (Spanish) and [/en](https://andresdiagom.github.io/en/) (English).

Built with [Astro](https://astro.build) 5 and Tailwind CSS, starting from [midudev/porfolio.dev](https://github.com/midudev/porfolio.dev) (MIT). All copy lives in `src/i18n/utils.ts`; projects and open-source entries are data arrays in `src/components/Projects.astro` and `src/components/OpenSource.astro`.

```bash
pnpm install
pnpm dev        # http://localhost:4321
pnpm build      # astro check + build → dist/
pnpm deploy     # gh-pages -d dist
```
