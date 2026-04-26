import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="bg-gray-900 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <div className="text-xl font-bold">
            Cryptography Demo
          </div>
          <div className="flex space-x-6">
            <Link to="/" className="hover:text-gray-300 transition">Home</Link>
            <Link to="/digital-signature" className="hover:text-gray-300 transition">Digital Signature</Link>
            <Link to="/hash-compare" className="hover:text-gray-300 transition">Hash Compare</Link>
            <Link to="/hmac" className="hover:text-gray-300 transition">HMAC</Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;