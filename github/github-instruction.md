# Zynergy - React Frontend

## Project Overview

**Zynergy** is a tuition class management system built with React (Vite). It allows teachers to manage students, track attendance (weekly), handle payments, send WhatsApp messages, and view historical records across multiple class categories (English, Scholarship, Mathematics).

The frontend communicates with a **Laravel** backend API via Axios.

---

## Tech Stack

| Technology | Version | Purpose |
|---|---|---|
| React | 18.3.1 | UI framework |
| Vite | 5.3.1 | Build tool & dev server |
| Material UI (MUI) | 6.4.6 | Component library |
| React Router DOM | 7.2.0 | Client-side routing |
| Axios | 1.8.1 | HTTP client |
| Formik + Yup | 2.4.6 / 1.6.1 | Form handling & validation |
| react-toastify | 11.0.5 | Toast notifications |
| Recharts | 2.15.3 | Charts & data visualization |
| jsPDF + autoTable | 3.0.1 / 5.0.2 | PDF generation |
| react-pro-sidebar | 0.7.1 | Sidebar navigation |
| react-spinners | 0.15.0 | Loading spinners |
| js-cookie | 3.0.5 | Cookie management |
| dayjs | 1.11.13 | Date utilities |
| styled-components | 6.1.15 | CSS-in-JS styling |

---

## Project Structure

```
react-front/
├── index.html                  # Entry HTML (title: "Zynergy")
├── package.json                # Dependencies & scripts
├── vite.config.js              # Vite configuration with React plugin
├── axios-client.js             # Axios instance with interceptors
├── render.yaml                 # Render.com deployment config
├── public/
│   ├── assets/                 # Static assets (images, icons)
│   └── fonts/                  # Custom fonts
└── src/
    ├── main.jsx                # App entry point (BrowserRouter wrapper)
    ├── App.jsx                 # Root component (auth, routing, layout)
    ├── theme.js                # MUI theme tokens (dark/light mode)
    ├── index.css               # Global styles, fonts, scrollbar
    ├── context/
    │   └── AuthContext.jsx     # Auth context (login/logout/session)
    ├── components/
    │   ├── ClassesCard.jsx     # Clickable class selection card
    │   ├── Header.jsx          # Reusable page header (title + subtitle)
    │   ├── Loader.jsx          # HashLoader spinner component
    │   ├── StatsCard.jsx       # Dashboard stats card (title, value, icon)
    │   ├── ToastNotification.jsx # Toast notification utility function
    │   └── global/
    │       ├── Sidebar.jsx     # Collapsible sidebar with dynamic menu
    │       └── Topbar.jsx      # Top bar (theme toggle, nav links)
    ├── views/
    │   ├── Login.jsx           # Login form (email/password + remember me)
    │   ├── Classes.jsx         # Class selection page (3 categories)
    │   ├── Dashboard.jsx       # Main dashboard with stats cards
    │   ├── GradePage.jsx       # Attendance & payment management (DataGrid)
    │   ├── StudentPage.jsx     # Student create/update form
    │   ├── Message.jsx         # WhatsApp bulk message form
    │   ├── Settings.jsx        # Admin settings & user management
    │   └── History.jsx         # Historical records with PDF export
    └── data/
        └── mockData.js         # Sample student data for testing
```

---

## Environment Variables

Create a `.env` file in the project root:

```env
VITE_API_BASE_URL=https://your-laravel-api-url.com
VITE_USER_TOKEN=user_token
```

| Variable | Description |
|---|---|
| `VITE_API_BASE_URL` | Base URL of the Laravel backend API |
| `VITE_USER_TOKEN` | Cookie key name for storing user token |

---

## Scripts

```bash
npm run dev        # Start dev server on port 3000
npm run build      # Production build (output: dist/)
npm run preview    # Preview production build
npm run lint       # ESLint check
```

---

## Authentication Flow

1. **Login** → `POST /api/login` with email & password
2. Token stored in `localStorage` (`ACCESS_TOKEN`)
3. User email stored in cookie (`userEmail`)
4. Axios interceptor attaches `Bearer` token to all requests
5. On 401 response → token & cookies cleared automatically
6. **Class Selection** → User picks English / Scholarship / Mathematics
7. Selected class stored in cookie (`selectedClass`, `classSelected`)
8. App renders full layout (Sidebar + Topbar + Routes)

---

## Routing Structure

| Route | Component | Description |
|---|---|---|
| `/` (unauthenticated) | `Login` | Login page |
| `/` (no class selected) | `Classes` | Class selection page |
| `/` (authenticated) | `Dashboard` | Main dashboard |
| `/:gradePath` | `GradePage` | Grade attendance & payments |
| `/:gradePath/student` | `StudentPage` | Student form (via grade) |
| `/student` | `StudentPage` | Student form (direct) |
| `/message` | `Message` | WhatsApp messaging |
| `/settings` | `Settings` | Admin settings |
| `/history` | `History` | Historical records |

---

## API Endpoints Used

### Authentication
| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/login` | User login |

### Dashboard
| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/get-dashboard-data` | Fetch dashboard stats |
| GET | `/api/send-payment-reminders` | Trigger payment reminders |

### Students
| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/fetch-student-data` | Fetch students by grade |
| POST | `/api/student` | Create new student |
| PUT | `/api/student/{studentId}` | Update student |
| GET | `/api/student/{childId}` | Get student by child ID |
| GET | `/api/students/search` | Search students (autocomplete) |
| PUT | `/api/status/{childId}` | Delete/deactivate student |

### Attendance & Reports
| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/reports` | Submit attendance/payment data |

### History
| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/history` | Get historical records |
| GET | `/api/years` | Get available years |
| GET | `/api/months` | Get available months |

### Messaging
| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/send-whatsapp-messages` | Send bulk WhatsApp messages |

### Settings & Configuration
| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/gradesAndDays` | Fetch grades with days |
| POST | `/api/dashboard-stats` | Fetch dashboard statistics |
| GET | `/api/users` | List all users (admin) |
| PUT | `/api/users/{email}/status` | Update user status |
| GET | `/api/mode/{userEmail}` | Get user theme preference |
| PUT | `/api/mode/{userEmail}` | Update user theme preference |
| GET | `/api/category-with-grades` | Fetch sidebar categories |
| GET | `/api/user/{userEmail}` | Fetch user details |

---

## Key Architecture Patterns

### State Management
- **Local state**: `useState` / `useEffect` hooks
- **Form state**: Formik with Yup validation schemas
- **Persistence**: `js-cookie` for cookies, `localStorage` for tokens
- **Theme**: `ColorModeContext` (React Context) for dark/light mode

### Axios Client (`axios-client.js`)
- Base URL from `VITE_API_BASE_URL` + `/api`
- Request interceptor: attaches `Bearer` token from cookies
- Response interceptor: handles 401 (clear auth) and 404 errors

### Theme System (`theme.js`)
- Custom color tokens for dark and light modes
- Colors: `grey`, `primary`, `greenAccent`, `redAccent`, `blueAccent`
- Font: Source Sans Pro
- `useMode()` hook returns `[theme, colorMode]`
- `ColorModeContext` provides `toggleColorMode()` and `setMode()`

### Component Patterns
- **Sidebar**: Auto-collapses on screens ≤ 767px, dynamic grade menu from API
- **DataGrid**: Used in GradePage and History for tabular data
- **Toast**: `ToastNotification(message, type, theme)` utility function
- **Loader**: Centered `HashLoader` spinner with theme color

---

## Deployment (Render.com)

This project is configured for **Render.com Static Site** deployment.

### render.yaml Configuration
- **Build Command**: `npm install && npm run build`
- **Publish Directory**: `./dist`
- **SPA Rewrite**: All routes → `/index.html`
- **Environment Variable**: `VITE_API_BASE_URL` (set in Render dashboard)

### Manual Deployment Steps
1. Push code to GitHub
2. Go to [Render Dashboard](https://dashboard.render.com)
3. Click **New** → **Static Site**
4. Connect your GitHub repository
5. Set:
   - **Build Command**: `npm install && npm run build`
   - **Publish Directory**: `dist`
6. Add environment variable:
   - `VITE_API_BASE_URL` = your Laravel API URL
7. Click **Deploy**

### Important Notes
- Render uses the `render.yaml` for Infrastructure as Code (IaC) deployment
- The SPA rewrite rule ensures React Router works correctly on all routes
- Environment variables prefixed with `VITE_` are embedded at build time

---

## Development Setup

```bash
# Clone the repository
git clone <repo-url>
cd react-front

# Install dependencies
npm install

# Create .env file
echo "VITE_API_BASE_URL=http://localhost:8000" > .env

# Start development server
npm run dev
```

The dev server runs on `http://localhost:3000`.

---

## Class Categories

| Code | Class Name |
|---|---|
| E | English |
| S | Scholarship |
| M | Mathematics |

---

## Cookie & Storage Keys

| Key | Storage | Purpose |
|---|---|---|
| `ACCESS_TOKEN` | localStorage | JWT auth token |
| `userEmail` | Cookie | Logged-in user's email |
| `classSelected` | Cookie | Whether a class is selected (boolean) |
| `selectedClass` | Cookie | Name of selected class |
| `user` | localStorage | User object (JSON) |
| `user_token` | Cookie | User token (AuthContext) |
