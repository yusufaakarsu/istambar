import Sidebar from '@/components/Sidebar';
import TopContactBar from '@/components/TopContactBar';

export default function Home() {
  const routes = [
    // İstanbul'dan Gidiş Güzergahları
    
    // Marmara Bölgesi
    { city: "Bursa", districts: "Osmangazi, Nilüfer, Yıldırım", distance: "155 km", time: "2-3 saat", direction: "İstanbul ➜ Bursa" },
    { city: "Balıkesir", districts: "Karesi, Altıeylül", distance: "180 km", time: "2-3 saat", direction: "İstanbul ➜ Balıkesir" },
    { city: "Tekirdağ", districts: "Süleymanpaşa", distance: "140 km", time: "2 saat", direction: "İstanbul ➜ Tekirdağ" },
    { city: "Çanakkale", districts: "Merkez, Biga", distance: "340 km", time: "4-5 saat", direction: "İstanbul ➜ Çanakkale" },
    
    // Trakya
    { city: "Edirne", districts: "Merkez, İpsala, Keşan", distance: "235 km", time: "3-4 saat", direction: "İstanbul ➜ Edirne" },
    { city: "Kırklareli", districts: "Merkez, Lüleburgaz", distance: "180 km", time: "2-3 saat", direction: "İstanbul ➜ Kırklareli" },
    
    // İç Anadolu
    { city: "Ankara", districts: "Çankaya, Keçiören, Yenimahalle", distance: "450 km", time: "5-6 saat", direction: "İstanbul ➜ Ankara" },
    { city: "Eskişehir", districts: "Odunpazarı, Tepebaşı", distance: "230 km", time: "3-4 saat", direction: "İstanbul ➜ Eskişehir" },
    { city: "Konya", districts: "Selçuklu, Meram, Karatay", distance: "635 km", time: "7-8 saat", direction: "İstanbul ➜ Konya" },
    
    // Ege Bölgesi
    { city: "İzmir", districts: "Bornova, Karşıyaka, Konak, Buca", distance: "565 km", time: "6-8 saat", direction: "İstanbul ➜ İzmir" },
    { city: "Manisa", districts: "Yunusemre, Şehzadeler", distance: "520 km", time: "6-7 saat", direction: "İstanbul ➜ Manisa" },
    { city: "Aydın", districts: "Efeler, Nazilli, Kuşadası", distance: "650 km", time: "7-8 saat", direction: "İstanbul ➜ Aydın" },
    { city: "Muğla", districts: "Mentese, Bodrum, Marmaris", distance: "720 km", time: "8-9 saat", direction: "İstanbul ➜ Muğla" },
    { city: "Bodrum", districts: "Merkez", distance: "735 km", time: "8-10 saat", direction: "İstanbul ➜ Bodrum" },
    { city: "Fethiye", districts: "Merkez", distance: "795 km", time: "9-11 saat", direction: "İstanbul ➜ Fethiye" },
    
    // Akdeniz Bölgesi
    { city: "Antalya", districts: "Muratpaşa, Kepez, Konyaaltı, Aksu", distance: "720 km", time: "8-9 saat", direction: "İstanbul ➜ Antalya" },
    { city: "Mersin", districts: "Yenişehir, Mezitli, Toroslar", distance: "920 km", time: "10-11 saat", direction: "İstanbul ➜ Mersin" },
    { city: "Adana", districts: "Seyhan, Yüreğir, Çukurova", distance: "950 km", time: "10-12 saat", direction: "İstanbul ➜ Adana" },

    // İstanbul'a Dönüş Güzergahları
    
    // Marmara Bölgesi
    { city: "Bursa", districts: "Osmangazi, Nilüfer, Yıldırım", distance: "155 km", time: "2-3 saat", direction: "Bursa ➜ İstanbul" },
    { city: "Balıkesir", districts: "Karesi, Altıeylül", distance: "180 km", time: "2-3 saat", direction: "Balıkesir ➜ İstanbul" },
    { city: "Tekirdağ", districts: "Süleymanpaşa", distance: "140 km", time: "2 saat", direction: "Tekirdağ ➜ İstanbul" },
    { city: "Çanakkale", districts: "Merkez, Biga", distance: "340 km", time: "4-5 saat", direction: "Çanakkale ➜ İstanbul" },
    
    // Trakya
    { city: "Edirne", districts: "Merkez, İpsala, Keşan", distance: "235 km", time: "3-4 saat", direction: "Edirne ➜ İstanbul" },
    { city: "Kırklareli", districts: "Merkez, Lüleburgaz", distance: "180 km", time: "2-3 saat", direction: "Kırklareli ➜ İstanbul" },
    
    // İç Anadolu
    { city: "Ankara", districts: "Çankaya, Keçiören, Yenimahalle", distance: "450 km", time: "5-6 saat", direction: "Ankara ➜ İstanbul" },
    { city: "Eskişehir", districts: "Odunpazarı, Tepebaşı", distance: "230 km", time: "3-4 saat", direction: "Eskişehir ➜ İstanbul" },
    { city: "Konya", districts: "Selçuklu, Meram, Karatay", distance: "635 km", time: "7-8 saat", direction: "Konya ➜ İstanbul" },
    
    // Ege Bölgesi
    { city: "İzmir", districts: "Bornova, Karşıyaka, Konak, Buca", distance: "565 km", time: "6-8 saat", direction: "İzmir ➜ İstanbul" },
    { city: "Manisa", districts: "Yunusemre, Şehzadeler", distance: "520 km", time: "6-7 saat", direction: "Manisa ➜ İstanbul" },
    { city: "Aydın", districts: "Efeler, Nazilli, Kuşadası", distance: "650 km", time: "7-8 saat", direction: "Aydın ➜ İstanbul" },
    { city: "Muğla", districts: "Mentese, Bodrum, Marmaris", distance: "720 km", time: "8-9 saat", direction: "Muğla ➜ İstanbul" },
    { city: "Bodrum", districts: "Merkez", distance: "735 km", time: "8-10 saat", direction: "Bodrum ➜ İstanbul" },
    { city: "Fethiye", districts: "Merkez", distance: "795 km", time: "9-11 saat", direction: "Fethiye ➜ İstanbul" },
    
    // Akdeniz Bölgesi
    { city: "Antalya", districts: "Muratpaşa, Kepez, Konyaaltı, Aksu", distance: "720 km", time: "8-9 saat", direction: "Antalya ➜ İstanbul" },
    { city: "Mersin", districts: "Yenişehir, Mezitli, Toroslar", distance: "920 km", time: "10-11 saat", direction: "Mersin ➜ İstanbul" },
    { city: "Adana", districts: "Seyhan, Yüreğir, Çukurova", distance: "950 km", time: "10-12 saat", direction: "Adana ➜ İstanbul" }
  ];

  return (
    <>
      {/* Top Contact Bar */}
      <TopContactBar />
      
      {/* Sidebar Navigation */}
      <Sidebar />

      {/* Main Content */}
      <div style={{ marginLeft: '50px', marginTop: '70px' }}>
        {/* Hero Section */}
      <section 
        id="home" 
        className="d-flex align-items-center position-relative" 
        style={{
          height: '50vh',
          backgroundImage: 'url(/hero.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}
      >
        {/* Dark overlay for better text readability */}
        <div 
          className="position-absolute w-100 h-100" 
          style={{
            background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.8) 0%, rgba(118, 75, 162, 0.8) 100%)',
            top: 0,
            left: 0,
            zIndex: 1
          }}
        ></div>
        
        <div className="container position-relative" style={{ zIndex: 2 }}>
          <div className="row align-items-center">
            <div className="col-lg-8 mx-auto text-center">
              <h1 className="display-3 fw-bold text-white mb-4">
                <span className="text-warning">Parsiyel Taşımacılık</span>
              </h1>
              <p className="lead text-white mb-4 fs-5">
                Küçük yüklerinizi ekonomik fiyatlarla güvenle taşıyoruz. İstanbul merkezli parsiyel kargo hizmeti.
              </p>
              <div className="d-flex gap-3 justify-content-center flex-wrap">
                <button className="btn btn-warning btn-lg px-5 py-3 fw-bold">
                  🚛 Parsiyel Kargo Gönder
                </button>
                <button className="btn btn-outline-light btn-lg px-4 py-3">
                  📞 Fiyat Al
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-5 bg-white">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="display-4 fw-bold text-dark mb-3">Taşımacılık Hizmetlerimiz</h2>
            <p className="lead text-muted">Parsiyel ve komple araç ile tüm lojistik ihtiyaçlarınıza çözüm</p>
          </div>
          <div className="row g-4">
            <div className="col-lg-4">
              <div className="text-center p-4 h-100">
                <div className="bg-warning bg-opacity-20 rounded-circle d-inline-flex align-items-center justify-content-center mb-4" style={{width: '80px', height: '80px'}}>
                  <span className="fs-1">📦</span>
                </div>
                <h4 className="fw-bold mb-3 text-warning">Parsiyel Kargo</h4>
                <p className="text-muted">Küçük yüklerinizi ekonomik fiyatlarla gönderiyoruz. Diğer yüklerle birlikte taşıyarak maliyet avantajı sağlıyoruz.</p>
                <a href="https://wa.me/905421364949?text=Parsiyel yüküm var yardımcı olur musunuz" target="_blank" rel="noopener noreferrer" className="btn btn-outline-warning mt-3">Fiyat Al</a>
              </div>
            </div>
            <div className="col-lg-4">
              <div className="text-center p-4 h-100">
                <div className="bg-primary bg-opacity-20 rounded-circle d-inline-flex align-items-center justify-content-center mb-4" style={{width: '80px', height: '80px'}}>
                  <span className="fs-1">🚛</span>
                </div>
                <h4 className="fw-bold mb-3 text-primary">Komple Araç</h4>
                <p className="text-muted">Büyük yükleriniz için özel araç tahsisi. Tam kapasite kullanımı ile güvenli ve hızlı taşımacılık hizmeti.</p>
                <a href="https://wa.me/905421364949?text=Komple araç ihtiyacım var yardımcı olur musunuz" target="_blank" rel="noopener noreferrer" className="btn btn-outline-primary mt-3">Araç Talep Et</a>
              </div>
            </div>
            <div className="col-lg-4">
              <div className="text-center p-4 h-100">
                <div className="bg-success bg-opacity-20 rounded-circle d-inline-flex align-items-center justify-content-center mb-4" style={{width: '80px', height: '80px'}}>
                  <span className="fs-1">⚡</span>
                </div>
                <h4 className="fw-bold mb-3 text-success">Hızlı Teslimat</h4>
                <p className="text-muted">24-48 saat içinde teslim garantisi. İstanbul&apos;dan tüm Türkiye&apos;ye düzenli sefer programımız ile ekspres ulaşım.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Routes Section */}
      <section id="routes" className="py-5 bg-light">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="display-4 fw-bold text-dark mb-3">Parsiyel Kargo Ağımız</h2>
            <p className="lead text-muted">İstanbul merkezli Türkiye geneline düzenli parsiyel kargo hizmeti</p>
          </div>
          <div className="table-responsive">
            <table className="table table-hover">
              <thead className="table-warning">
                <tr>
                  <th scope="col" className="fw-bold">Şehir</th>
                  <th scope="col" className="fw-bold d-none d-md-table-cell">Merkez İlçeler</th>
                  <th scope="col" className="fw-bold">Mesafe</th>
                  <th scope="col" className="fw-bold">Süre</th>
                  <th scope="col" className="fw-bold text-center">Durum</th>
                </tr>
              </thead>
              <tbody>
                {routes.map((route, index) => (
                  <tr key={index} className="align-middle">
                    <td>
                      <div className="d-flex align-items-center">
                        <div className="bg-warning bg-opacity-20 rounded-circle d-inline-flex align-items-center justify-content-center me-2" 
                             style={{width: '30px', height: '30px'}}>
                          <span style={{fontSize: '12px'}}>📦</span>
                        </div>
                        <div>
                          <div className="fw-bold text-warning small">{route.direction}</div>
                          <div className="d-md-none">
                            <small className="text-muted">{route.districts}</small>
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="d-none d-md-table-cell">
                      <small className="text-muted">{route.districts}</small>
                    </td>
                    <td>
                      <span className="fw-semibold small">{route.distance}</span>
                    </td>
                    <td>
                      <span className="text-muted small">{route.time}</span>
                    </td>
                    <td className="text-center">
                      <span className="badge bg-success">✓</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* SEO Section */}
      <section id="contact" className="py-5 bg-light">
        <div className="container">
          <div className="row">
            <div className="col-lg-8 mx-auto">
              <div className="text-center mb-5">
                <h2 className="display-5 fw-bold text-dark mb-4">İstambar Lojistik</h2>
                <p className="lead text-muted mb-4">
                  İstanbul merkezli güvenilir taşımacılık firması olarak, parsiyel kargo ve komple araç hizmetleri sunuyoruz.
                </p>
              </div>
              
              <div className="row g-4">
                <div className="col-md-6">
                  <h4 className="fw-bold text-primary mb-3">Parsiyel Taşımacılık</h4>
                  <p className="text-muted">
                    Küçük ve orta boy yüklerinizi ekonomik fiyatlarla Türkiye&apos;nin her yerine güvenle ulaştırıyoruz. 
                    İstanbul&apos;dan başlayarak tüm illere düzenli sefer programımızla hızlı teslimat garantisi veriyoruz.
                  </p>
                </div>
                <div className="col-md-6">
                  <h4 className="fw-bold text-primary mb-3">Komple Araç Hizmeti</h4>
                  <p className="text-muted">
                    Büyük hacimli yükleriniz için özel araç tahsisi yapıyoruz. Tam kapasite kullanımı ile 
                    maliyetlerinizi optimize ederken, yükünüzün güvenliğini en üst seviyede tutuyoruz.
                  </p>
                </div>
                <div className="col-md-6">
                  <h4 className="fw-bold text-primary mb-3">Güvenilir Taşımacılık</h4>
                  <p className="text-muted">
                    Yılların deneyimi ile müşteri memnuniyetini ön planda tutarak, zamanında ve hasarsız 
                    teslimat konusunda %100 güvence veriyoruz.
                  </p>
                </div>
                <div className="col-md-6">
                  <h4 className="fw-bold text-primary mb-3">Kapsamlı Hizmet Ağı</h4>
                  <p className="text-muted">
                                               İstanbul merkezli olarak Bodrum, İzmir, Ankara, Bursa ve Türkiye&apos;nin tüm illerine
                           düzenli kargo hizmeti sağlıyoruz.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-dark text-light py-4 border-top border-secondary">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6">
              <p className="mb-0">&copy; 2024 İstambar Lojistik. Tüm hakları saklıdır.</p>
            </div>
            <div className="col-lg-6 text-lg-end">
                                     <span className="text-muted">Türkiye&apos;nin güvenilir lojistik ağı</span>
            </div>
          </div>
        </div>
      </footer>

    </div>
    </>
  );
}
