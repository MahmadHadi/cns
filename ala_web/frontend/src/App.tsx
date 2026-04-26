import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './src/pages/Home';
import DigitalSignature from './src/pages/DigitalSignature';
import HashCompare from './src/pages/HashCompare';
import HmacSimulation from './src/pages/HmacSimulation';
import Navbar from './src/components/Navbar';

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/digital-signature" element={<DigitalSignature />} />
        <Route path="/hash-compare" element={<HashCompare />} />
        <Route path="/hmac" element={<HmacSimulation />} />
      </Routes>
    </Router>
  );
}

export default App;