import React from 'react';
import { Link, useLocation } from 'react-router-dom';

export function Navbar() {
  const location = useLocation(); // get current route

  return (
    <header className='my-4'>
      <img src="/Group-10-1.webp" alt="" className='nav-img-2'/>
      <img src="/image-10.webp" alt="" className='nav-img'/>
      <img src="/image-10.webp" alt="" className='nav-img1'/>
      <nav className="navbar navbar-expand-lg navbar-light">
        <div className="container">
          <Link className="navbar-brand d-flex align-items-center" to="/">
            <img src="/orbital-webworks.png" alt="Logo" className="logo me-1" />
            <span>Web Magic in Motion</span>
          </Link>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
            aria-controls="navbarNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
          <input type="checkbox" name='toggle-menue' id='toggle-menue' />
          <label htmlFor="toggle-menue" type='button' class='toggle-btn'>
            <div className="bar"></div>
            <div className="bar"></div>
            <div className="bar"></div>
          </label>
          </button>

          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item">
                <Link className={`nav-link ${location.pathname === '/' ? 'active' : ''}`} to="/">Home</Link>
              </li>
              <li className="nav-item">
                <Link className={`nav-link ${location.pathname === '/about' ? 'active' : ''}`} to="/about">About</Link>
              </li>
              <li className="nav-item">
                <Link className={`nav-link ${location.pathname === '/services' ? 'active' : ''}`} to="/services">Services</Link>
              </li>
              <li className="nav-item">
                <Link className={`nav-link ${location.pathname === '/project' ? 'active' : ''}`} to="/project">Project</Link>
              </li>
              <li className="nav-item">
                <Link className={`nav-link ${location.pathname === '/contact-us' ? 'active' : ''}`} to="/contact-us">Contact</Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </header>
  );
}
