const VALUES = [
  {
    title: "Customer-centric approach",
    body:
      "We walk with you every step to ensure a seamless, trustworthy experience as you launch your business.",
  },
  {
    title: "Quality craftsmanship",
    body:
      "Skilled craftsmen build every trailer with meticulous attention to detail and long-term durability.",
  },
  {
    title: "Premium materials",
    body:
      "We prioritize high-quality, hygienic materials that resist corrosion and ease maintenance.",
  },
  {
    title: "NHTSA requirements",
    body:
      "We guarantee the permits and certifications needed for safety and regulatory compliance.",
  },
];

function ValuesSection() {
  return (
    <section id="valores" className="section values-section">
      <div className="container">
        <div className="values-section__intro">
          <h2>Our values & expertise</h2>
          <p>
            A dependable build starts with the right mindset. These pilares gu\u00edan cada proyecto que sale de nuestra
            planta Panamerican.
          </p>
        </div>
        <div className="values-section__grid">
          {VALUES.map((value) => (
            <article key={value.title}>
              <h3>{value.title}</h3>
              <p>{value.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ValuesSection;