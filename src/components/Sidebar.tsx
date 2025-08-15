'use client';

import React, { useState, useEffect, useRef } from 'react';

interface SidebarLink {
  id: string;
  label: string;
  href: string;
  icon: string;
  external?: boolean;
}

interface SidebarProps {
  isOpen?: boolean;
  toggleSidebar?: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen, toggleSidebar }) => {
  const sidebarRef = useRef<HTMLDivElement>(null);
  const linkTextsRef = useRef<NodeListOf<Element> | null>(null);
  const [isExpanded, setIsExpanded] = useState(false);
  
  // Lojistik sitesi için navigation links
  const links: SidebarLink[] = [
    { id: 'home', label: 'Ana Sayfa', href: '#home', icon: 'bi-house-door' },
    { id: 'services', label: 'Hizmetlerimiz', href: '#services', icon: 'bi-box-seam' },
    { id: 'routes', label: 'Lojistik Ağımız', href: '#routes', icon: 'bi-truck' },
    { id: 'contact', label: 'İletişim', href: '#contact', icon: 'bi-geo-alt' },
    { 
      id: 'phone', 
      label: 'Telefon', 
      href: 'tel:+905421364949', 
      icon: 'bi-telephone text-primary',
      external: true
    },
    { 
      id: 'whatsapp', 
      label: 'WhatsApp', 
      href: 'https://wa.me/905421364949?text=Merhaba, İstambar Lojistik hakkında bilgi almak istiyorum.', 
      icon: 'bi-whatsapp text-success',
      external: true
    }
  ];

  // Sidebar genişletme/daraltma
  const handleSidebarToggle = () => {
    const newExpandedState = !isExpanded;
    setIsExpanded(newExpandedState);
    
    if (sidebarRef.current) {
      sidebarRef.current.style.width = newExpandedState ? '250px' : '50px';
    }
    
    if (linkTextsRef.current) {
      setTimeout(() => {
        if (linkTextsRef.current) {
          linkTextsRef.current.forEach(text => {
            (text as HTMLElement).style.opacity = newExpandedState ? '1' : '0';
          });
        }
      }, newExpandedState ? 150 : 0);
    }
  };

  // Smooth scroll fonksiyonu
  const handleSmoothScroll = (href: string, e: React.MouseEvent) => {
    if (href.startsWith('#')) {
      e.preventDefault();
      const targetElement = document.querySelector(href);
      if (targetElement) {
        targetElement.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    }
  };

  // Initialize refs after component mounts
  useEffect(() => {
    if (sidebarRef.current) {
      linkTextsRef.current = sidebarRef.current.querySelectorAll('.link-text');
    }
  }, []);

  return (
    <div 
      className="d-flex flex-column bg-white shadow-lg position-fixed h-100 overflow-auto"
      id="sidebar"
      style={{ 
        width: isExpanded ? '250px' : '50px', 
        transition: 'width 0.3s ease', 
        zIndex: 1200,
        left: 0,
        top: 0,
        height: '100vh',
        borderRight: '1px solid rgba(0,0,0,0.1)'
      }}
      ref={sidebarRef}
    >
      <div className="d-flex flex-column h-100" style={{ padding: '15px 5px' }}>
        {/* Hamburger Menu Icon */}
        <div 
          className="d-flex align-items-center justify-content-center mb-4 position-relative overflow-hidden"
          style={{ height: '40px', cursor: 'pointer' }}
          onClick={handleSidebarToggle}
        >
          <i className={`bi ${isExpanded ? 'bi-x' : 'bi-list'} text-primary`} style={{ fontSize: '24px' }}></i>
          <span 
            className="ms-3 fw-bold link-text text-primary position-absolute"
            style={{
              left: '50px', 
              whiteSpace: 'nowrap', 
              opacity: isExpanded ? 1 : 0, 
              transition: 'opacity 0.2s ease',
              fontSize: '18px'
            }}
          >
            İstambar Lojistik
          </span>
        </div>
        
        {/* Navigation Links */}
        <div className="mt-3 d-flex flex-column gap-2">
          {links.map(link => (
            <div className="sidebar-menu-item" key={link.id}>
              {link.external ? (
                <a 
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="d-flex align-items-center text-decoration-none py-3 px-0 rounded position-relative overflow-hidden text-dark"
                  style={{ height: '50px', transition: 'background-color 0.2s ease' }}
                  onMouseOver={(e) => {
                    e.currentTarget.style.backgroundColor = 'rgba(0, 123, 255, 0.1)';
                  }}
                  onMouseOut={(e) => {
                    e.currentTarget.style.backgroundColor = 'transparent';
                  }}
                >
                  <div className="d-flex align-items-center justify-content-center" style={{ width: '50px', minWidth: '50px' }}>
                    <i className={`${link.icon}`} style={{ fontSize: '18px', color: '#333' }}></i>
                  </div>
                  <span 
                    className="ms-3 link-text position-absolute fw-medium"
                    style={{
                      left: '50px', 
                      whiteSpace: 'nowrap', 
                      opacity: isExpanded ? 1 : 0, 
                      transition: 'opacity 0.2s ease'
                    }}
                  >
                    {link.label}
                  </span>
                </a>
              ) : (
                <a 
                  href={link.href}
                  onClick={(e) => handleSmoothScroll(link.href, e)}
                  className="d-flex align-items-center text-decoration-none py-3 px-0 rounded position-relative overflow-hidden text-dark"
                  style={{ height: '50px', transition: 'background-color 0.2s ease' }}
                  onMouseOver={(e) => {
                    e.currentTarget.style.backgroundColor = 'rgba(0, 123, 255, 0.1)';
                  }}
                  onMouseOut={(e) => {
                    e.currentTarget.style.backgroundColor = 'transparent';
                  }}
                >
                  <div className="d-flex align-items-center justify-content-center" style={{ width: '50px', minWidth: '50px' }}>
                    <i className={`${link.icon}`} style={{ fontSize: '18px', color: '#333' }}></i>
                  </div>
                  <span 
                    className="ms-3 link-text position-absolute fw-medium"
                    style={{
                      left: '50px', 
                      whiteSpace: 'nowrap', 
                      opacity: isExpanded ? 1 : 0, 
                      transition: 'opacity 0.2s ease'
                    }}
                  >
                    {link.label}
                  </span>
                </a>
              )}
            </div>
          ))}
        </div>
        
        {/* Footer */}
        <div className="mt-auto pt-4 border-top">
          <div className="text-center">
            <div 
              className="link-text small text-muted"
              style={{
                opacity: isExpanded ? 1 : 0, 
                transition: 'opacity 0.2s ease'
              }}
            >
              © 2024 İstambar Lojistik
            </div>
            <div 
              className="link-text small text-muted"
              style={{
                opacity: isExpanded ? 1 : 0, 
                transition: 'opacity 0.2s ease'
              }}
            >
              Türkiye'nin güvenilir lojistik ağı
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
