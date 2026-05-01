# FinanceVue Dashboard

A corporate financial monitoring dashboard built with **React** and **TypeScript**, designed to visualize key financial statements — income statement, balance sheet, and cash flow — through interactive charts and summary cards. Pairs with the [FinanceVue API](https://github.com/janinevallente/financevue-api) for Excel file parsing and financial metric computation. Originally developed as part of a commissioned academic project in 2024; this public version has been modified to remove sensitive data and backend integrations.

---

## Features

- **Multi-statement views** — dedicated pages for Income Statement, Balance Sheet, and Cash Flow with consistent layout and card-based summaries
- **Interactive charts** — bar and line charts powered by Recharts and MUI X Charts for year-over-year comparisons
- **Entity filtering** — sidebar filter to switch between company entities and update all dashboard data accordingly
- **File upload integration** — accepts `.xlsx` financial statement files and sends them to the backend API for parsing and computation
- **KPI summary cards** — displays computed metrics such as gross profit, EBITDA, net profit margin, and variance vs. prior year
- **Modal dialogs** — contextual modals for data entry, file uploads, and confirmations
- **Persistent sidebar navigation** — collapsible sidebar with logo and filter controls using `react-pro-sidebar`
- **Responsive layout** — adapts across screen sizes with a fixed sidebar and scrollable main content area

---

## Tech Stack

| Layer       | Technology                                                                                     |
| ----------- | ---------------------------------------------------------------------------------------------- |
| Framework   | [React 18](https://react.dev)                                                                  |
| Language    | TypeScript                                                                                     |
| Build Tool  | [Vite](https://vitejs.dev)                                                                     |
| UI Library  | [MUI (Material UI) v5](https://mui.com) + [React Bootstrap](https://react-bootstrap.github.io) |
| Charts      | [Recharts](https://recharts.org) + [MUI X Charts](https://mui.com/x/react-charts)              |
| Routing     | [React Router DOM v6](https://reactrouter.com)                                                 |
| HTTP Client | [Axios](https://axios-http.com)                                                                |
| Utilities   | [Lodash](https://lodash.com), [Day.js](https://day.js.org)                                     |
| Styling     | [Styled Components](https://styled-components.com), custom CSS                                 |
| Deployment  | Local / internal server                                                                        |

---

## Project Structure

```
src/
├── App.tsx                          # Root component — routing and global state
├── App.css                          # Global styles
├── main.tsx                         # App entry point
├── assets/                          # Static assets (icons, images)
├── common/
│   ├── functions/
│   │   └── commonFunctions.ts       # Shared utility functions
│   └── interfaces/
│       ├── components/              # Component prop interfaces
│       └── data/                    # Data shape interfaces (charts, forms, company data)
├── components/
│   └── global/
│       ├── Cards/                   # Reusable KPI and summary card components
│       ├── Header/                  # Page header component
│       ├── Modals/                  # Modal dialogs (upload, confirmation, etc.)
│       └── Sidebar/
│           ├── FilterComponent/     # Entity filter dropdown
│           ├── LogoComponent/       # Brand logo in sidebar
│           └── index.tsx            # Sidebar layout and navigation
├── data-calculation/
│   └── dataCalculation.ts          # Client-side derived metric computations
└── pages/
    ├── Balance Sheet/
    │   └── index.tsx                # Balance sheet page
    ├── Cash Flow/
    │   └── index.tsx                # Cash flow page
    └── Income Statement/
        └── index.tsx                # Income statement page
```

---

## Getting Started

### Prerequisites

- Node.js **18+**
- npm
- A running instance of [FinanceVue API](#) (for file upload and data parsing)

### Installation

```bash
# Clone the repository
git clone https://github.com/janinevallente/financevue-dashboard.git
cd financevue-dashboard

# Install dependencies
npm install
```

### Development

```bash
npm run dev
```

The app will be available at `http://localhost:5173`.

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

---

## API Integration

The dashboard connects to the **FinanceVue API** to parse uploaded `.xlsx` financial statements. The endpoint is configured in `App.tsx`:

```ts
const endpointURL: string[] = [
  "http://local-endpoint/upload", // development mode
];
```

Update this URL to match your running API instance before use. The API accepts a multipart form with the Excel file and a `year` parameter, and returns structured JSON used to populate all charts and cards across the dashboard pages.

---

## Pages & Routes

| Route               | Page             | Description                                                                     |
| ------------------- | ---------------- | ------------------------------------------------------------------------------- |
| `/income-statement` | Income Statement | Revenue, COGS, gross profit, operating expenses, EBITDA, and net profit metrics |
| `/balance-sheet`    | Balance Sheet    | Assets, liabilities, and equity breakdown                                       |
| `/cash-flow`        | Cash Flow        | Operating, investing, and financing cash flows                                  |

---

_Built by Janine Vallente & Elijah Nicholas Esguerra._
