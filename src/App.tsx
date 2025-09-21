import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import PortfolioDashboard from './components/PortfolioDashboard';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-900">
        <Routes>
          <Route path="/" element={<PortfolioDashboard />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
