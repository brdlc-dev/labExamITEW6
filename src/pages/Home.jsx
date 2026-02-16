// src/pages/Home.jsx
import { Link } from 'react-router-dom';
import Header from '../components/HeaderComponent';

function Home() {
  return (
    <div className="min-vh-100 d-flex flex-column bg-light-green">
      <Header />

      {/* Hero / Welcome Section */}
      <section className="flex-grow-1 d-flex align-items-center py-5">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-9 text-center">
              <h1 className="display-4 fw-bold mb-4 text-success-dark">
                Student Information System
              </h1>
              <p className="lead text-muted mb-5 px-md-5">
                A clean and efficient platform for managing student records with 
                real-time data fetching and intuitive navigation.
              </p>

              <div className="d-flex flex-column flex-sm-row gap-3 justify-content-center mb-5">
                <Link
                  to="/students"
                  className="btn btn-success btn-lg px-5 py-3 fw-semibold shadow-sm hover-lift"
                >
                  View Student List
                </Link>
                <Link
                  to="/students"
                  className="btn btn-outline-success btn-lg px-5 py-3 fw-semibold hover-lift"
                >
                  Explore Records →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Cards Section */}
      <section className="py-5 bg-white">
        <div className="container">
          <h2 className="text-center fw-bold mb-5 text-success-dark">
            Key Features
          </h2>

          <div className="row g-4">
            {[
              {
                icon: "bi bi-boxes",
                title: "Component Architecture",
                text: "Well-organized Header, List, and Page components",
              },
              {
                icon: "bi bi-arrow-left-right",
                title: "Client-side Routing",
                text: "Smooth page transitions with React Router",
              },
              {
                icon: "bi bi-cloud-arrow-down",
                title: "API Integration",
                text: "Live data from JSONPlaceholder with loading & error handling",
              },
              {
                icon: "bi bi-trash3",
                title: "Interactive Actions",
                text: "Safe delete with confirmation prompt",
              },
              {
                icon: "bi bi-search",
                title: "Responsive & Modern",
                text: "Mobile-first design powered by Bootstrap 5",
              },
            ].map((feature, index) => (
              <div key={index} className="col-md-6 col-lg-4">
                <div className="card h-100 shadow-sm border-0 hover-lift-green">
                  <div className="card-body text-center p-4">
                    <i
                      className={`bi ${feature.icon} fs-1 text-success mb-3 d-block`}
                    ></i>
                    <h5 className="card-title fw-semibold text-dark">{feature.title}</h5>
                    <p className="card-text text-muted">{feature.text}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer-like CTA */}
      <section className="py-5 bg-success text-white text-center">
        <div className="container">
          <h3 className="mb-4 fw-light">
            Ready to manage your student records?
          </h3>
          <Link
            to="/students"
            className="btn btn-light btn-lg px-5 py-3 fw-semibold shadow hover-lift"
          >
            Get Started Now
          </Link>
        </div>
      </section>
    </div>
  );
}

export default Home;