# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react/README.md) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

---

## 📋 Recent Updates

### Student Identification System Update (January 2026)

The student identification system has been simplified by removing the custom `sno` (Student Number) field. The system now uses the standard database `id` (auto-increment primary key) as the unique identifier for all students.

#### What Changed:

| Component | Before | After |
|-----------|--------|-------|
| Student Identification | Custom `sno` field | Database `id` (primary key) |
| Student Form | Required "Student No" input | No student number field |
| API Endpoints | `/student/status/{sno}` | `/student/status/{id}` |
| Search/Filter | Search by sno | Search by name/contact |
| Display | Show S.No. in lists | No ID shown in lists |

#### Files Updated:

- **StudentPage.jsx** - Removed sno field from form and validation
- **GradePage.jsx** - Removed sno column from DataGrid, updated search filters
- **History.jsx** - Removed sno column, updated search to use child_id

#### Benefits:

1. **Simplified data entry** - No need to manually assign student numbers
2. **No duplicate issues** - Database auto-increment prevents conflicts
3. **Cleaner UI** - Removed unnecessary ID displays from grade lists
4. **Consistent identification** - Single source of truth for student identity

---

### WhatsApp Testing Feature (January 2026)

"Zynergy Admin" test accounts are automatically sorted to appear at the **top** of all grade lists. This makes it easier to test WhatsApp message sending functionality without scrolling through student lists.

#### How It Works:

- **GradePage.jsx** - Students with "Zynergy" in their name appear first
- **History.jsx** - Same sorting applied for historical data view

#### Usage:

1. Add a student named "Zynergy Admin" to any grade
2. The student will automatically appear at the top of the list
3. Use this student to test WhatsApp message functionality

---

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## 📁 Project Structure

```
src/
├── components/       # Reusable UI components
│   ├── global/       # Global components (Sidebar, Topbar)
│   └── ...           # Other components
├── context/          # React context providers
├── data/             # Mock data and constants
├── views/            # Page components
│   ├── GradePage.jsx # Grade management page
│   ├── StudentPage.jsx # Student form page
│   ├── History.jsx   # Historical records page
│   └── ...           # Other pages
└── theme.js          # MUI theme configuration
```
