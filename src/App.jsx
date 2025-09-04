// import { Routes, Route, Link, Navigate } from 'react-router-dom';
// import { useAuth } from './context/AuthContext.jsx';

// import LoginPage from './pages/LoginPage.jsx';
// import RegisterPage from './pages/RegisterPage.jsx';
// import HomePage from './pages/HomePage.jsx';
// import ReportIssuePage from './pages/ReportIssuePage.jsx';
// import AdminDashboard from './pages/AdminDashboard.jsx';
// // --- Placeholder Page Components ---
// // To fix the error, we are defining these components here temporarily.
// // This allows the main app structure to work before we create the actual files.
// //import ProtectedRoute from './components/layout/ProtectedRoute.jsx';
// //import AdminRoute from './components/layout/AdminRoute.jsx';

// // --- End of Placeholders ---

// // This component protects routes that require a user to be logged in.
// // If the user is not authenticated, it redirects them to the login page.
// function ProtectedRoute({ children }) {
//   const { isAuthenticated } = useAuth();
//   if (!isAuthenticated) {
//     return <Navigate to="/login" replace />;
//   }
//   return children;
// }

// // The main navigation bar for the application.
// // It shows different links based on whether the user is logged in.
// function Navbar() {
//   const { isAuthenticated, logout } = useAuth();

//   return (
//     <header style={{
//       display: 'flex',
//       justifyContent: 'space-between',
//       alignItems: 'center',
//       padding: '1rem 2rem',
//       backgroundColor: '#fff',
//       borderBottom: '1px solid #e0e0e0'
//     }}>
//       <Link to="/" style={{ fontWeight: 'bold', fontSize: '1.2rem', textDecoration: 'none', color: '#2c3e50' }}>
//         City Reporter
//       </Link>
//       <nav style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
//         {isAuthenticated ? (
//           <>
//             <Link to="/report" style={{ textDecoration: 'none', color: '#3498db' }}>Report Issue</Link>
//             <button
//               onClick={logout}
//               style={{
//                 background: 'transparent',
//                 border: '1px solid #e74c3c',
//                 color: '#e74c3c',
//                 borderRadius: '5px',
//                 cursor: 'pointer',
//                 padding: '0.4rem 0.8rem'
//               }}
//             >
//               Logout
//             </button>
//           </>
//         ) : (
//           <>
//             <Link to="/login" style={{ textDecoration: 'none', color: '#3498db' }}>Login</Link>
//             <Link to="/register" style={{ textDecoration: 'none', color: '#3498db' }}>Register</Link>
//           </>
//         )}
//       </nav>
//     </header>
//   );
// }

// // The main App component that defines the structure and routing of the application.
// function App() {
//   return (
//     <div>
//       <Navbar />
//       <main>
//         <Routes>
//           {/* Publicly accessible routes */}
//           <Route path="/" element={<HomePage />} />
//           <Route path="/login" element={<LoginPage />} />
//           <Route path="/register" element={<RegisterPage />} />

//           {/* A route that is protected. Only logged-in users can access it. */}
//           <Route
//             path="/report"
//             element={
//               <ProtectedRoute>
//                 <ReportIssuePage />
//               </ProtectedRoute>
//             }
//           />
//         </Routes>
//       </main>
//     </div>
//   );
// }

// export default App;

import { Routes, Route, Link, Navigate } from 'react-router-dom';
import { useAuth } from '/src/context/AuthContext.jsx';
import './index.css'; // or wherever your Tailwind CSS file is

// --- Import all page components ---
import LoginPage from '/src/pages/LoginPage.jsx';
import RegisterPage from '/src/pages/RegisterPage.jsx';
import HomePage from '/src/pages/HomePage.jsx';
import ReportIssuePage from '/src/pages/ReportIssuePage.jsx';
import AdminDashboard from '/src/pages/AdminDashboard.jsx';

// --- Import layout and routing components ---
import ProtectedRoute from '/src/components/layout/ProtectedRoute.jsx';
import AdminRoute from '/src/components/layout/AdminRoute.jsx';

/**
 * The main navigation bar for the application.
 * It dynamically changes its links based on the user's login and admin status.
 */


function Navbar() {
  const { isAuthenticated, isAdmin, logout } = useAuth();

  return (
    <header
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '1rem 2rem',
        backgroundColor: '#5E4B8B',         // deeper violet purple
        borderBottom: '2px solid #9F8DDC',  // soft lavender border
        color: '#E6E0F8',                   // very light lavender text
      }}
    >
      <Link
        to="/"
        style={{
          fontWeight: 'bold',
          fontSize: '1.3rem',
          textDecoration: 'none',
          color: '#D1C4E9',                // pastel violet text
          letterSpacing: '0.05em',
        }}
      >
        City Reporter
      </Link>
      <nav style={{ display: 'flex', gap: '1.75rem', alignItems: 'center' }}>
        {isAdmin && (
          <Link
            to="/admin"
            style={{
              fontWeight: '600',
              color: '#CE93D8',          // medium pastel violet
              textDecoration: 'none',
            }}
          >
            Admin Dashboard
          </Link>
        )}

        {isAuthenticated ? (
          <>
            <Link
              to="/report"
              style={{
                textDecoration: 'none',
                color: '#B39DDB',        // light purple
                fontWeight: '500',
              }}
            >
              Report Issue
            </Link>
            <button
              onClick={logout}
              style={{
                backgroundColor: '#9575CD', // muted violet button bg
                border: 'none',
                color: '#FFF',
                borderRadius: '6px',
                cursor: 'pointer',
                padding: '0.5rem 1rem',
                fontWeight: '600',
                transition: 'background-color 0.3s ease',
              }}
              onMouseEnter={e => (e.target.style.backgroundColor = '#7E57C2')}
              onMouseLeave={e => (e.target.style.backgroundColor = '#9575CD')}
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link
              to="/login"
              style={{
                textDecoration: 'none',
                color: '#B39DDB',
                fontWeight: '500',
              }}
            >
              Login
            </Link>
            <Link
              to="/register"
              style={{
                textDecoration: 'none',
                color: '#B39DDB',
                fontWeight: '500',
              }}
            >
              Register
            </Link>
          </>
        )}
      </nav>
    </header>
  );
}



/**
 * The main App component that defines the application structure and all page routes.
 */
function App() {
    return (
        <div>
            <Navbar />
            <main>
                <Routes>
                    {/* Public Routes */}
                    <Route path="/login" element={<LoginPage />} />
                    <Route path="/register" element={<RegisterPage />} />
                    <Route path="/" element={<HomePage />} />

                    {/* Protected Route for regular logged-in users */}
                    <Route 
                        path="/report" 
                        element={
                            <ProtectedRoute>
                                <ReportIssuePage />
                            </ProtectedRoute>
                        } 
                    />
                    
                    {/* Protected Route for admin users only */}
                    <Route 
                        path="/admin" 
                        element={
                            <AdminRoute>
                                <AdminDashboard />
                            </AdminRoute>
                        } 
                    />
                </Routes>
            </main>
        </div>
    );
}

export default App;



