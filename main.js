import './style.css'

document.querySelector('#app').innerHTML = `
  <div class="app">
    <!-- Header -->
    <header class="header">
      <div class="container">
        <img
          class="header-logo"
          src="https://lirp.cdn-website.com/3bba8822/dms3rep/multi/opt/Exceed-learning-center-1920w.png"
          alt="Exceed Learning Center logo"
        />
        <h1 class="header-title">TEENS AND ADULTS</h1>
        <p class="header-subtitle">October Workshops</p>
      </div>
    </header>

    <!-- Main Content -->
    <main class="main">
      <div class="container">
        <!-- Registration Form -->
        <form class="registration-form" id="registrationForm">
          
          <!-- Personal Information -->
          <section class="form-section">
            <h2 class="section-title">Personal Information</h2>
            <div class="form-grid">
              <div class="form-group">
                <label for="firstName">First Name *</label>
                <input type="text" id="firstName" name="firstName" required>
              </div>
              <div class="form-group">
                <label for="lastName">Last Name *</label>
                <input type="text" id="lastName" name="lastName" required>
              </div>
              <div class="form-group">
                <label for="email">Email *</label>
                <input type="email" id="email" name="email" required>
              </div>
              <div class="form-group">
                <label for="phone">Phone Number *</label>
                <input type="tel" id="phone" name="phone" required>
              </div>
            </div>
          </section>

          <!-- Teens and Adults Programs -->
          <section class="form-section">
            <h2 class="section-title">Teens and Adults Programs</h2>
            
            <!-- October Workshops -->
            <div class="program-category">
              <h3 class="category-title">OCTOBER WORKSHOPS</h3>
              <div class="program-cards">
                <div class="program-card">
                  <div class="program-header">
                    <h4>Oct. 5, 2025: Workshop: Career Discovery</h4>
                  </div>
                  <label class="checkbox-container">
                    <input type="checkbox" name="programs" value="career-discovery">
                    <span class="checkmark"></span>
                    Register for this workshop
                  </label>
                </div>
                
                <div class="program-card">
                  <div class="program-header">
                    <h4>Oct. 19, 2025: Masterclass: Resume, Cover Letter and Interview Essentials</h4>
                  </div>
                  <label class="checkbox-container">
                    <input type="checkbox" name="programs" value="resume-masterclass">
                    <span class="checkmark"></span>
                    Register for this masterclass
                  </label>
                </div>
                
                <div class="program-card">
                  <div class="program-header">
                    <h4>Oct. 29, 2025: Workshop: Public Speaking & Interview Skills</h4>
                  </div>
                  <label class="checkbox-container">
                    <input type="checkbox" name="programs" value="public-speaking">
                    <span class="checkmark"></span>
                    Register for this workshop
                  </label>
                </div>
              </div>
            </div>

            <!-- Book Clubs -->
            <div class="program-category">
              <h3 class="category-title">BookClubs:</h3>
              <div class="program-cards">
                <div class="program-card">
                  <div class="program-header">
                    <h4>TeenBook Club:</h4>
                    <p class="book-title">“Be a Changemaker: How to Start Something That Matters”.</p>
                    <span class="program-date">Meeting Days:Thursdays: Oct 16 and Oct 30 at 4pm.</span>
                  </div>
                  <label class="checkbox-container">
                    <input type="checkbox" name="programs" value="teen-book-club">
                    <span class="checkmark"></span>
                    Join Teen Book Club
                  </label>
                </div>
                
                <div class="program-card">
                  <div class="program-header">
                    <h4>Adults Book Club:</h4>
                    <p class="book-title">“What Got You Here, Won’t Get You There”.</p>
                    <span class="program-date">Meetings: Oct 14 and Oct 27, at 6pm</span>
                  </div>
                  <label class="checkbox-container">
                    <input type="checkbox" name="programs" value="adults-book-club">
                    <span class="checkmark"></span>
                    Join Adults Book Club
                  </label>
                </div>
              </div>
            </div>

            <!-- Brain Training -->
            <div class="program-category">
              <h3 class="category-title">Interested in a Brain Training Course?</h3>
              <div class="brain-training-card">
                <div class="benefits-grid">
                  <div class="benefit-item">
                    <div class="benefit-icon">🧠</div>
                    <span>Enhanced Memory</span>
                  </div>
                  <div class="benefit-item">
                    <div class="benefit-icon">🎯</div>
                    <span>Better Focus</span>
                  </div>
                  <div class="benefit-item">
                    <div class="benefit-icon">⚡</div>
                    <span>Cognitive Flexibility</span>
                  </div>
                  <div class="benefit-item">
                    <div class="benefit-icon">🚀</div>
                    <span>Processing Speed</span>
                  </div>
                </div>
                <button type="button" class="reserve-spot-btn">
                  Reserve my spot for the next opening
                </button>
              </div>
            </div>
          </section>

          <!-- Additional Information -->
          <section class="form-section">
            <h2 class="section-title">Additional Information</h2>
            <div class="form-group">
              <label for="comments">Comments or Special Requests</label>
              <textarea id="comments" name="comments" rows="4" placeholder="Any additional information you'd like us to know..."></textarea>
            </div>
          </section>

          <!-- Submit Button -->
          <div class="form-submit">
            <button type="submit" class="submit-btn">
              Complete Registration
            </button>
          </div>
        </form>
      </div>
    </main>

    <!-- Footer -->
    <footer class="footer">
      <div class="container">
        <p>www.exceedlearningcenterny.com</p>
      </div>
    </footer>
  </div>
`

// Add form functionality
const form = document.getElementById('registrationForm');
const reserveBtn = document.querySelector('.reserve-spot-btn');

form.addEventListener('submit', (e) => {
  e.preventDefault();
  
  // Collect form data
  const formData = new FormData(form);
  const selectedPrograms = [];
  
  formData.getAll('programs').forEach(program => selectedPrograms.push(program));
  
  // Show success message
  alert('Thank you for your registration! We will contact you shortly with confirmation details.');
});

reserveBtn.addEventListener('click', () => {
  alert('Thank you for your interest in our Brain Training Course! We will add you to our waitlist and contact you when the next opening becomes available.');
});

// Add smooth scrolling for form navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});