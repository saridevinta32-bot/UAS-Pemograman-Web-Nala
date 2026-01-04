import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';

// Komponen Navbar
const Navbar = () => (
  <nav className="navbar navbar-expand-lg navbar-dark bg-dark sticky-top shadow">
    <div className="container">
      <a className="navbar-brand fw-bold" href="#">PORTAL BERITA</a>
      <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
        <span className="navbar-toggler-icon"></span>
      </button>
      <div className="collapse navbar-collapse" id="navbarNav">
        <ul className="navbar-nav ms-auto">
          <li className="nav-item"><a className="nav-link active" href="#">Home</a></li>
          <li className="nav-item"><a className="nav-link" href="#">Nasional</a></li>
          <li className="nav-item"><a className="nav-link" href="#">Teknologi</a></li>
          <li className="nav-item"><a className="nav-link" href="#">Olahraga</a></li>
        </ul>
      </div>
    </div>
  </nav>
);

// Komponen Footer
const Footer = () => (
  <footer className="bg-dark text-white pt-4 pb-2 mt-5">
    <div className="container text-center">
      <p className="mb-1 fw-bold">UAS Pemrograman Web - Layanan Berita Online</p>
      <p className="small text-secondary">© 2025 All Rights Reserved. Created with ReactJS & Bootstrap.</p>
    </div>
  </footer>
);

// Data Berita (Dummy Data)
const dummyBerita = [
  {
    id: 1,
    judul: "Inovasi Teknologi AI di Tahun 2025",
    kategori: "Teknologi",
    isi: "Kecerdasan buatan kini semakin merambah ke berbagai sektor kehidupan, mulai dari kesehatan hingga pendidikan transportasi yang lebih cerdas.",
    gambar: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=500&q=80",
    tanggal: "30 Des 2025"
  },
  {
    id: 2,
    judul: "Timnas Indonesia Melaju ke Final",
    kategori: "Olahraga",
    isi: "Kemenangan dramatis semalam membawa tim nasional selangkah lebih dekat dengan trofi juara yang sudah lama dinantikan seluruh rakyat.",
    gambar: "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=500&q=80",
    tanggal: "29 Des 2025"
  },
  {
    id: 3,
    judul: "Resep Kuliner Nusantara yang Mendunia",
    kategori: "Gaya Hidup",
    isi: "Beberapa masakan khas Indonesia kini mulai banyak ditemui di restoran-restoran mewah di Eropa dan Amerika Serikat.",
    gambar: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=500&q=80",
    tanggal: "28 Des 2025"
  }
];

function App() {
  const [selectedBerita, setSelectedBerita] = useState(null);

  return (
    <div className="bg-light min-vh-100">
      <Navbar />

      <div className="container my-5">
        {selectedBerita ? (
          /* Tampilan Detail Berita */
          <div className="row justify-content-center">
            <div className="col-md-8">
              <button className="btn btn-outline-primary mb-3" onClick={() => setSelectedBerita(null)}>
                ← Kembali ke Daftar
              </button>
              <div className="card border-0 shadow-sm overflow-hidden">
                <img src={selectedBerita.gambar} className="img-fluid" alt="..." />
                <div className="card-body p-4">
                  <span className="badge bg-primary mb-2">{selectedBerita.kategori}</span>
                  <h1 className="fw-bold h2 mb-3">{selectedBerita.judul}</h1>
                  <p className="text-muted small mb-4">{selectedBerita.tanggal} | Oleh Redaksi</p>
                  <p className="lead">{selectedBerita.isi}</p>
                  <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* Tampilan Daftar Berita */
          <>
            <div className="text-center mb-5">
              <h2 className="fw-bold">Berita Terpopuler</h2>
              <div className="bg-primary mx-auto" style={{ width: '60px', height: '4px' }}></div>
            </div>
            <div className="row g-4">
              {dummyBerita.map((item) => (
                <div className="col-md-4" key={item.id}>
                  <div className="card h-100 border-0 shadow-sm hover-shadow" style={{ transition: '0.3s' }}>
                    <img src={item.gambar} className="card-img-top" alt="..." style={{ height: '200px', objectFit: 'cover' }} />
                    <div className="card-body">
                      <span className="badge bg-info text-dark mb-2">{item.kategori}</span>
                      <h5 className="card-title fw-bold">{item.judul}</h5>
                      <p className="card-text text-secondary">{item.isi.substring(0, 100)}...</p>
                    </div>
                    <div className="card-footer bg-white border-0 pb-3">
                      <button 
                        className="btn btn-primary w-100" 
                        onClick={() => setSelectedBerita(item)}
                      >
                        Baca Selengkapnya
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>

      <Footer />
    </div>
  );
}

export default App;