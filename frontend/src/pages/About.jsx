
const About = () => {
  return (
    <div className="about-page">
      <div className="container">

        <div className="about-header">
          <span className="about-label">WELCOME TO Cafe Together</span>
          <h1>Our Story, Your Coffee Moments</h1>
          <p>
            We are passionate about coffee and bringing people
            together over great food.
          </p>
        </div>

        <div className="about-content">
          <div className="about-story">
            <span className="about-label">HOW IT STARTED</span>
            <h2>Our Story</h2>

            <p>
              Founded in 2020, Cafe Together started as a small coffee
              kiosk with a dream of bringing authentic, expertly
              brewed coffee to the community. Today, we've grown
              into a beloved cafe that serves not just coffee, but
              a full menu of freshly prepared snacks and desserts.
            </p>

            <p>
              Every product is made with carefully selected,
              high-quality ingredients. Our baristas are trained
              to craft the perfect cup every time, and our kitchen
              team ensures every snack and dessert meets our
              high standards.
            </p>

            <p>
              We believe in sustainability, supporting local
              farmers, and creating a warm, welcoming space
              where you can relax, work, or enjoy time with
              friends and family.
            </p>
          </div>

          <div className="about-image-container">
            <img
              src="https://images.unsplash.com/photo-1445116572660-236099ec97a0?auto=format&fit=crop&w=1000&q=85"
              alt="Beautiful and welcoming coffee shop interior"
              className="about-image"
              loading="lazy"
            />
          </div>
        </div>

        <div className="about-thumbs">

          <div className="about-thumb-card">
            <img
              src="https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=700&q=85"
              alt="Freshly prepared espresso coffee"
              className="about-thumb"
              loading="lazy"
            />
            <h3>Fresh Ingredients</h3>
            <p>Freshly selected ingredients in every cup.</p>
          </div>

          <div className="about-thumb-card">
            <img
              src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=700&q=85"
              alt="Warm and cozy cafe atmosphere"
              className="about-thumb"
              loading="lazy"
            />
            <h3>Cozy Atmosphere</h3>
            <p>A welcoming place to relax and enjoy.</p>
          </div>

          <div className="about-thumb-card">
            <img
              src="https://images.unsplash.com/photo-1447933601403-0c6688de566e?auto=format&fit=crop&w=700&q=85"
              alt="Premium roasted coffee beans"
              className="about-thumb"
              loading="lazy"
            />
            <h3>Premium Quality</h3>
            <p>Carefully selected coffee beans and quality.</p>
          </div>

        </div>
      </div>
    </div>
  );
};

export default About;
