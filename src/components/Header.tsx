import { Link } from 'react-router-dom';

const Header = () => {
  return (
    <header className="bg-usa-blue text-white shadow-md">
      <div className="container mx-auto px-4 py-4">
        <nav className="flex items-center justify-between">
          <div className="text-2xl font-bold">
            <Link to="/" className="hover:text-gray-200 transition-colors">
              USA Portfolio
            </Link>
          </div>
          <div className="space-x-6">
            <Link to="/" className="hover:text-gray-200 transition-colors">
              Home
            </Link>
            <Link to="/about" className="hover:text-gray-200 transition-colors">
              About
            </Link>
            <Link to="/portfolio" className="hover:text-gray-200 transition-colors">
              Portfolio
            </Link>
            <Link to="/contact" className="hover:text-gray-200 transition-colors">
              Contact
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Header;
