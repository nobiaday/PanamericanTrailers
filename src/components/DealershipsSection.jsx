const DEALERSHIPS = [
  { city: "Nashville", address: "4801 Alabama Ave, Nashville, TN 37209" },
  { city: "Memphis", address: "5529 Summer Ave, Memphis, TN 38134" },
  { city: "San Antonio", address: "W 5696 I-10, San Antonio, TX 78201" },
  { city: "Houston", address: "2716 N Shepherd Dr, Houston, TX 77008" },
  { city: "Las Vegas", address: "20 Research Lane, Las Vegas, NV 89101" },
  { city: "Miami", address: "By appointment" },
];

function DealershipsSection() {
  return (
    <section className="section dealerships-section">
      <div className="container">
        <div className="dealerships-section__intro">
          <h2>Visit one of our dealerships</h2>
          <p>Tour active builds, meet the team and pick up your new trailer ready for the road.</p>
        </div>
        <div className="dealerships-grid">
          {DEALERSHIPS.map((spot) => (
            <article key={spot.city}>
              <h3>{spot.city}</h3>
              <p>{spot.address}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default DealershipsSection;