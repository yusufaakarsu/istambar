'use client';

export default function TopContactBar() {
  return (
    <div 
      className="position-fixed d-flex align-items-center justify-content-center text-white px-3"
      style={{
        top: 0,
        left: '50px',
        right: 0,
        height: '70px',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        zIndex: 1100,
        boxShadow: '0 4px 12px rgba(0,0,0,0.15)'
      }}
    >
      <div className="d-flex align-items-center gap-4">
        {/* Truck Icon */}
        <div 
          className="d-flex align-items-center justify-content-center"
          style={{
            width: '50px',
            height: '50px',
            backgroundColor: 'rgba(255, 255, 255, 0.2)',
            borderRadius: '12px',
            backdropFilter: 'blur(10px)'
          }}
        >
          <i className="bi bi-truck text-white" style={{ fontSize: '24px' }}></i>
        </div>

        {/* WhatsApp Icon */}
        <a 
          href="https://wa.me/905421364949?text=Merhaba, İstambar Lojistik hakkında bilgi almak istiyorum."
          target="_blank"
          rel="noopener noreferrer"
          className="d-flex align-items-center justify-content-center text-decoration-none"
          style={{
            width: '45px',
            height: '45px',
            backgroundColor: '#25d366',
            borderRadius: '12px',
            transition: 'all 0.3s ease',
            boxShadow: '0 4px 8px rgba(37, 211, 102, 0.3)'
          }}
          onMouseOver={(e) => {
            e.currentTarget.style.transform = 'scale(1.1) translateY(-2px)';
            e.currentTarget.style.boxShadow = '0 6px 16px rgba(37, 211, 102, 0.4)';
          }}
          onMouseOut={(e) => {
            e.currentTarget.style.transform = 'scale(1) translateY(0)';
            e.currentTarget.style.boxShadow = '0 4px 8px rgba(37, 211, 102, 0.3)';
          }}
        >
          <i className="bi bi-whatsapp text-white" style={{ fontSize: '20px' }}></i>
        </a>

        {/* Phone Number */}
        <a 
          href="tel:+905421364949"
          className="text-decoration-none text-white d-flex align-items-center gap-2"
          style={{
            fontSize: '16px',
            fontWeight: 'bold',
            transition: 'all 0.3s ease',
            padding: '8px 12px',
            backgroundColor: 'rgba(255, 255, 255, 0.1)',
            borderRadius: '12px',
            backdropFilter: 'blur(10px)',
            whiteSpace: 'nowrap'
          }}
          onMouseOver={(e) => {
            e.currentTarget.style.backgroundColor = 'rgba(255, 193, 7, 0.2)';
            e.currentTarget.style.transform = 'translateY(-2px)';
          }}
          onMouseOut={(e) => {
            e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.1)';
            e.currentTarget.style.transform = 'translateY(0)';
          }}
        >
          <i className="bi bi-telephone-fill" style={{ fontSize: '14px' }}></i>
          (0542) 136 49 49
        </a>
      </div>
    </div>
  );
}
