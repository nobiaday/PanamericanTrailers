const galleryImages = [
  {
    src: "https://images.unsplash.com/photo-1521017432531-fbd92d768814?auto=format&fit=crop&w=800&q=80",
    caption: "Houston, TX",
  },
  {
    src: "https://images.unsplash.com/photo-1489515217757-5fd1be406fef?auto=format&fit=crop&w=800&q=80",
    caption: "Miami, FL",
  },
  {
    src: "https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?auto=format&fit=crop&w=800&q=80",
    caption: "San Antonio, TX",
  },
  {
    src: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
    caption: "Nashville, TN",
  },
  {
    src: "https://images.unsplash.com/photo-1489515217757-5fd1be406fef?auto=format&fit=crop&w=800&q=80",
    caption: "Las Vegas, NV",
  },
  {
    src: "https://images.unsplash.com/photo-1470337458703-46ad1756a187?auto=format&fit=crop&w=800&q=80",
    caption: "Memphis, TN",
  },
  {
    src: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80",
    caption: "Dallas, TX",
  },
  {
    src: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80",
    caption: "Phoenix, AZ",
  },
];

function SuccessStories() {
  return (
    <section id="clientes" className="section success-stories">
      <div className="container">
        <div className="success-stories__intro">
          <h2>But most importantly,</h2>
          <p>
            We\'ve been part of the journey with these entrepreneurs and their families, helping them achieve their
            dreams and build a new life. With us, you thrive, we thrive. We offer top-quality food trailers with
            accessible payment plans to make your dream a reality.
          </p>
        </div>
        <div className="success-stories__grid">
          {galleryImages.map((image) => (
            <figure key={image.src}>
              <img src={image.src} alt={`Cliente Panamerican - ${image.caption}`} loading="lazy" />
              <figcaption>{image.caption}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

export default SuccessStories;