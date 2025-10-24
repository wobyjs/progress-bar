version: 5.0.11
- Bug Fixes:
  * Updated package version from 5.0.10 to 5.0.11.

version: 5.0.10
- Bug Fixes:
  * Updated package version from 5.0.9 to 5.0.10.

version: GitHub Organization Migration & Tailwind CSS 4.0.17 Update
- Features:
  * Migrated repository to a new GitHub organization.
  * Updated Tailwind CSS to version 4.0.17 and integrated `@tailwindcss/vite` plugin.
  * Switched to pnpm for package management.
- Refactorings:
  * Renamed `vite.config.ts` to `vite.config.mts` and `vite.config.web.ts` to `vite.config.web.mts`.
  * Changed Tailwind CSS import in `src/input.css` from `@tailwind` directives to `@import "tailwindcss";`.
  * Removed `tailwind.config.js` file.
  * Added `rootDir: "src"` to `tsconfig.json` and `example/tsconfig.json`.
  * Added `tsconfig.tsbuildinfo` file.
  * Updated project name and related URLs in `README.md` to reflect `@woby/progress-bar` and `wobyjs` organization.
  * Updated installation and usage instructions in `README.md` to use `@woby/progress-bar`.
  * Updated example project name and homepage.
  * Updated `woby-color` import in `example/src/Parameters.tsx` to `@woby/color`.
  * Added `publishConfig` to `package.json`.
- Breaking Changes:
  * Renamed the package from `woby-progress-bar` to `@woby/progress-bar`.
  * Updated `woby-dom` to `@woby/dom` in example tests.
  * Updated `woby-styled` to `@woby/styled` in peer dependencies and Vite configuration.

version: 5.0.9
- Bug Fixes:
  * Updated package version from 5.0.8 to 5.0.9.

version: 5.0.8
- Bug Fixes:
  * Updated package version from 5.0.7 to 5.0.8.

version: Dependency Updates & Class Attribute Refactoring
- Features:
  * Updated `tailwindcss` to version `3.4.17`.
  * Updated `vite` to version `6.0.5`.
  * Updated `typescript` to version `5.7.2`.
- Refactorings:
  * Replaced `className` attributes with `class` attributes in `README.md`, `example/src/App.tsx`, `example/src/CustomizedBar.tsx`, `example/src/DemoApp.tsx`, `example/src/Parameters.tsx`, and `src/index.tsx` for consistency with Woby.

version: 5.0.7
- Bug Fixes:
  * Updated package version from 5.0.6 to 5.0.7.

version: React to Voby Port
- Features:
  * Ported the progress bar component from React to Voby.
- Refactorings:
  * Updated `README.md` to reflect the Voby port, including new project name, description, badges, playground URL, installation, and usage instructions.
  * Updated `example/README.md` to reflect the Voby port.
  * Updated `example/package.json` to use Woby-related dependencies.
  * Updated `.gitignore` to reflect new package naming.
- Breaking Changes:
  * Changed the project name from `@ramonak/react-progress-bar` to `woby-progress-bar`.
  * Removed `.eslintrc` and `.prettier.json` files, indicating a change in linting and formatting setup.

version: Older Dependency Updates
- Refactorings:
  * Updated numerous development and production dependencies, including `pascalcase`, `path-browserify`, `postcss`, `react`, `react-dom`, `react-scripts`, and many more.

Generated using @missb/git-changelog