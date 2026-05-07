   // Smooth transition for pages
   function showPage(pageId) {
    const allPages = document.querySelectorAll('.page');
    allPages.forEach(page => {
      page.classList.remove('visible');
      setTimeout(() => page.style.display = 'none', 300);
    });
  
    const newPage = document.getElementById(pageId);
    setTimeout(() => {
      newPage.style.display = 'block';
      setTimeout(() => newPage.classList.add('visible'), 20);
    }, 300);
  }
  
     
  
      const nextBtn = document.querySelector('.next-btn');
      const prevBtn = document.querySelector('.prev-btn');
      const steps = document.querySelectorAll('.form-step');
      const form = document.getElementById('registrationForm');
      const successMessage = document.querySelector('.success-message');
  
      let currentStep = 0;
      nextBtn.addEventListener('click', () => {
        const name = document.getElementById('fullName').value;
        const email = document.getElementById('email').value;
        if (!name || !email) {
          alert('Please fill out all required fields!');
          return;
        }
        steps[currentStep].classList.remove('active');
        currentStep++;
        steps[currentStep].classList.add('active');
      });
      prevBtn.addEventListener('click', () => {
        steps[currentStep].classList.remove('active');
        currentStep--;
        steps[currentStep].classList.add('active');
      });
      form.addEventListener('submit', (e) => {
        e.preventDefault();
      const registrationData = {
        name: document.getElementById('fullName').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        organization: document.getElementById('organization').value,
        message: document.getElementById('message').value,
        track: document.getElementById('track').value,
        days: Array.from(document.querySelectorAll('input[type="checkbox"]:checked')).map(cb => cb.value)
      };
  
        console.log('Registration Data:', registrationData);
        localStorage.setItem('conf-registration', JSON.stringify(registrationData));
        form.reset();
        form.style.display = 'none';
        successMessage.classList.add('visible');
      });
      function filterSchedule(track) {
        const cards = document.querySelectorAll('.session-card');
        cards.forEach(card => {
          if (track === 'all' || card.classList.contains(track)) {
            card.style.display = 'block';
          } else {
            card.style.display = 'none';
          }
        });
      }
      const speakerData = {
    sundar: {
      name: "Sundar Pichai",
      role: "CEO, Alphabet",
      bio: "Sundar leads Google and Alphabet, driving global innovation in AI and digital ecosystems."
    },
    nandan: {
      name: "Nandan Nilekani",
      role: "Co-founder, Infosys",
      bio: "Former UIDAI Chairman and visionary behind India's Aadhaar project."
    },
    kiran: {
      name: "Kiran Mazumdar-Shaw",
      role: "Chairperson, Biocon",
      bio: "A pioneering entrepreneur in biotechnology and advocate for women in science."
    },
    raghuram: {
      name: "Raghuram Rajan",
      role: "Economist",
      bio: "Former RBI Governor and economic strategist shaping India’s fiscal future."
    },
    tessy: {
      name: "Dr. Tessy Thomas",
      role: "DRDO Scientist",
      bio: "India’s 'Missile Woman' and key figure in missile development and STEM inclusion."
    },
    gaurav: {
      name: "Gaurav Chaudhary",
      role: "Tech YouTuber",
      bio: "Also known as Technical Guruji, he demystifies tech for millions in India."
    }
  };
      
      
  // Hero section animation trigger
  window.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.hero .title, .hero .subtitle, .btn-cta').forEach(el => {
      el.style.opacity = 1;
    });
  });
  
  // Modal animation toggle
  
  
  function showSpeaker(id) {
    const data = speakerData[id];
    if (data) {
      document.getElementById('modalName').textContent = data.name;
      document.getElementById('modalRole').textContent = data.role;
      document.getElementById('modalBio').textContent = data.bio;
      document.getElementById('speakerModal').classList.remove('hidden');
    }
  }
  
  function closeModal() {
    document.getElementById('speakerModal').classList.add('hidden');
  }