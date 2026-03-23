<template>
  <!-- Hero Section -->
  <section class="hero">
    <div class="hero-content">
      <h1>Welcome to Hospital Dashboard</h1>
      <p>Manage patient records, appointments, and hospital analytics with a modern microfrontend landing page.</p>
      <button class="hero-btn">Book Appointment</button>
    </div>
  </section>

  <!-- Blog Cards Section -->
  <section class="blogs">
    <div class="blogs-grid">
      <div class="blog-card" v-for="i in 12" :key="i">
        <img
          src="https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=400&q=80"
          alt="Blog"
          class="blog-image"
        />
        <div class="blog-content">
          <h2 class="blog-title">Vue Microfrontend Magic {{ i }}</h2>
          <p class="blog-meta">By Alex Lee | March 19, 2026</p>
          <p class="blog-description">
            Experience the future of microfrontends with Vue! This dummy blog highlights how landing pages can be modular and beautiful.<br /><br />
            <b>Landing Highlights:</b>
          </p>
          <ul>
            <li>Fast performance</li>
            <li>Easy customization</li>
            <li>Modern design</li>
          </ul>
          <button class="blog-readmore">Learn More</button>
        </div>
      </div>
    </div>
  </section>

  <!-- Features Section -->
  <section class="features">
    <h2>Features</h2>
    <div class="features-list">
      <div class="feature">
        <img src="https://images.unsplash.com/photo-1465101046530-73398c7f1a09?auto=format&fit=crop&w=100&q=80" alt="Feature 1" />
        <h3>Fast Deployment</h3>
        <p>Deploy each microfrontend independently for rapid updates.</p>
      </div>
      <div class="feature">
        <img src="https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=100&q=80" alt="Feature 2" />
        <h3>Team Autonomy</h3>
        <p>Empower teams to own their features and ship faster.</p>
      </div>
      <div class="feature">
        <img src="https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=100&q=80" alt="Feature 3" />
        <h3>Modern UI</h3>
        <p>Build beautiful, modular interfaces with ease.</p>
      </div>
    </div>
  </section>

  <!-- Testimonials Section -->
  <section class="testimonials">
    <h2>What Our Users Say</h2>
    <div class="testimonials-list">
      <div class="testimonial">
        <img src="https://randomuser.me/api/portraits/men/32.jpg" alt="User 1" />
        <blockquote>“Microfrontends changed the way our team works. We deliver faster and with more confidence!”</blockquote>
        <cite>- Alex, Frontend Lead</cite>
      </div>
      <div class="testimonial">
        <img src="https://randomuser.me/api/portraits/women/44.jpg" alt="User 2" />
        <blockquote>“The modular approach makes scaling so much easier. Highly recommended!”</blockquote>
        <cite>- Priya, UI Designer</cite>
      </div>
      <div class="testimonial">
        <img src="https://randomuser.me/api/portraits/men/65.jpg" alt="User 3" />
        <blockquote>“Our clients love the new look and feel. The performance is amazing!”</blockquote>
        <cite>- John, Product Manager</cite>
      </div>
    </div>
  </section>

  <!-- Newsletter Section -->
  <section class="newsletter">
    <h2>Subscribe to Our Newsletter</h2>
    <form>
      <input type="email" placeholder="Enter your email" required />
      <button type="submit">Subscribe</button>
    </form>
  </section>

  <!-- Footer Section -->
  <footer class="footer">
    <div class="footer-content">
      <p>&copy; 2026 Vue Microfrontend Landing. All rights reserved.</p>
      <nav>
        <a href="#">Home</a>
        <a href="#">About</a>
        <a href="#">Contact</a>
        <a href="#">Privacy Policy</a>
      </nav>
    </div>
  </footer>
</template>