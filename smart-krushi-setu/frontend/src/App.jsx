
import { useState } from "react";
import Register from "./Register";
import Login from "./Login";
import "./App.css";

function App() {
  const [showRegister, setShowRegister] = useState(false);
const [showLogin, setShowLogin] = useState(false);
  const services = [
    {
      icon: "🌾",
      title: "सरकारी योजना",
      desc: "शेतकऱ्यांसाठी सरकारी योजनांची माहिती",
      link: "#schemes",
    },
    {
      icon: "📄",
      title: "प्रमाणपत्र सेवा",
      desc: "विविध प्रमाणपत्रांची माहिती व सेवा",
      link: "#certificates",
    },
    {
      icon: "🐄",
      title: "गाईचे पशुखाद्य",
      desc: "किंमत, उपलब्ध स्टॉक आणि बुकिंग",
      link: "#feed",
    },
    {
      icon: "🔥",
      title: "गॅस सेवा",
      desc: "गॅस बुकिंग आणि अधिकृत माहिती",
      link: "#gas",
    },
  ];

  // ग्राहक नोंदणी पेज
  if (showRegister) {
    return (
      <Register onBack={() => setShowRegister(false)} />
    );
  }
// Login Page
if (showLogin) {
  return (
    <Login
      onBack={() => setShowLogin(false)}
      onRegister={() => {
        setShowLogin(false);
        setShowRegister(true);
      }}
    />
  );
}
  return (
    <div className="website">

      {/* NAVBAR */}
      <header className="navbar">

        <div className="logo">
          🌱 स्मार्ट कृषी सेतू केंद्र
        </div>

        <nav>
          <a href="#home">मुख्यपृष्ठ</a>
          <a href="#schemes">योजना</a>
          <a href="#certificates">प्रमाणपत्रे</a>
          <a href="#feed">पशुखाद्य</a>
          <a href="#gas">गॅस सेवा</a>
          <a href="#contact">संपर्क</a>
        </nav>

        <select className="language-select" defaultValue="mr">
          <option value="mr">मराठी</option>
          <option value="hi">हिंदी</option>
          <option value="en">English</option>
        </select>

        <button onClick={() => setShowRegister(true)}>
          ग्राहक नोंदणी
        </button>

        <button
  className="login-btn"
  onClick={() => setShowLogin(true)}
>
  लॉगिन
</button>

      </header>

      {/* HOME */}
      <section className="hero" id="home">

        <div className="hero-content">

          <p className="welcome">🌱 आपले स्वागत आहे!</p>

          <h1>आपले सरकार सेवा केंद्र</h1>

          <h2>गुरुकृपा मल्टीसर्व्हिसेस</h2>

          <p className="location">📍 पिंपरी</p>

          <h3>शेतकऱ्यांचा डिजिटल साथीदार</h3>

          <p>
            सरकारी योजना, प्रमाणपत्रे, गॅस सेवा
            आणि शेतीविषयक सुविधा आता एकाच ठिकाणी.
          </p>

          <a href="#services" className="explore-btn">
            आमच्या सेवा पहा →
          </a>

        </div>

        <div className="hero-image">

          <img
            src="https://images.unsplash.com/photo-1499529112087-3cb3b73cec95?w=1200&auto=format&fit=crop"
            alt="हिरवीगार शेती आणि निसर्ग"
          />

          <div className="image-text">
            <h2>🌱 स्मार्ट कृषी सेतू केंद्र</h2>
            <p>शेतकरी, ग्राहक आणि डिजिटल सेवांचा सेतू</p>
          </div>

        </div>

      </section>

      {/* SERVICES */}
      <section className="services" id="services">

        <h2>🌱 आमच्या सेवा 🌱</h2>

        <div className="service-container">

          {services.map((service, index) => (
            <a
              href={service.link}
              className="service-card"
              key={index}
            >
              <span>{service.icon}</span>
              <h3>{service.title}</h3>
              <p>{service.desc}</p>
              <b>अधिक माहिती →</b>
            </a>
          ))}

        </div>

      </section>

      {/* GOVERNMENT SCHEMES */}
      <section className="services" id="schemes">

        <h2>🌾 शेतकऱ्यांसाठी सरकारी योजना</h2>

        <p>शासकीय योजनांची माहिती आणि आवश्यक कागदपत्रे</p>

        <div className="service-container">

          <div className="service-card">
            <span>🚜</span>
            <h3>कृषी यांत्रिकीकरण योजना</h3>
            <p>शेतीसाठी आधुनिक यंत्रसामग्रीसंबंधी योजनेची माहिती.</p>
            <b>अधिक माहिती →</b>
          </div>

          <div className="service-card">
            <span>💧</span>
            <h3>ठिबक सिंचन योजना</h3>
            <p>पाण्याची बचत आणि आधुनिक सिंचन पद्धतीसंबंधी माहिती.</p>
            <b>अधिक माहिती →</b>
          </div>

          <div className="service-card">
            <span>🌱</span>
            <h3>पीक विमा योजना</h3>
            <p>पीक विमा योजनेची माहिती आणि अर्ज प्रक्रियेची मदत.</p>
            <b>अधिक माहिती →</b>
          </div>

          <div className="service-card">
            <span>🌾</span>
            <h3>पीएम किसान योजना</h3>
            <p>योजनेची पात्रता आणि अर्जासंबंधी माहिती.</p>
            <b>अधिक माहिती →</b>
          </div>

          <div className="service-card">
            <span>🌿</span>
            <h3>मृदा आरोग्य पत्रिका</h3>
            <p>माती परीक्षण आणि मृदा आरोग्य पत्रिकेची माहिती.</p>
            <b>अधिक माहिती →</b>
          </div>

          <div className="service-card">
            <span>🏦</span>
            <h3>किसान क्रेडिट कार्ड</h3>
            <p>शेतकऱ्यांसाठी किसान क्रेडिट कार्डची माहिती.</p>
            <b>अधिक माहिती →</b>
          </div>

        </div>

      </section>

      {/* CERTIFICATES */}
      <section className="services" id="certificates">

        <h2>📄 प्रमाणपत्र सेवा</h2>

        <p>प्रमाणपत्र निवडा आणि आवश्यक कागदपत्रांची माहिती पाहा.</p>

        {(() => {
          const certificates = [
            {
              name: "जात प्रमाणपत्र",
              icon: "📄",
              docs: ["आधार कार्ड", "रेशन कार्ड", "शाळा सोडल्याचा दाखला", "जात पुरावा"]
            },
            {
              name: "उत्पन्न प्रमाणपत्र",
              icon: "💰",
              docs: ["आधार कार्ड", "रेशन कार्ड", "उत्पन्नाचा पुरावा", "रहिवासी पुरावा"]
            },
            {
              name: "रहिवासी प्रमाणपत्र",
              icon: "🏠",
              docs: ["आधार कार्ड", "रेशन कार्ड", "वीज बिल किंवा रहिवासाचा पुरावा"]
            },
            {
              name: "नॉन-क्रीमी लेयर प्रमाणपत्र",
              icon: "📑",
              docs: ["आधार कार्ड", "जात प्रमाणपत्र", "उत्पन्नाचा पुरावा", "कुटुंबाचा तपशील"]
            },
            {
              name: "शेतकरी प्रमाणपत्र",
              icon: "🌾",
              docs: ["आधार कार्ड", "7/12 उतारा", "8-अ उतारा", "रहिवासी पुरावा"]
            },
            {
              name: "अल्पभूधारक शेतकरी प्रमाणपत्र",
              icon: "🚜",
              docs: ["आधार कार्ड", "7/12 उतारा", "8-अ उतारा", "जमिनीचा तपशील"]
            },
            {
              name: "शेती उत्पन्न प्रमाणपत्र",
              icon: "🌱",
              docs: ["आधार कार्ड", "7/12 उतारा", "8-अ उतारा", "शेती उत्पन्नाचा पुरावा"]
            }
          ];

          return (
            <div className="service-container">

              {certificates.map((item, index) => (
                <div className="service-card" key={index}>

                  <span>{item.icon}</span>

                  <h3>{item.name}</h3>

                  <p>
                    आवश्यक कागदपत्रांची यादी पाहण्यासाठी खाली क्लिक करा.
                  </p>

                  <details>
                    <summary>📂 कागदपत्रे पाहा</summary>

                    <ul>
                      {item.docs.map((doc, i) => (
                        <li key={i}>{doc}</li>
                      ))}
                    </ul>

                  </details>

                </div>
              ))}

            </div>
          );
        })()}

        <p>
          टीप: कागदपत्रांची यादी प्राथमिक माहितीसाठी आहे.
          प्रत्यक्ष आवश्यक कागदपत्रे प्रमाणपत्राच्या प्रकारानुसार
          आणि सरकारी नियमांनुसार बदलू शकतात.
        </p>

      </section>

      {/* COW FEED */}
      <section className="about" id="feed">

        <h2>🐄 गाईचे पशुखाद्य</h2>

        <p>
          पशुखाद्याची किंमत आणि उपलब्ध स्टॉक पाहून
          ग्राहकांना ऑनलाइन बुकिंग करता येईल.
        </p>

      </section>

      {/* GAS */}
      <section className="services" id="gas">

        <h2>🔥 गॅस सेवा</h2>

        <p>गॅस कनेक्शन आणि अधिकृत बुकिंगची माहिती.</p>

      </section>

      {/* ABOUT */}
      <section className="about">

        <h2>आमच्याबद्दल</h2>

        <p>
          आपले सरकार सेवा केंद्र - गुरुकृपा मल्टीसर्व्हिसेस,
          पिंपरी येथे ग्राहकांना डिजिटल सेवा आणि शेतकऱ्यांना
          आवश्यक माहिती एकाच ठिकाणी उपलब्ध करून देण्याचा
          आमचा प्रयत्न आहे.
        </p>

      </section>

      {/* CONTACT */}
      <section className="contact" id="contact">

        <h2>संपर्क करा</h2>

        <h3>आपले सरकार सेवा केंद्र</h3>
        <h3>गुरुकृपा मल्टीसर्व्हिसेस</h3>

        <p>📍 पिंपरी</p>
        <p>📞 8830423938</p>

      </section>

      {/* FOOTER */}
      <footer>

        <h3>🌱 SMART KRUSHI SETU KENDRA</h3>

        <p>शेतकरी, ग्राहक आणि डिजिटल सेवांचा सेतू.</p>

        <p>॥ जय जवान जय किसान ॥</p>

        <p>© 2026 Gurukrupa Multiservices</p>

      </footer>

    </div>
  );
}

export default App;
