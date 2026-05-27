import ContactForm from "@/components/ContactForm";

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <h1>Outsourcing & HR Services for US Businesses</h1>
          <p>
            Pinu Alliances delivers reliable, cost-effective outsourcing and
            human resource solutions that help American companies scale
            operations efficiently.
          </p>
        </div>
      </section>

      {/* Company Intro */}
      <section className="page-section">
        <div className="container intro">
          <h2>Why Choose Pinu Alliances?</h2>
          <p>
            We partner with US businesses to provide dedicated, skilled teams
            and comprehensive HR management. From talent acquisition to payroll
            and compliance, we handle the complexity so you can focus on growth.
          </p>

          <div className="services-grid">
            <div className="service-card">
              <h3>Staff Outsourcing</h3>
              <p>
                Access pre-vetted, qualified professionals who integrate
                seamlessly with your in-house team. Scale up or down based on
                your project needs.
              </p>
            </div>
            <div className="service-card">
              <h3>HR Management</h3>
              <p>
                End-to-end HR solutions including recruitment, onboarding,
                benefits administration, and compliance management.
              </p>
            </div>
            <div className="service-card">
              <h3>Payroll Services</h3>
              <p>
                Accurate and timely payroll processing, tax filing, and
                reporting so your team gets paid on time, every time.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <ContactForm />
    </>
  );
}
