# CDMA Frontend — Architecture & Implementation Plan (v2)

> Revised after senior frontend review — all 14 improvements incorporated.

## 1. Tech Stack

| Layer | Choice |
|---|---|
| **Framework** | React 19 (Vite) |
| **Styling** | Tailwind CSS v4 |
| **Routing** | React Router v7 |
| **State** | React Context (Auth + Chat + Preferences) |
| **HTTP** | Fetch API |
| **Streaming** | SSE via dedicated `chatStreamService` + `useStream` hook |
| **Icons** | Lucide React + custom `components/icons/` |
| **Markdown** | `react-markdown` + `remark-gfm` |

---

## 2. Design System

| Token | Hex | Usage |
|---|---|---|
| `bg0` | `#0b0f14` | Page background |
| `surface` | `#111a24` | Cards, sidebar |
| `surface2` | `#162131` | Hover / elevated |
| `text` | `#e6edf3` | Primary text |
| `muted` | `#93a4b8` | Secondary text |
| `border` | `#243246` | Borders |
| `accent` | `#7c3aed` | Primary actions |

Font: **Inter** (Google Fonts)

---

## 3. Folder Structure

```
src/
├── assets/
│   ├── images/
│   ├── icons/
│   ├── logos/
│   └── illustrations/
│
├── components/
│   ├── ui/                    # Reusable primitives
│   │   ├── Button.jsx
│   │   ├── Card.jsx
│   │   ├── Modal.jsx
│   │   ├── TextInput.jsx
│   │   ├── Avatar.jsx
│   │   ├── Spinner.jsx
│   │   ├── Skeleton.jsx
│   │   ├── IconButton.jsx
│   │   ├── ErrorMessage.jsx
│   │   └── EmptyState.jsx
│   ├── layout/
│   │   ├── AppShell.jsx
│   │   ├── Sidebar.jsx
│   │   └── TopBar.jsx
│   ├── chat/
│   │   ├── Composer.jsx
│   │   ├── MessageList.jsx
│   │   ├── MessageBubble.jsx
│   │   ├── StreamMessage.jsx
│   │   ├── TypingIndicator.jsx
│   │   ├── ChatList.jsx
│   │   └── SuggestionChips.jsx
│   ├── icons/
│   │   ├── SendIcon.jsx
│   │   ├── AttachIcon.jsx
│   │   └── MicIcon.jsx
│   └── onboarding/
│       └── PreferencesForm.jsx
│
├── pages/
│   ├── SignIn.jsx
│   ├── Register.jsx
│   ├── Chat.jsx
│   ├── KnowledgeGraph.jsx
│   ├── Settings.jsx
│   └── Onboarding.jsx
│
├── context/
│   ├── AuthContext.jsx
│   ├── ChatContext.jsx
│   └── PreferencesContext.jsx
│
├── services/
│   ├── api.js                 # Fetch wrapper (base URL, auth headers)
│   ├── authService.js
│   ├── chatService.js         # CRUD for chats
│   ├── chatStreamService.js   # SSE connection, stream tokens, cancel
│   └── userService.js
│
├── hooks/
│   ├── useAuth.js
│   ├── useChat.js
│   ├── useStream.js           # SSE token streaming hook
│   └── useClickOutside.js
│
├── routes/
│   ├── AppRouter.jsx
│   ├── ProtectedRoute.jsx
│   ├── OnboardingGuard.jsx
│   └── routeConstants.js      # ROUTES enum — no hardcoded paths
│
├── types/
│   ├── user.js
│   ├── chat.js
│   ├── message.js
│   └── preferences.js
│
├── constants/
│   ├── apiRoutes.js           # API endpoint paths
│   └── chatRoles.js           # USER / ASSISTANT enum
│
├── config/
│   ├── apiConfig.js           # API_BASE_URL, timeouts
│   └── themeConfig.js         # Color tokens, font config
│
├── utils/
│   ├── helpers.js             # Date formatting, truncation
│   └── tokenManager.js        # getToken, setToken, removeToken
│
├── App.jsx
├── main.jsx
└── index.css
```

---

## 4. Key Architectural Decisions

### Context Split (not monolithic AppContext)
| Context | Owns |
|---|---|
| `AuthContext` | User profile, token, login/logout |
| `ChatContext` | Chat list, active chat, messages, streaming state |
| `PreferencesContext` | User preferences, onboarding status |

### SSE Streaming Separation
- **`chatStreamService.js`** — low-level: opens SSE connection, emits token callbacks, handles cancel/abort
- **`useStream.js`** — React hook wrapping the service, manages streaming state & cleanup
- **`StreamMessage.jsx`** — renders partial AI response with cursor animation

### Token Management
- `tokenManager.js` centralizes all `localStorage` read/write for JWT — no scattered `localStorage` calls

---

## 5. Route Map

Defined in `routeConstants.js`:

```js
export const ROUTES = {
  SIGNIN:     "/signin",
  REGISTER:   "/register",
  ONBOARDING: "/onboarding",
  CHAT:       "/",
  CHAT_BY_ID: "/chat/:chatId",
  KNOWLEDGE:  "/knowledge",
  SETTINGS:   "/settings",
}
```

| Route | Guard |
|---|---|
| `/signin`, `/register` | Public only |
| `/onboarding` | Auth required |
| All others | Auth + Onboarding complete |

---

## 6. Phased Build Order

| Phase | Deliverable |
|---|---|
| **1** | Vite + Tailwind + design tokens + full folder scaffold |
| **2** | UI primitives (Button, Card, TextInput, Modal, Spinner, Skeleton, ErrorMessage, EmptyState, Avatar, IconButton) |
| **3** | `types/`, `constants/`, `config/`, `utils/tokenManager` |
| **4** | Auth layer — AuthContext, authService, SignIn, Register |
| **5** | App Shell — Sidebar, TopBar, AppShell + routing (ProtectedRoute, OnboardingGuard) |
| **6** | Chat components — Composer, MessageBubble, MessageList, StreamMessage, TypingIndicator, ChatList, SuggestionChips, custom icons |
| **7** | Chat page + chatStreamService + useStream + ChatContext |
| **8** | Onboarding page + PreferencesContext |
| **9** | Knowledge Graph + Settings pages |
| **10** | Polish — animations, responsive, skeleton loaders, empty states |

---

## 7. Verification Plan

- `npm run dev` — no console errors after each phase
- `npm run build` — production build succeeds
- Browser verification at key milestones (auth flow, streaming, onboarding redirect)
- User confirmation checkpoint after every phase
