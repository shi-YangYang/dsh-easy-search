# Third-party notices

`dsh-easy-search` is MIT-licensed. Its browser bundle includes the following third-party software:

## BeUI

Selected control components (Button, Tabs, Select, Input and supporting hooks/utilities) are vendored and adapted from **beUI** under `src/client/beui/`.
The project wraps Button, Input, Select and Tabs in `src/client/components.tsx`; page code uses those wrappers and never hand-writes native inputs or buttons.

- Upstream: https://github.com/starc007/ui-components
- Website: https://beui.dev
- License: MIT (reproduced in `src/client/beui/LICENSE`)

## Runtime packages bundled in the browser client

- **Motion** (`motion`) — https://github.com/motiondivision/motion — MIT
- **Lucide** (`lucide-react`) — https://github.com/lucide-icons/lucide — ISC
- **clsx** — https://github.com/lukeed/clsx — MIT
- **tailwind-merge** — https://github.com/dcastil/tailwind-merge — MIT
- **Tailwind CSS** utilities — https://github.com/tailwindlabs/tailwindcss — MIT

## Radix UI primitives

The project's Switch, card-style RadioGroup and Collapsible sections are secondary-development wrappers around Radix UI primitives. They are bundled into the browser client:

- **@radix-ui/react-switch** — https://github.com/radix-ui/primitives — MIT
- **@radix-ui/react-radio-group** — https://github.com/radix-ui/primitives — MIT
- **@radix-ui/react-collapsible** — https://github.com/radix-ui/primitives — MIT
- Transitive Radix UI internal packages and `@radix-ui/react-*` peers installed with them — MIT

Their full license texts are distributed with the corresponding npm packages and remain available from their repositories.

React and React DOM are supplied by the DSH host and are not bundled into the plugin.
