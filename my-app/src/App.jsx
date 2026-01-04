import  React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';

const customStyles = `
  body, html {
    margin: 0 !important;
    padding: 0 !important;
    width: 100% !important;
    overflow-x: hidden;
    background-color: #f8f9fa;
  }

  .navbar {
    background: linear-gradient(90deg, #0f2027, #203a43, #2c5364) !important;
    padding: 1rem 0;
    border-bottom: 3px solid #ffc107;
  }

  .navbar-brand {
    letter-spacing: 2px;
    text-shadow: 2px 2px 4px rgba(0,0,0,0.5);
  }

  .full-img-header {
    width: 100vw;
    height: 70vh;
    object-fit: cover;
    display: block;
  }

  .category-title {
    color: #2c5364;
    font-weight: 800;
    position: relative;
    display: inline-block;
    padding-bottom: 10px;
  }

  .title-line {
    width: 80px;
    height: 4px;
    background: #ffc107;
    margin: 0 auto;
    border-radius: 10px;
  }

  .card {
    border: none !important;
    border-radius: 15px;
    overflow: hidden;
    background: #ffffff;
    transition: all 0.3s ease;
  }

  .card-hover:hover {
  transform: translateY(-12px);
  box-shadow: 0 20px 40px rgba(0,0,0,0.15) !important;
  }

.badge-custom {
  background-color: #ffc107;
  color: #000;
  font-weight: bold;
  padding: 8px 15px;
}

.btn-read-more {
  background-color: #2c5364;
  color: white;
  border-radius: 50px;
  font-weight: bold;
  border: none;
  transition: 0.3s;
}

.btn-read-more:hover {
  background-color: #ffc107;
  color: #000;
}
`;

const Navbar = ({ gantiKategori }) => (
  <nav className="navbar navbar-expand-lg navbar-dark sticky-top shadow">
    <div className="container-fluid px-md-5">
      <a className="navbar-brand fw-bold fs-3" href="#" onClick={(e) => { e.preventDefault(); gantiKategori('Semua'); }}>LATEST NEWS!</a>
      <div className="collapse navbar-collapse d-flex justify-content-end" id="navbarNav">
        <ul className="navbar-nav text-center">
          {['Home', 'Terpopuler', 'Teknologi', 'Olahraga', 'Gaya Hidup'].map((cat) => (
            <li className="nav-item" key={cat}>
              <a className="nav-link px-3 fw-bold text-uppercase small" href="#" onClick={(e) => { e.preventDefault(); gantiKategori(cat === 'Home' ? 'Semua' : cat); }}>{cat}</a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  </nav>
);

const dummyBerita = [
  {
    id: 1,
    judul: "Dominasi Kecerdasan Buatan (AI) Semakin Menguat",
    kategori: "Teknologi",
    isi: "Memasuki penghujung tahun 2025, dominasi Kecerdasan Buatan (AI) dilaporkan semakin menguat dan menjadi tulang punggung ekonomi global. Transformasi ini terlihat nyata pada sektor manufaktur dan pendidikan di seluruh dunia. Perusahaan teknologi global terus berlomba menghadirkan AI dengan kemampuan yang semakin canggih. Google merilis model terbarunya, Gemini 3, yang mendapat sorotan luas berkat kemampuan multimodalnya. Model ini tidak hanya mampu memahami teks, tetapi juga menganalisis gambar serta data kompleks dengan presisi dan kecepatan yang lebih tinggi. Inovasi ini menandai arah baru pengembangan AI yang semakin adaptif dan kontekstual.",
    gambar: "https://imgsrv2.voi.id/itTVFLlV_R9-kKTI0opBg_Pc5KWmWYR62DxG9a9OWH4/auto/1200/675/sm/1/bG9jYWw6Ly8vcHVibGlzaGVycy8zNjcwNzYvMjAyNDAzMjEwMDA4LW1haW4uY3JvcHBlZF8xNzEwOTU0NTAwLmpwZWc.jpg",
    tanggal: "12 Desember 2025",
    isTerpopuler: true
  },
  {
    id: 2,
    judul: "Tim Judo Indonesia bawa pulang 4 emas",
    kategori: "Olahraga",
    isi: "Kontingen Judo Indonesia menampilkan performa gemilang di SEA Games Thailand 2025 usai meraih total 7 medali. Tim berhasil melampui target yang ditetapkan oleh federasi Judo Indonesia. Capaian ini menempatkan tim judo Indonesia di peringkat kedua perolehan medali cabang judo, melebihi ekspektasi Kemenpora dan PB PJSI sendiri. Keberhasilan ini adalah hasil kerja sama dari semua pihak, khususnya para atlet yang telah mengerahkan seluruh kemampuan dan dedikasi mereka. Puji syukur Tim Judo Indonesia telah menyelesaikan tugas yang diamanahkan dengan perolehan medali melampaui target yang diberikan oleh Kemenpora, yakni empat emas, dua perak, dan satu perunggu. Capaian ini juga tidak terlepas dari kepemimpinan Ketua Umum PB PJSI, Bapak Jenderal TNI Maruli Simanjuntak, yang di bawah kepemimpinannya PB PJSI terus giat melakukan pembinaan atlet dengan arah yang lebih terstruktur untuk menghadapi event-event internasional. ",
    gambar: "https://asset.kompas.com/crops/7SfmctZxV77ypcGf9qQ1KiHawMQ=/0x0:5000x3333/1200x800/data/photo/2025/12/16/69412db3eb02b.jpg",
    tanggal: "16 Desember 2025",
    isTerpopuler: true
  },
  {
    id: 3,
    judul: "Resep Kuliner Nusantara yang Mendunia",
    kategori: "Gaya Hidup",
    isi: "Masakan Khas Indonesia seperti Rendang dan Sate kini mulai mendominasi restoran mewah di Eropa dan Amerika Serikat. Dalam era globalisasi, kuliner tidak hanya menjadi kebutuhan sehari-hari, tetapi juga alat diplomasi budaya yang efektif untuk mengenalkan Indonesia ke dunia internasional. Justus Group, melalui Tempayan Indonesian Bistro, mengambil peran strategis dalam mengangkat cita rasa Nusantara dan menjadikannya jembatan budaya yang menyatukan berbagai bangsa. Diplomasi kuliner terbukti ampuh memperkenalkan kekayaan budaya nusantara. Secara keseluruhan, rendang, sate, dan hidangan lain berfungsi sebagai paspor rasa yang kuat, membawa kehangatan dan keragaman Indonesia langsung ke meja makan dunia, menjadikannya aset strategis bangsa. ",
    gambar: "https://assets.unileversolutions.com/recipes-v3/252570-default.png?im=AspectCrop=(1280,532);Resize=(1280,532)",
    tanggal: "21 Desember 2025",
    isTerpopuler:false
  }
];

function App() {
  const [selectedBerita, setSelectedBerita] = useState(null); 
  const [kategoriAktif, setKategoriAktif] = useState('Semua');

  const beritaTampil = dummyBerita.filter((item) => {
    if (kategoriAktif === 'Semua') return true;
    if (kategoriAktif === 'Terpopuler') return item.isTerpopuler === true;
    return item.kategori === kategoriAktif;
  });

  return (
    <div className="min-vh-100">
      <style>{customStyles}</style>
      <Navbar gantiKategori={(kat) => { setKategoriAktif(kat); setSelectedBerita(null); window.scrollTo(0,0); }} />
       
       {selectedBerita ? (
        <div className="container-fluid p-0">
         <img src={selectedBerita.gambar} className="full-img-header" alt="..." />
         <div className="container mt-n5 position-relative" style={{ zIndex: 5 }}>
         <div className="card shadow-lg border-0 p-4 p-md-5">
          <span className="badge badge-custom w-auto d-inline-block mb-3">{selectedBerita.kategori}</span>
          <h1 className="fw-bold display-4 mb-3">{selectedBerita.judul}</h1>
          <p className="text-muted border-bottom pb-3">{selectedBerita.tanggal} | Liputan Khusus @Nalacantikk</p>
          <p className="lead mt-4" style={{ lineHeight: '2' }}>{selectedBerita.isi}</p>
          <button className="btn btn-dark btn-lg rounded-pill mt-4 px-5" onClick={() => setSelectedBerita(null)}>
            Kembali ke Daftar
           </button>
           </div>
          </div>
          </div>
     ) : (

   <div className="container py-5">
     <div className="text-center mb-5">
      <h2 className="category-title display-5 text-uppercase">{kategoriAktif}</h2>
        <div className="title-line"></div>
          </div>

    <div className="row g-4">{beritaTampil.map((item) => (
          <div className="col-lg-4 col-md-6" key={item.id}>
             <div className="card h-100 shadow-sm card-hover">
                <div className="position-relative">
                   <img src={item.gambar} className="card-img-top" style={{ height: '280px', objectFit: 'cover' }} alt={item.judul} />
                    <span className="position-absolute top-0 end-0 m-3 badge badge-custom">{item.kategori}</span>
                    </div>
                    <div className="card-body p-4 d-flex flex-column">
                      <h4 className="fw-bold mb-3" style={{ color: '#0546fa' }}>{item.judul}</h4>
                      <p className="text-secondary flex-grow-1">{item.isi.substring(0, 110)}...</p>
                      <button className="btn btn-read-more w-100 py-2 mt-3" onClick={() => setSelectedBerita(item)}>
                      READ MORE
                      </button>
                    </div>
                  </div>
               </div>
            ))}
          </div>
        </div>
       )}

      <footer className="bg-dark text-white py-4 text-center mt-5">
        <p className="mb-0 fw-bold">UAS Pemograman Web - 2025 @Nalacantikk</p>
       </footer>
      </div>
  );
}

  export default App;