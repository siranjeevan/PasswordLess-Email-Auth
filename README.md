# Firebase Email Link Authentication Module

This project implements a complete **Passwordless Email Link Authentication** flow using React (Vite) and Firebase v9+.

## Features
- **Passwordless Login**: Secure email magic link.
- **Persistence**: `AuthContext` manages user session state.
- **Protected Routes**: Components to guard authenticated pages.
- **Cross-Device Support**: Handles email re-entry if the link is opened on a different device.
- **Clean UI**: Minimalist, responsive design with error handling.

## Project Structure
```
src/
├── components/
│   └── ProtectedRoute.jsx  # Guard for private routes
├── context/
│   └── AuthContext.jsx     # Firebase Auth Provider
├── pages/
│   ├── Login.jsx           # Entry point (sends link)
│   ├── FinishLogin.jsx     # Landing page (verifies link)
│   └── Dashboard.jsx       # Example protected page
├── firebase.js             # Firebase configuration
├── App.jsx                 # Routing setup
└── index.css               # Global styles
```

## How to Reuse (Module Integration)

To use this authentication module in another project:

1.  **Dependencies**:
    ```bash
    npm install firebase react-router-dom
    ```

2.  **Copy Files**:
    - Copy `src/context/AuthContext.jsx`
    - Copy `src/components/ProtectedRoute.jsx`
    - Copy `firebase.js` (Update with your own config!)
    - Copy the `src/pages` folder.

3.  **Setup Provider**:
    Wrap your app in `AuthProvider`:
    ```jsx
    // src/App.jsx
    import { AuthProvider } from "./context/AuthContext";
    
    function App() {
      return (
        <AuthProvider>
          <Router> ... </Router>
        </AuthProvider>
      );
    }
    ```

4.  **Firebase Config**:
    Replace the keys in `src/firebase.js` with your own project keys from the Firebase Console.

## Configuration Requirements
In your Firebase Console:
1.  Go to **Authentication** > **Sign-in method**.
2.  Enable **Email/Password**.
3.  Enable **Email link (passwordless sign-in)**.
4.  Add your hosting domain (or `localhost`) to **Authorized Domains**.

## Common Issues
- **Emails in Spam**: Emails from the free `@firebaseapp.com` domain often go to Spam. To fix, you must use a Custom Domain with verified DNS records.
