const STEPS = [
  {
    step: "01",
    title: "Share your vision",
    body:
      "Whether you have a clear concept or need consultancy, we gather every detail to shape the right layout and flow.",
  },
  {
    step: "02",
    title: "Manufacture",
    body:
      "We engineer and fabricate to meet local codes, delivering premium finishes and robust structures.",
  },
  {
    step: "03",
    title: "Inspection",
    body:
      "We prep your trailer to pass fire department and health inspections, saving you time and stress.",
  },
  {
    step: "04",
    title: "Launch your dream business",
    body:
      "Receive SOPs, onboarding and support so you can hit the road and start serving immediately.",
  },
];

function ProcessSteps() {
  return (
    <section id="proceso" className="section process-steps">
      <div className="container">
        <div className="process-steps__intro">
          <h2>Meet our process</h2>
          <p>From craftsman to your hands: crafting culinary excellence.</p>
        </div>
        <div className="process-steps__grid">
          {STEPS.map((step) => (
            <article key={step.step}>
              <div className="process-steps__badge">{step.step}</div>
              <h3>{step.title}</h3>
              <p>{step.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ProcessSteps;