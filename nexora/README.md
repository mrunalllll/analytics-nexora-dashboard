# Nexora

A dark, glassy analytics dashboard for revenue, users and orders. Built with React, Vite, Tailwind CSS, Recharts, Framer Motion and Lucide.

## Features

- Overview page with revenue, users, orders and growth cards
- Interactive revenue chart with a metric switch and previous-period comparison
- User analytics chart (new signups and active users)
- Recent transactions, recent activity and a notifications panel
- Analytics page with revenue by channel, region and product
- Transactions page with status filters and pagination
- Global search for customers, products, transaction IDs and pages (press `/` to focus)
- Date range presets plus a custom range
- CSV export for daily performance and transactions
- Profile settings with validation, saved in the browser
- Light and dark mode, remembered between visits
- Responsive layout with a slide-in menu on small screens

## Run it in VS Code

You need [Node.js](https://nodejs.org) 18 or newer.

1. Unzip the project and open the `nexora` folder in VS Code (**File → Open Folder**).
2. Open the integrated terminal (**Terminal → New Terminal**).
3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the dev server:

   ```bash
   npm run dev
   ```

5. Open the address Vite prints, usually <http://localhost:5173>.

To create a production build, run `npm run build`. Preview it with `npm run preview`.

## Project structure

```
src/
  components/
    charts/         Revenue, user, sparkline and donut charts
    dashboard/      Stat cards, tables, activity feed, breakdown lists
    filters/        Date range picker and CSV export menu
    layout/         App shell, sidebar, top bar, ambient background
    notifications/  Notifications popover
    search/         Global search box
    ui/             Reusable pieces: cards, badges, toggles, avatar, toast
  context/          App-wide state: theme, page, range, search, profile
  data/             Sample data generators
  hooks/            Report, transactions, chart colors, storage helpers
  pages/            Overview, Analytics, Transactions, Settings
  utils/            Formatting, date ranges, metrics and CSV helpers
```

## About the sample data

Everything is generated locally. `src/data/dailyMetrics.js` creates two years of daily revenue, orders and user counts ending today, using a seeded random generator so the numbers stay stable between reloads. Transactions, activity and notifications live in the other files in `src/data`.

To connect real data, replace the exports in `src/data` with API calls. The charts and tables only depend on the shapes those files return.

## Customizing the look

- Colors live as CSS variables in `src/index.css`, one set for light and one for dark.
- Tailwind maps them to names such as `iris`, `mint`, `apricot` and `rose` in `tailwind.config.js`.
- Chart colors are set in `src/hooks/useChartColors.js`.
- Fonts are Bricolage Grotesque (headings) and Hanken Grotesk (body), installed through Fontsource.

## Tech stack

React 18, Vite 5, Tailwind CSS 3, Recharts 2, Framer Motion 11, Lucide React.
