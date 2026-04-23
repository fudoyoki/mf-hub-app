import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route, Link, useNavigate } from 'react-router-dom';

// Lazy load the remote app
const RemoteApp = lazy(() => import('remoteApp/App'));

function HomePage() {
  return (
    <div className="card">
      <h1>🏠 Hub App - Home</h1>
      <p>This is the <strong>Hub Application</strong> (running on port 3000).</p>
      <p>It can load remote micro-frontends using Webpack Module Federation.</p>
      <p><strong>TypeScript enabled!</strong></p>
      <Link to="/remote">
        <button>Load Remote App →</button>
      </Link>
    </div>
  );
}

function RemotePage() {
  const navigate = useNavigate();
  
  return (
    <div className="card">
      <button onClick={() => navigate('/')}>← Back to Home</button>
      <h2>Remote App Loaded Below:</h2>
      <div style={{ 
        marginTop: '20px', 
        padding: '20px', 
        background: '#f0f9ff', 
        borderRadius: '6px',
        border: '2px dashed #0070f3'
      }}>
        <Suspense fallback={<p>Loading remote app...</p>}>
          <RemoteApp />
        </Suspense>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/remote" element={<RemotePage />} />
      </Routes>
    </BrowserRouter>
  );
}
