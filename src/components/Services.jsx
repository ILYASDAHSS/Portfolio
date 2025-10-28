import "./Services.css";
function Services() {
  const services = [
    {
      id: 1,
      title: "Web Development",
      description:
        "Building responsive and dynamic websites using modern technologies like React, Node.js, and more.",
    },
    {
      id: 2,
      title: "UI/UX Design",
      description:
        "Designing user-friendly interfaces and experiences that are both visually appealing and functional.",
    },  
    {
      id: 3,
      title: "Consulting",
      description:
        "Providing expert advice on web development best practices, technology stacks, and project planning.",
    },
  ];
  return (
    <section className="services-section" id="services">
      <h1 className="services-title">My Services</h1> 
      <div className="services-grid">
        {services.map((service) => (
          <div key={service.id} className="service-card"> 
            <h2>{service.title}</h2>
            <p>{service.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
export default Services;