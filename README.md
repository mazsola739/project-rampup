# Project Ramp-up

Two weeks, ten made-up users from JSONPlaceholder, and a hundred posts nobody can read.

**Awesome site**: my ramp-up task from my EPAM days, February 2022. Before I joined my first project
as a junior developer, I had two weeks to build a small browser for the posts, albums, photos, users
and todos of the [JSONPlaceholder](https://jsonplaceholder.typicode.com) fake REST API, with the
tools of that project: React, React Query, Axios and Sass.

**Live:** https://mazsola739.github.io/project-rampup/

## What it does

- **Posts**
  - Paged cards with the author, and the latest comments in a side column, paged on their own.
  - A post page with its comments.
- **Albums**
  - Paged cards with a cover photo, and all photos in a side column.
  - An album page with all its photos, and a photo page with previous / next.
- **Users**
  - Cards with the drawn avatars, and all todos in a side column.
  - A profile page with the user's posts, albums and todos.
- **Everything around them**
  - The page number is in the address (`#/posts?page=3`), so a page can be shared and the back
    button works. The next page loads while the current one stays on screen.
  - Loading and error states, and a 404 page for unknown addresses and for posts, albums, photos or
    users that do not exist.
  - Light and dark theme; works on phones, with the keyboard and with screen readers.
  - **Footer** like on my other project pages, and a **Contact me** window (the message reaches me
    through [Web3Forms](https://web3forms.com)). Every link to another site opens in a new tab.

## Design

The grey palette of 2022 (eerie black, black panther, steel, baby seal, dust to dust, silver lake), a
handwritten title font (Clicker Script) and Montserrat, both self-hosted. The header photo shows
rice-ball cats. The dark theme came in 2026, from the same greys.

## Built with

React 18 · TypeScript · [React Query 3](https://github.com/TanStack/query/tree/v3) +
[Axios](https://axios-http.com) · [React Router](https://reactrouter.com) (hash routing for GitHub
Pages) · [Sass](https://sass-lang.com) with BEM class names · [Vite](https://vite.dev) ·
[Vitest](https://vitest.dev) + Testing Library · ESLint + Prettier · npm

The tools are the ones of 2022 where they still work. Two had to change:

- **Create React App → Vite.** CRA is no longer maintained; Vite builds the same app.
- **React Router 6 → 7.** Version 6 has known security issues that only version 7 fixes; the
  package name (`react-router-dom`) and the code are the same as in 2022.

```
src/
  api/          Axios client, JSONPlaceholder types, every request as a React Query hook (queries.ts)
  components/   layout, footer, Contact me, pagination, cards, avatars, theme toggle, small UI pieces
  pages/        Posts, Post, Albums, Album, Photo, Users, User, NotFound
  styles/       Sass mixins: breakpoints, the title font, boxes
  assets/       header photo and the 10 user avatars from 2022
  test/         test setup and a small fake JSONPlaceholder for the tests
```

Every component has its own `.scss` file next to it. The colours are CSS variables in
[`src/index.scss`](src/index.scss), so the theme can switch without a reload.

## History

- February 2022 – built in two weeks with Create React App, React 17, React Query 3, Axios and Sass;
  some `TODO`s and the pagination were left open. The original state is tagged
  [`v2022`](../../tree/v2022).
- 2026 – finished what was left open: comments on the post page, posts, albums and todos on the
  profile page, pagination on every list, loading and error states, a 404 page, a dark theme and
  tests.
- 2026 – back to the tools of 2022 (React 18, React Query 3, Axios, Sass, ESLint, Prettier, npm),
  only moved from Create React App to Vite; footer with a Contact me window, like on my other
  project pages.

## Run it

You need [Node.js](https://nodejs.org) 22 or newer.

```bash
npm install
npm run dev
```

| Script              | What it does                                 |
| ------------------- | -------------------------------------------- |
| `npm run dev`       | dev server with hot reload                   |
| `npm run build`     | type check + production build into `dist/`   |
| `npm run preview`   | serve the production build locally           |
| `npm test`          | unit and component tests (Vitest, happy-dom) |
| `npm run typecheck` | TypeScript check only                        |
| `npm run lint`      | ESLint, and a Prettier formatting check      |
| `npm run format`    | apply ESLint fixes and format the code       |

Every push to `main` is linted, type checked, tested, built and published to GitHub Pages by
[`.github/workflows/deploy.yml`](.github/workflows/deploy.yml).

The app reads its data live from JSONPlaceholder; the photos come from
[Lorem Picsum](https://picsum.photos).

## Support

If this project helps you ramp up, you can [sponsor me](https://mazsola739.github.io/mazsola739/support/) 🦄 (GitHub Sponsors).

## License

The code is under the [MIT License](LICENSE). The background picture and the user avatars
(`src/assets/background.jpg`, `src/assets/users/`) were made with AI and are not covered by it.
