'use client';

export default function Header() {
  return (
    <nav className="position-fixed w-100 d-flex justify-content-center" style={{ top: '20px', zIndex: 1050 }}>
      <div 
        className="d-flex align-items-center gap-4 px-4 py-3"
        style={{
          backgroundColor: 'rgba(255, 255, 255, 0.95)',
          borderRadius: '50px',
          boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
          backdropFilter: 'blur(10px)',
          border: '1px solid rgba(255, 255, 255, 0.2)'
        }}
      >
        {/* Logo */}
        <a href="#home" className="text-decoration-none d-flex align-items-center me-3">
          <span className="fw-bold fs-5">
            <span className="text-primary">İstambar</span>
          </span>
        </a>

        {/* Navigation Icons */}
        <div className="d-flex gap-3">
          {/* Home Icon */}
          <a 
            href="#home" 
            className="d-flex align-items-center justify-content-center text-decoration-none"
            style={{
              width: '45px',
              height: '45px',
              borderRadius: '50%',
              backgroundColor: 'transparent',
              transition: 'all 0.3s ease'
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.backgroundColor = 'rgba(0, 123, 255, 0.1)';
              e.currentTarget.style.transform = 'translateY(-2px)';
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.backgroundColor = 'transparent';
              e.currentTarget.style.transform = 'translateY(0)';
            }}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="#333">
              <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/>
            </svg>
          </a>

          {/* Transfer/Routes Icon */}
          <a 
            href="#routes" 
            className="d-flex align-items-center justify-content-center text-decoration-none"
            style={{
              width: '45px',
              height: '45px',
              borderRadius: '50%',
              backgroundColor: 'transparent',
              transition: 'all 0.3s ease'
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.backgroundColor = 'rgba(0, 123, 255, 0.1)';
              e.currentTarget.style.transform = 'translateY(-2px)';
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.backgroundColor = 'transparent';
              e.currentTarget.style.transform = 'translateY(0)';
            }}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="#333">
              <path d="M20,8h-3V4H3C1.89,4 1,4.89 1,6v6h2c0,1.66 1.34,3 3,3s3-1.34 3-3h4c0,1.66 1.34,3 3,3s3-1.34 3-3h2v-5C21,6.89 20.11,6 20,8z M6,13.5c-0.83,0 -1.5,-0.67 -1.5,-1.5s0.67,-1.5 1.5,-1.5s1.5,0.67 1.5,1.5S6.83,13.5 6,13.5z M16,13.5c-0.83,0 -1.5,-0.67 -1.5,-1.5s0.67,-1.5 1.5,-1.5s1.5,0.67 1.5,1.5S16.83,13.5 16,13.5z"/>
            </svg>
          </a>

          {/* Phone Icon */}
          <a 
            href="tel:+905421364949" 
            className="d-flex align-items-center justify-content-center text-decoration-none"
            style={{
              width: '45px',
              height: '45px',
              borderRadius: '50%',
              backgroundColor: 'transparent',
              transition: 'all 0.3s ease'
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.backgroundColor = 'rgba(0, 123, 255, 0.1)';
              e.currentTarget.style.transform = 'translateY(-2px)';
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.backgroundColor = 'transparent';
              e.currentTarget.style.transform = 'translateY(0)';
            }}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="#333">
              <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
            </svg>
          </a>

          {/* Address/Contact Icon */}
          <a 
            href="#contact" 
            className="d-flex align-items-center justify-content-center text-decoration-none"
            style={{
              width: '45px',
              height: '45px',
              borderRadius: '50%',
              backgroundColor: 'transparent',
              transition: 'all 0.3s ease'
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.backgroundColor = 'rgba(0, 123, 255, 0.1)';
              e.currentTarget.style.transform = 'translateY(-2px)';
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.backgroundColor = 'transparent';
              e.currentTarget.style.transform = 'translateY(0)';
            }}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="#333">
              <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
            </svg>
          </a>
        </div>
      </div>
    </nav>
  );
}
