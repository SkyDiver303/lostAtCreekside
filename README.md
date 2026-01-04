# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Lost At Creekside is a React-based lost and found application for Creekside High School. Students can report lost or found items, search the database, and administrators moderate submissions. The app uses Firebase for authentication, database (Firestore), and file storage.

## Development Commands

```bash
# Start development server (Vite)
npm run dev

# Build for production
npm run build

# Run ESLint
npm run lint

# Preview production build
npm run preview
```

## Tech Stack

- **Frontend**: React 19 with Vite
- **Routing**: React Router v7
- **UI Framework**: React Bootstrap 5
- **Animations**: Framer Motion
- **Backend**: Firebase (Firestore, Auth, Storage)
- **Styling**: Bootstrap CSS + custom CSS
- **Build Tool**: Vite
- **Icons**: React Icons
- **Date Handling**: date-fns, react-datepicker
- **Image Processing**: browser-image-compression

## Architecture

### Firebase Configuration

Firebase is initialized in `src/firebase.js` using CDN imports (not npm packages). All Firebase modules (Firestore, Auth, Storage) are imported and re-exported from this single file. Other components import Firebase utilities from this centralized location.

**Important**: The Firebase configuration includes a public API key, which is normal for client-side Firebase apps. Firebase security is enforced through Firestore security rules on the backend, not by hiding the API key.

### Authentication & Authorization

The app uses a two-tier authorization system:

1. **AuthProvider Context** (`src/utils/auth.jsx`): Wraps the entire app in `main.jsx`. Listens to Firebase auth state and fetches user role (`userLevel`) from Firestore `users` collection. Provides `currentUser`, `userLevel`, and `loading` via `useAuth()` hook.

2. **Route Protection**:
   - `ProtectedRoute` (`src/pages/ProtectedRoute.jsx`): Requires authenticated user
   - `AdminProtectedRoute` (`src/pages/AdminProtectedRoute.jsx`): Requires authenticated user with `userLevel: 'admin'`
   - Both components redirect to `/unauthorized` if conditions aren't met

### Routing Structure

Routes are defined in `src/App.jsx`:

- **Public routes**: `/`, `/sign-in`, `/sign-up`, `/help`, `/unauthorized`
- **Protected routes** (auth required): `/account`, `/database`, `/item/:id`, `/users-items`, `/lost-item-submission`, `/found-item-submission`, `/notification`
- **Admin-only routes**: `/admin` (nested within protected routes)

### Data Flow

**Item Submissions**:
1. User fills form in `LostItemSubmission.jsx` or `FoundItemSubmission.jsx`
2. Form data passed to `itemSubmission()` in `src/utils/itemSubmission.js`
3. Images are compressed and uploaded to Firebase Storage
4. Item document created in Firestore `items` collection with `submissionStatus: "pending"`
5. Admin reviews in `/admin` route and approves/rejects

**Real-time Data**:
- `src/utils/database.js` exports optimized Firestore query functions:
  - `listenToApprovedItems()` - For public Database page (server-side filters, limits)
  - `listenToAdminItems()` - For Admin page (filters by submission status)
  - `listenToUserItems()` - For user's own items on Account page
  - `listenToItem()` - For single item detail view (fetches ONE document, not all)
  - `fetchApprovedItems()` - For cursor-based pagination
- All queries use server-side `limit()` to prevent loading too many items
- `Database.jsx` uses `listenToApprovedItems()` with status filter for efficient queries

### Key Data Structures

**Item Document** (Firestore `items` collection):
```javascript
{
  userId: string,
  itemName: string,
  itemDescription: string,
  itemType: string,          // from types filter array
  itemLocation: string,       // from locations filter array
  itemDate: string,          // YYYY-MM-DD
  itemTime: string,
  itemColors: string[],      // from colors filter array
  itemBrand: string | null,
  additionalDetails: string | null,
  itemImageUrl: string | null,      // Full-size image URL
  itemThumbnailUrl: string | null,  // 300px thumbnail for list views
  submissionStatus: "pending" | "approved" | "rejected",
  itemStatus: "lost" | "found" | "recovered",
  createdAt: string          // ISO timestamp for sorting
}
```

**User Document** (Firestore `users` collection):
```javascript
{
  userLevel: "user" | "admin"
  // other user fields...
}
```

### Filter System

Filters are defined in `src/utils/filters.js` as arrays:
- `colors`: Array of color options
- `types`: Array of item type options
- `locations`: Array of location options

The Database page (`src/pages/Database.jsx`) implements:
- Multi-select color filtering
- Single-select location filtering (radio behavior)
- Single-select type filtering (radio behavior)
- Date range filtering
- Text search with debouncing (400ms delay)
- Item status filtering (lost/found/recovered)
- Client-side pagination

### Component Organization

```
src/
├── App.jsx                   # Main app with routing
├── main.jsx                  # Entry point, wraps with AuthProvider
├── firebase.js               # Firebase config and exports
├── Navbar/
│   └── Navbar.jsx           # Global navigation
├── footnote/
│   └── Footnote.jsx         # Global footer
├── pages/                   # Route components
│   ├── Home.jsx
│   ├── SignIn.jsx / SignUp.jsx
│   ├── Database.jsx         # Main search interface
│   ├── itemDetail.jsx       # Individual item view
│   ├── LostItemSubmission.jsx / FoundItemSubmission.jsx
│   ├── Account.jsx / UsersItem.jsx
│   ├── Admin.jsx            # Admin dashboard
│   ├── Notification.jsx
│   ├── ProtectedRoute.jsx / AdminProtectedRoute.jsx
│   └── Unauthorized.jsx / NotFound.jsx
├── utils/                   # Utility functions and hooks
│   ├── auth.jsx             # AuthProvider context
│   ├── database.js          # Firestore queries
│   ├── itemSubmission.js    # Item creation logic
│   ├── signIn.js / signUp.js / admin.js / userinfo.js
│   ├── message.js / notification.js
│   ├── filters.js           # Filter option arrays
│   ├── formatDate.js        # Date formatting
│   ├── multiSelect.jsx      # Custom multi-select component
│   └── AutoComplete.jsx     # Autocomplete input component
└── styles/                  # CSS files
```

## Important Patterns

### Working with Firebase

Always import Firebase utilities from `src/firebase.js`, not directly from Firebase CDN:

```javascript
import { db, auth, collection, getDocs } from '../firebase.js';
```

### Using Authentication

```javascript
import { useAuth } from '../utils/auth.jsx';

function MyComponent() {
  const { currentUser, userLevel, loading } = useAuth();

  if (loading) return <div>Loading...</div>;
  // currentUser is null if not authenticated
  // userLevel is 'user' or 'admin' (or null)
}
```

### Real-time Firestore Listeners

Always unsubscribe in cleanup:

```javascript
useEffect(() => {
  const unsubscribe = listenToItems(setItems);
  return () => unsubscribe();
}, []);
```

## ESLint Configuration

Custom rule: `no-unused-vars` ignores variables matching `^[A-Z_]` pattern (constants and React components).

## Building and Deployment

Vite builds to `dist/` directory. The project includes a `dist/404.html` for handling client-side routing on static hosts.
