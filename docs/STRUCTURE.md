# STRUCTURE.md

# MediaFlow - Project Structure

**Version:** 1.0 (MVP)

---

# Project Overview

MediaFlow is organized using a modular structure that separates the frontend, backend, documentation, and shared resources. Each module has a single responsibility, making the project easier to maintain, extend, and test.

---

# Root Directory

```text
mediaflow/
│
├── docs/
├── frontend/
├── backend/
├── .gitignore
├── LICENSE
├── README.md
└── package.json
```

---

# Folder Structure

```text
mediaflow/
│
├── docs/
│   ├── PRD.md
│   ├── DESIGN.md
│   ├── ROADMAP.md
│   ├── API.md
│   ├── STRUCTURE.md
│   └── SETUP.md
│
├── frontend/
│
├── backend/
│
├── .gitignore
├── LICENSE
├── README.md
└── package.json
```

---

# Documentation

```text
docs/
│
├── PRD.md
├── DESIGN.md
├── ROADMAP.md
├── API.md
├── STRUCTURE.md
└── SETUP.md
```

## Purpose

### PRD.md

Product requirements and feature specifications.

### DESIGN.md

Complete design system and UI guidelines.

### ROADMAP.md

Development phases and future plans.

### API.md

Backend API documentation.

### STRUCTURE.md

Project organization and folder explanations.

### SETUP.md

Development environment and installation guide.

---

# Frontend Structure

```text
frontend/
│
├── public/
│
├── src/
│   ├── assets/
│   ├── components/
│   ├── layouts/
│   ├── pages/
│   ├── hooks/
│   ├── services/
│   ├── context/
│   ├── routes/
│   ├── utils/
│   ├── constants/
│   ├── styles/
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── package.json
├── vite.config.js
└── tailwind.config.js
```

---

# Frontend Folder Explanation

## assets/

Images, icons, logos, and static resources.

---

## components/

Reusable UI components.

Examples:

* Button
* Input
* Navbar
* Footer
* Card
* Modal
* ThemeToggle
* Loader
* Skeleton

---

## layouts/

Application layouts.

Examples:

* MainLayout
* EmptyLayout

---

## pages/

Application pages.

Examples:

* Home
* About
* History
* Settings
* 404

---

## hooks/

Custom React hooks.

Examples:

* useTheme
* useClipboard
* useDownload
* useLocalStorage

---

## services/

API communication.

Examples:

* downloadService
* mediaService

---

## context/

Global state.

Examples:

* Theme Context
* App Context

---

## routes/

Application routing.

---

## utils/

Helper functions.

Examples:

* URL validation
* Date formatting
* File size formatting

---

## constants/

Application constants.

Examples:

* Supported platforms
* Routes
* Theme values

---

## styles/

Global styling.

---

# Backend Structure

```text
backend/
│
├── src/
│   ├── config/
│   ├── controllers/
│   ├── routes/
│   ├── services/
│   ├── middleware/
│   ├── validators/
│   ├── utils/
│   ├── downloads/
│   ├── temp/
│   ├── logs/
│   ├── app.js
│   └── server.js
│
├── package.json
└── .env.example
```

---

# Backend Folder Explanation

## config/

Configuration files.

Examples:

* Environment
* Application settings

---

## controllers/

Handle incoming requests and return responses.

---

## routes/

API endpoint definitions.

---

## services/

Business logic.

Examples:

* Platform detection
* Media information
* Download service
* FFmpeg service

---

## middleware/

Shared middleware.

Examples:

* Error handler
* Validation
* Rate limiter
* Logger

---

## validators/

Input validation.

Examples:

* URL validation
* Request validation

---

## utils/

Utility functions.

Examples:

* File helpers
* Platform helpers
* Format helpers

---

## downloads/

Temporary downloaded files.

Automatically cleaned after download.

---

## temp/

Temporary processing files.

---

## logs/

Application logs.

Development and debugging only.

---

# Development Principles

Every folder should have a single responsibility.

Avoid placing unrelated code together.

---

# Naming Convention

Folders

lowercase

Example

```text
components
services
controllers
```

---

Files

camelCase

Examples

```text
downloadService.js
videoCard.jsx
themeToggle.jsx
```

---

Components

PascalCase

Examples

```text
Navbar.jsx
VideoCard.jsx
DownloadButton.jsx
```

---

Variables

camelCase

Example

```javascript
downloadUrl
selectedQuality
videoInfo
```

---

Constants

UPPER_CASE

Example

```javascript
MAX_FILE_SIZE
SUPPORTED_PLATFORMS
```

---

# Import Order

1. External libraries
2. Internal modules
3. Components
4. Styles

---

# Code Organization

Every file should have one responsibility.

Avoid large files.

Target:

* Components under 250 lines
* Utility files under 200 lines
* Services focused on one task

---

# Development Rules

* Keep components reusable.
* Keep functions small.
* Avoid duplicated code.
* Use descriptive names.
* Separate UI from business logic.
* Validate all user input.
* Handle all possible errors.

---

# Future Expansion

The structure should support adding new platforms by creating new service modules rather than changing existing code.

Future additions may include:

* TikTok
* Facebook
* Reddit
* X (Twitter)
* Vimeo
* Pinterest

No major restructuring should be required.

---

# MVP Development Order

1. Project setup
2. Frontend layout
3. Theme system
4. Backend server
5. URL validation
6. Platform detection
7. Media information
8. Quality selection
9. Download service
10. Error handling
11. Testing
12. Deployment

---

# Project Goals

The project structure should be:

* Clean
* Modular
* Beginner-friendly
* Scalable
* Easy to maintain
* Easy to extend
* Production-ready

---

# End of STRUCTURE.md
