# @ali-rasheed/ui

Shared shadcn components and theme: UI SDK base, Mira style.

## Use it in a project

Needs React 19 and Tailwind CSS 4.

```bash
npm install github:ali-rasheed/ui#v0.2.0
```

In the project's main CSS file:

```css
@layer ui-sdk;
@import "tailwindcss";
@import "@ali-rasheed/ui/styles.css";
```

Then:

```tsx
import { Button } from "@ali-rasheed/ui/components/button"
import { cn } from "@ali-rasheed/ui/lib/utils"
```

The package ships TypeScript source. Vite compiles it as is; Next.js needs
`transpilePackages: ["@ali-rasheed/ui"]`.

To change a colour or radius in one project, override its variable (such as
`--primary`) in `:root` and `.dark` after the imports.

## Change it

Add components here with `npx shadcn@latest add <name>`, then run
`npm run typecheck`.

`npm run dev` opens a page in `playground/` that shows every component. It isn't
part of the package. Add new components to `playground/app.tsx`.

To release, commit, then:

```bash
npm version minor
git push --follow-tags
```

Projects get the change when they install the new tag.
