
import { useState } from "react";
import "./App.css";

const shop = {
  name: "आपले सरकार सेवा केंद्र",
  business: "गुरुकृपा मल्टीसर्व्हिसेस",
  address: "पिंपरी",
  mobile: " 8830423938 ",
  upiId: "9403697769-1@okbizaxis",
};

const schemes = [
  {
    name: "कृषी यांत्रिकीकरण योजना",
    description: "शेतीच्या यंत्रसामग्रीसाठी योजनेची माहिती.",
    documents: ["ओळखपत्र", "शेतीचा पुरावा", "योजनेनुसार इतर कागदपत्रे"],
  },
  {
    name: "ठिबक सिंचन योजना",
    description: "ठिबक सिंचन योजनेची माहिती.",
    documents: ["ओळखपत्र", "शेतीचा पुरावा", "लागू योजनेची कागदपत्रे"],
  },
  {
    name: "पीक विमा योजना",
    description: "पीक विमा योजनेची माहिती व मार्गदर्शन.",
    documents: ["ओळखपत्र", "शेतीचा तपशील", "योजनेनुसार आवश्यक कागदपत्रे"],
  },
];

const certificates = [
  {
    name: "जात प्रमाणपत्र",
    documents: ["ओळखपत्र", "पत्त्याचा पुरावा", "जात सिद्ध करणारे संबंधित पुरावे"],
  },
  {
    name: "उत्पन्न प्रमाणपत्र",
    documents: ["ओळखपत्र", "पत्त्याचा पुरावा", "उत्पन्नासंबंधी पुरावे"],
  },
  {
    name: "रहिवासी प्रमाणपत्र",
    documents: ["ओळखपत्र", "रहिवासाचा पुरावा", "लागू नियमांनुसार इतर कागदपत्रे"],
  },
  {
    name: "नॉन-क्रीमी लेयर प्रमाणपत्र",
    documents: ["जात प्रमाणपत्रासंबंधी पुरावे", "उत्पन्नाचे पुरावे", "लागू नियमांनुसार इतर कागदपत्रे"],
  },
];

const animalFeeds = [
  {
    name: "गाईचे पशुखाद्य",
    type: "गाईंसाठी",
    size: "गोणीचे वजन: दुकानात तपासा",
    price: "किंमत: दुकानात तपासा",
    emoji: "🐄",
    description: "गाईंसाठी उपलब्ध पशुखाद्याची माहिती.",
  },
];

function App() {
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState(null);

  const filteredSchemes = schemes.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  const filteredCertificates = certificates.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  const filteredFeeds = animalFeeds.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="app">
      <header className="navbar">
        <a className="brand" href="#home">
          <span className="brand-icon">🏛️</span>
          <span>
            <strong>{shop.name}</strong>
            <small>{shop.business}</small>
          </span>
        </a>

        <nav>
          <a href="#home">मुख्यपृष्ठ</a>
          <a href="#schemes">सरकारी योजना</a>
          <a href="#certificates">प्रमाणपत्रे</a>
          <a href="#feed">गाईचे पशुखाद्य</a>
          <a href="#payment">UPI पेमेंट</a>
        </nav>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-content">
            <span className="eyebrow">आपली सेवा, आपल्या गावात</span>
            <h1>
              {shop.name}
              <br />
              <span>{shop.business}</span>
            </h1>
            <p>
              सरकारी योजनांची माहिती, प्रमाणपत्रांसाठी
              कागदपत्रांचे मार्गदर्शन आणि गाईच्या पशुखाद्याची
              माहिती एकाच ठिकाणी.
            </p>

            <div className="hero-actions">
              <a className="primary-btn" href="#schemes">
                सरकारी सेवा पहा
              </a>
              <a className="secondary-btn" href="#feed">
                गाईचे पशुखाद्य पहा
              </a>
            </div>

            <p className="address">📍 {shop.address}</p>
          </div>

          <div className="hero-illustration">
            <span>🏛️</span>
            <span>🌾</span>
            <span>🐄</span>
            <p>सरकारी सेवा • गाईचे पशुखाद्य • UPI</p>
          </div>
        </section>

        <section className="quick-services">
          <a href="#schemes" className="quick-card">
            <span>🌱</span>
            <strong>सरकारी योजना</strong>
            <small>योजनांची माहिती</small>
          </a>

          <a href="#certificates" className="quick-card">
            <span>📄</span>
            <strong>प्रमाणपत्रे</strong>
            <small>कागदपत्रांची यादी</small>
          </a>

          <a href="#feed" className="quick-card">
            <span>🐄</span>
            <strong>गाईचे पशुखाद्य</strong>
            <small>माहिती आणि किंमत</small>
          </a>

          <a href="#payment" className="quick-card">
            <span>📱</span>
            <strong>UPI पेमेंट</strong>
            <small>QR कोड</small>
          </a>
        </section>

        <section className="content-section" id="schemes">
          <div className="section-heading">
            <span className="eyebrow">शेतकऱ्यांसाठी</span>
            <h2>सरकारी योजना</h2>
            <p>योजना निवडून प्राथमिक माहिती आणि कागदपत्रे पहा.</p>
          </div>

          <SearchBox search={search} setSearch={setSearch} />

          <div className="card-grid">
            {filteredSchemes.map((item) => (
              <article className="info-card" key={item.name}>
                <span className="card-icon">🌱</span>
                <h3>{item.name}</h3>
                <p>{item.description}</p>
                <button
                  className="text-btn"
                  onClick={() => setSelected(item)}
                >
                  कागदपत्रे पहा →
                </button>
              </article>
            ))}
            {filteredSchemes.length === 0 && (
              <p>योजना सापडली नाही.</p>
            )}
          </div>
        </section>

        <section className="content-section alternate" id="certificates">
          <div className="section-heading">
            <span className="eyebrow">नागरिकांसाठी</span>
            <h2>प्रमाणपत्र सेवा</h2>
            <p>प्रमाणपत्रांसाठी आवश्यक कागदपत्रांची प्राथमिक माहिती.</p>
          </div>

          <div className="card-grid">
            {filteredCertificates.map((item) => (
              <article className="info-card" key={item.name}>
                <span className="card-icon">📄</span>
                <h3>{item.name}</h3>
                <p>कागदपत्रांची यादी पाहण्यासाठी खाली क्लिक करा.</p>
                <button
                  className="text-btn"
                  onClick={() => setSelected(item)}
                >
                  कागदपत्रे पहा →
                </button>
              </article>
            ))}
            {filteredCertificates.length === 0 && (
              <p>प्रमाणपत्र सापडले नाही.</p>
            )}
          </div>

          <p className="notice">
            ही प्राथमिक माहिती आहे. अंतिम कागदपत्रांची यादी
            अधिकृत पोर्टलवर तपासावी.
          </p>
        </section>

        <section className="content-section" id="feed">
          <div className="section-heading">
            <span className="eyebrow">{shop.business}</span>
            <h2>गाईचे पशुखाद्य</h2>
            <p>
              आपल्या दुकानात उपलब्ध गाईच्या पशुखाद्याची माहिती
              आणि किंमत येथे पाहा.
            </p>
          </div>

          <div className="feed-grid">
            {filteredFeeds.map((item) => (
              <article className="feed-card" key={item.name}>
                <div className="feed-image">{item.emoji}</div>
                <div className="feed-details">
                  <span className="feed-type">{item.type}</span>
                  <h3>{item.name}</h3>
                  <p>{item.description}</p>
                  <p>{item.size}</p>
                  <strong className="feed-price">{item.price}</strong>
                </div>
              </article>
            ))}
            {filteredFeeds.length === 0 && (
              <p>पशुखाद्य सापडले नाही.</p>
            )}
          </div>

          <p className="notice">
            प्रत्यक्ष किंमत, ब्रँड आणि गोणीचे वजन मिळाल्यावर
            या विभागात अपडेट करा. हा विभाग फक्त माहितीसाठी आहे.
          </p>
        </section>

        <section className="payment-section" id="payment">
          <div className="payment-copy">
            <span className="eyebrow">डिजिटल पेमेंट</span>
            <h2>UPI / QR Code Payment</h2>
            <p>
              दुकानाचा अधिकृत QR कोड स्कॅन करून UPI ॲपमधून
              पेमेंट करता येईल.
            </p>

            <div className="upi-details">
              <span>दुकानाचे नाव</span>
              <strong>{shop.business}</strong>
              <span>UPI ID</span>
              <strong>{shop.upiId}</strong>
            </div>

            <p className="notice">
              पेमेंट करण्यापूर्वी प्राप्तकर्त्याचे नाव व रक्कम तपासा.
              व्यवहार यशस्वी झाल्याची खात्री UPI ॲपमध्ये करा.
            </p>
          </div>

          <div className="qr-card">
            <img
              src="/upi-qr.png"
              alt="दुकानाचा UPI QR कोड"
              onError={(event) => {
                event.currentTarget.style.display = "none";
              }}
            />
            <div className="qr-placeholder">
          
            </div>
            <p>UPI ॲप उघडा आणि QR कोड स्कॅन करा.</p>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <span className="eyebrow">आमच्याशी संपर्क साधा</span>
          <h2>{shop.business}</h2>
          <p>🏛️ {shop.name}</p>
          <p>📍 {shop.address}</p>
          <p>📞 {shop.mobile}</p>
        </section>
      </main>

      <footer className="footer">
        <strong>{shop.name} – {shop.business}</strong>
        <p>{shop.address}</p>
        <small>
          ही वेबसाइट माहिती व मार्गदर्शनासाठी आहे.
          प्रमाणपत्र जारी करण्याचा अधिकार संबंधित शासकीय विभागाचा आहे.
        </small>
      </footer>

      {selected && (
        <div
          className="modal-backdrop"
          onClick={() => setSelected(null)}
        >
          <div
            className="modal"
            role="dialog"
            aria-modal="true"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="modal-close"
              onClick={() => setSelected(null)}
              aria-label="बंद करा"
            >
              ×
            </button>

            <span className="eyebrow">आवश्यक कागदपत्रे</span>
            <h2>{selected.name}</h2>
            <ul>
              {selected.documents.map((document) => (
                <li key={document}>{document}</li>
              ))}
            </ul>

            <p className="notice">
              अर्ज करण्यापूर्वी अधिकृत पोर्टलवर अंतिम यादी तपासा.
            </p>

            <button
              className="primary-btn"
              onClick={() => setSelected(null)}
            >
              ठीक आहे
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function SearchBox({ search, setSearch }) {
  return (
    <div className="search-box">
      <span>🔍</span>
      <input
        type="search"
        value={search}
        onChange={(event) => setSearch(event.target.value)}
        placeholder="योजना किंवा प्रमाणपत्र शोधा..."
        aria-label="योजना किंवा प्रमाणपत्र शोधा"
      />
      {search && (
        <button onClick={() => setSearch("")}>पुसून टाका</button>
      )}
    </div>
  );
}

export default App;



