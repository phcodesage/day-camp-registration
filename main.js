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
const submitBtn = document.querySelector('.submit-btn');

// Determine API base.
// Priority:
// 1) Vite env override via VITE_API_BASE (e.g., http://localhost:3001)
// 2) If running Vite dev server (5173), default to localhost:3001 (matches .env PORT=3001)
// 3) Otherwise, same-origin for production
const API_BASE = (typeof import.meta !== 'undefined' && import.meta.env && import.meta.env.VITE_API_BASE)
  ? import.meta.env.VITE_API_BASE
  : (location.port === '5173')
    ? 'http://localhost:3001'
    : '';

form.addEventListener('submit', async (e) => {
  e.preventDefault();

  // Collect form data
  const formData = new FormData(form);
  const firstName = formData.get('firstName')?.toString().trim() || '';
  const lastName = formData.get('lastName')?.toString().trim() || '';
  const email = formData.get('email')?.toString().trim() || '';
  const phone = formData.get('phone')?.toString().trim() || '';
  const comments = formData.get('comments')?.toString().trim() || '';

  const selectedPrograms = formData.getAll('programs').map(p => p.toString());

  // Payload contains only collected data
  const payload = {
    form: {
      parentInfo: {
        name: `${firstName} ${lastName}`.trim(),
        email,
        phone
      },
      additionalInfo: {
        specialRequests: comments
      },
      programs: selectedPrograms
    }
  };

  try {
    // Set loading state
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.dataset.originalText = submitBtn.textContent;
      submitBtn.textContent = 'Submitting...';
    }
    const resp = await fetch(`${API_BASE}/api/send-email`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    const data = await resp.json().catch(() => ({}));
    if (!resp.ok || data?.ok !== true) {
      const msg = data?.error || `Request failed (${resp.status})`;
      openModal('error', 'Submission error', `<p>Sorry, there was a problem sending your registration.</p><p><small>${escapeHTML(msg)}</small></p>`);
      return;
    }
    successAlert('<p>Thank you for your registration! We have received your submission and sent a confirmation email.</p>');
    form.reset();
  } catch (err) {
    const emsg = err?.message || String(err);
    openModal('error', 'Network error', `<p>Network error while submitting the form. Please try again.</p><p><small>${escapeHTML(emsg)}</small></p>`);
  } finally {
    // Restore button state
    if (submitBtn) {
      submitBtn.disabled = false;
      if (submitBtn.dataset.originalText) {
        submitBtn.textContent = submitBtn.dataset.originalText;
        delete submitBtn.dataset.originalText;
      }
    }
  }
});

reserveBtn.addEventListener('click', () => {
  openModal('info', 'Brain Training Waitlist',
    '<p>Thank you for your interest in our Brain Training Course! We will add you to our waitlist and contact you when the next opening becomes available.</p>');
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

// Modal utilities
function escapeHTML(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function ensureModalDOM() {
  let backdrop = document.getElementById('app-modal-backdrop');
  if (!backdrop) {
    backdrop = document.createElement('div');
    backdrop.id = 'app-modal-backdrop';
    backdrop.className = 'modal-backdrop';
    backdrop.innerHTML = `
      <div class="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title" aria-describedby="modal-body">
        <div class="modal-header">
          <div style="display:flex;align-items:center;gap:.5rem">
            <span class="status" aria-hidden="true"></span>
            <h3 id="modal-title"></h3>
          </div>
          <button class="btn btn-secondary modal-close" type="button" aria-label="Close">Close</button>
        </div>
        <div class="modal-body" id="modal-body"></div>
        <div class="modal-actions">
          <button class="btn btn-primary modal-ok" type="button">OK</button>
        </div>
      </div>`;
    document.body.appendChild(backdrop);
    // Close interactions
    backdrop.addEventListener('click', (e) => { if (e.target === backdrop) hideModal(); });
    backdrop.querySelector('.modal-close').addEventListener('click', hideModal);
    backdrop.querySelector('.modal-ok').addEventListener('click', hideModal);
    // ESC key closes modal
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') hideModal();
    });
  }
  return backdrop;
}

function openModal(type = 'info', title = '', html = '', options = {}) {
  const backdrop = ensureModalDOM();
  const modal = backdrop.querySelector('.modal');
  modal.dataset.type = type;
  const titleEl = backdrop.querySelector('#modal-title');
  const bodyEl = backdrop.querySelector('#modal-body');
  titleEl.textContent = title;
  bodyEl.innerHTML = html;
  backdrop.classList.add('is-visible');
  // Focus the OK for accessibility
  const okBtn = backdrop.querySelector('.modal-ok');
  setTimeout(() => okBtn?.focus(), 0);
}

function hideModal() {
  const backdrop = document.getElementById('app-modal-backdrop');
  if (backdrop) backdrop.classList.remove('is-visible');
}

// Replace alert() calls with modal usage
function alert(msg) {
  openModal('error', 'Error', msg);
}

// Replace success alert() calls with modal usage
function successAlert(msg) {
  openModal('success', 'Success', msg);
}