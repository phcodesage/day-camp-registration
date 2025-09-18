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
        <h1 class="header-title">Exceed Learning Center</h1>
        <p class="header-subtitle">October 2025 Programs Registration</p>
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
              <h3 class="category-title">October Workshops</h3>
              <div class="program-cards">
                <div class="program-card">
                  <div class="program-header">
                    <h4>Career Discovery Workshop</h4>
                    <span class="program-date">October 5, 2025</span>
                  </div>
                  <label class="checkbox-container">
                    <input type="checkbox" name="programs" value="career-discovery">
                    <span class="checkmark"></span>
                    Register for this workshop
                  </label>
                </div>
                
                <div class="program-card">
                  <div class="program-header">
                    <h4>Resume, Cover Letter & Interview Essentials</h4>
                    <span class="program-date">October 19, 2025</span>
                  </div>
                  <label class="checkbox-container">
                    <input type="checkbox" name="programs" value="resume-masterclass">
                    <span class="checkmark"></span>
                    Register for this masterclass
                  </label>
                </div>
                
                <div class="program-card">
                  <div class="program-header">
                    <h4>Public Speaking & Interview Skills</h4>
                    <span class="program-date">October 29, 2025</span>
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
              <h3 class="category-title">Book Clubs</h3>
              <div class="program-cards">
                <div class="program-card">
                  <div class="program-header">
                    <h4>Teen Book Club</h4>
                    <p class="book-title">"Be a Changemaker: How to Start Something That Matters"</p>
                    <span class="program-date">Thursdays: Oct 16 and Oct 30 at 4pm</span>
                  </div>
                  <label class="checkbox-container">
                    <input type="checkbox" name="programs" value="teen-book-club">
                    <span class="checkmark"></span>
                    Join Teen Book Club
                  </label>
                </div>
                
                <div class="program-card">
                  <div class="program-header">
                    <h4>Adults Book Club</h4>
                    <p class="book-title">"What Got You Here, Won't Get You There"</p>
                    <span class="program-date">Oct 14 and Oct 27, at 6pm</span>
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
              <h3 class="category-title">Brain Training Course</h3>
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
                  Reserve My Spot for Next Opening
                </button>
              </div>
            </div>
          </section>

          <!-- Day Camps -->
          <section class="form-section">
            <h2 class="section-title">Day Camps</h2>
            
            <div class="camp-options">
              <div class="camp-card">
                <h3>Half Day Camp</h3>
                <p class="camp-time">9:00 AM - 12:00 PM</p>
                <p class="camp-meals">Breakfast included</p>
                <div class="camp-price">$90 per day</div>
                <label class="checkbox-container">
                  <input type="checkbox" name="camp-type" value="half-day">
                  <span class="checkmark"></span>
                  Select Half Day
                </label>
              </div>
              
              <div class="camp-card">
                <h3>Full Day Camp</h3>
                <p class="camp-time">9:00 AM - 3:00 PM</p>
                <p class="camp-meals">Breakfast & Lunch included</p>
                <div class="camp-price">$150 per day</div>
                <label class="checkbox-container">
                  <input type="checkbox" name="camp-type" value="full-day">
                  <span class="checkmark"></span>
                  Select Full Day
                </label>
              </div>
            </div>

            <div class="camp-info">
              <p><strong>Multi-day and sibling discounts available</strong></p>
              <p><strong>All meals Kosher</strong></p>
            </div>

            <!-- Camp Dates -->
            <div class="camp-dates">
              <div class="date-category">
                <h4>2025 Yeshiva Day Camps</h4>
                <div class="date-tags">
                  <label class="date-tag">
                    <input type="checkbox" name="camp-dates" value="oct-6">
                    <span>Oct 6</span>
                  </label>
                  <label class="date-tag">
                    <input type="checkbox" name="camp-dates" value="oct-9-10">
                    <span>Oct 9-10</span>
                  </label>
                  <label class="date-tag">
                    <input type="checkbox" name="camp-dates" value="oct-13">
                    <span>Oct 13</span>
                  </label>
                  <label class="date-tag">
                    <input type="checkbox" name="camp-dates" value="dec-15">
                    <span>Dec 15</span>
                  </label>
                </div>
              </div>
              
              <div class="date-category">
                <h4>Public School Days</h4>
                <div class="date-tags">
                  <label class="date-tag">
                    <input type="checkbox" name="camp-dates" value="oct-13-public">
                    <span>Oct 13</span>
                  </label>
                  <label class="date-tag">
                    <input type="checkbox" name="camp-dates" value="oct-20">
                    <span>Oct 20</span>
                  </label>
                  <label class="date-tag">
                    <input type="checkbox" name="camp-dates" value="nov-4">
                    <span>Nov 4</span>
                  </label>
                  <label class="date-tag">
                    <input type="checkbox" name="camp-dates" value="nov-11">
                    <span>Nov 11</span>
                  </label>
                  <label class="date-tag">
                    <input type="checkbox" name="camp-dates" value="dec-24-26">
                    <span>Dec 24-26</span>
                  </label>
                  <label class="date-tag">
                    <input type="checkbox" name="camp-dates" value="dec-29-31">
                    <span>Dec 29-31</span>
                  </label>
                </div>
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
  const selectedDates = [];
  
  formData.getAll('programs').forEach(program => selectedPrograms.push(program));
  formData.getAll('camp-dates').forEach(date => selectedDates.push(date));
  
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