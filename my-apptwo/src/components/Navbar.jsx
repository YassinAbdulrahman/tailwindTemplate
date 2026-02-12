import { useState } from "react";

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const Links = [
    { name: "Home", href: "/" },
    { name: "AI types", href: "/about" },
    { name: "Contact", href: "/contact" },
    { name: "benfits", href: "/benfits" },
  ];
  return (
    <nav className="bg-white backdrop-blur-md shadow-sm fixed w-full z-50">
      <div className="app-container flex items-center justify-between h-16">
        <span className="gradient-text text-2xl font-bold">AI Revoluation</span>
        <div className="hidden md:flex items-center space-x-8">
          {Links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-gray-700 hover:text-primary transition-colors"
            >
              {link.name}
            </a>
          ))}
          <a href="#" className="nav-btn">
            Get Started
          </a>
        </div>
        <button onClick={()=>{setIsMenuOpen(!isMenuOpen)}} className="md:hidden p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100 foucs:outline-none">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
            className="size-6"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
            />
          </svg>
        </button>
      </div>
      {isMenuOpen && (
         <div className="md:hidden bg-white shadow-lg rounded-b-lg px-2 pb-3 pt-2 space-y-1">
          {Links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="mobile-nav-item"
            >
              {link.name}
            </a>
          ))}
          <a href="#" className="mobile-nav-btn">
            Get Started
          </a>
         </div>
      )
      }
    </nav>
  );
}

export default Navbar;
