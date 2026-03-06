// Careers Page JavaScript

// Constants
const validKeys = new Set(['Enter', 'Space']);

// Job data
const jobs = [
  {
    id: 1,
    title: 'Marketing Manager',
    type: 'Full-time',
    location: 'Atlanta, GA',
    department: 'marketing',
    description: 'Lead innovative marketing campaigns for our flagship brands and drive brand growth in key markets.',
    requirements: '5+ years marketing experience, MBA preferred, strong leadership skills',
    salary: '$80,000 - $120,000'
  },
  {
    id: 2,
    title: 'Software Engineer',
    type: 'Full-time',
    location: 'Remote',
    department: 'technology',
    description: 'Develop cutting-edge digital solutions to enhance customer experience and operational efficiency.',
    requirements: '3+ years software development experience, proficiency in modern frameworks',
    salary: '$90,000 - $140,000'
  },
  {
    id: 3,
    title: 'Sales Representative',
    type: 'Full-time',
    location: 'New York, NY',
    department: 'sales',
    description: 'Drive sales growth and build strong relationships with key accounts in the Northeast region.',
    requirements: '2+ years sales experience, excellent communication skills, results-driven',
    salary: '$60,000 - $85,000'
  },
  {
    id: 4,
    title: 'Financial Analyst',
    type: 'Full-time',
    location: 'Chicago, IL',
    department: 'finance',
    description: 'Analyze financial data and provide strategic insights to support business decision-making.',
    requirements: 'Bachelor\'s in Finance, CPA preferred, strong analytical skills',
    salary: '$70,000 - $95,000'
  },
  {
    id: 5,
    title: 'HR Business Partner',
    type: 'Full-time',
    location: 'Los Angeles, CA',
    department: 'hr',
    description: 'Partner with business leaders to drive talent strategy and foster organizational culture.',
    requirements: '5+ years HR experience, PHR/SPHR preferred, strategic thinking',
    salary: '$75,000 - $110,000'
  },
  {
    id: 6,
    title: 'Supply Chain Analyst',
    type: 'Full-time',
    location: 'Dallas, TX',
    department: 'operations',
    description: 'Optimize supply chain processes and ensure efficient distribution of our products.',
    requirements: '3+ years supply chain experience, analytical mindset, problem-solving skills',
    salary: '$65,000 - $90,000'
  }
];

// Main Functions

function searchJobs() {
  const searchTerm = document.getElementById('jobSearch').value.toLowerCase();
  const department = document.getElementById('departmentFilter').value;
  
  const filteredJobs = jobs.filter(job => {
    const matchesSearch = job.title.toLowerCase().includes(searchTerm) || 
                         job.description.toLowerCase().includes(searchTerm) ||
                         job.location.toLowerCase().includes(searchTerm);
    const matchesDepartment = !department || job.department === department;
    
    return matchesSearch && matchesDepartment;
  });
  
  displayJobs(filteredJobs);
}

function displayJobs(jobsToDisplay) {
  const jobsGrid = document.querySelector('.jobs-grid');
  
  if (jobsToDisplay.length === 0) {
    jobsGrid.innerHTML = `
      <div style="grid-column: 1 / -1; text-align: center; padding: 40px;">
        <h3 style="color: var(--font-primary-color); margin-bottom: 10px;">No jobs found</h3>
        <p style="color: var(--font-primary-color); opacity: 0.7;">Try adjusting your search criteria</p>
      </div>
    `;
    return;
  }
  
  jobsGrid.innerHTML = jobsToDisplay.map((job, index) => `
    <div class="job-card" style="animation-delay: ${index * 0.1}s">
      <div class="job-header">
        <h3>${job.title}</h3>
        <span class="job-type">${job.type}</span>
      </div>
      <div class="job-details">
        <p class="job-location">📍 ${job.location}</p>
        <p class="job-department">🏢 ${job.department.charAt(0).toUpperCase() + job.department.slice(1)}</p>
      </div>
      <p class="job-description">${job.description}</p>
      <button class="apply-btn" onclick="showJobDetails(${job.id})">Apply Now</button>
    </div>
  `).join('');
}

function showJobDetails(jobId) {
  const job = jobs.find(j => j.id === jobId);
  if (!job) return;
  
  // Create modal content
  const modalContent = `
    <div class="job-modal-content">
      <button class="modal-close" onclick="closeJobModal()">&times;</button>
      <h2>${job.title}</h2>
      <div class="job-details">
        <p><strong>Location:</strong> ${job.location}</p>
        <p><strong>Department:</strong> ${job.department.charAt(0).toUpperCase() + job.department.slice(1)}</p>
        <p><strong>Type:</strong> ${job.type}</p>
        <p><strong>Salary:</strong> ${job.salary}</p>
      </div>
      <div class="job-description-full">
        <h3>Job Description</h3>
        <p>${job.description}</p>
      </div>
      <div class="job-requirements">
        <h3>Requirements</h3>
        <p>${job.requirements}</p>
      </div>
      <button class="apply-btn" onclick="applyForJob(${job.id})">Apply for this Position</button>
    </div>
  `;
  
  // Create and show modal
  const modal = document.createElement('div');
  modal.className = 'job-modal';
  modal.innerHTML = modalContent;
  document.body.appendChild(modal);
  modal.style.display = 'flex';
}

function closeJobModal() {
  const modal = document.querySelector('.job-modal');
  if (modal) {
    modal.remove();
  }
}

function applyForJob(jobId) {
  const job = jobs.find(j => j.id === jobId);
  if (!job) return;
  
  // In a real application, this would open an application form
  // For demo purposes, we'll show an alert
  alert(`Thank you for your interest in the ${job.title} position!\n\nIn a real application, this would open an application form where you can submit your resume and cover letter.\n\nFor now, please send your resume to careers@coca-cola.com with the job title in the subject line.`);
  
  closeJobModal();
}

function toggleMenu(e) {
  if (e.type !== 'click' && !isKeyValid(e.code)) {
    return false;
  }

  const hamburgerMenu = document.querySelector('.toggleMenu');
  const navigation = document.querySelector('.navbar');

  hamburgerMenu.classList.toggle('active');
  navigation.classList.toggle('active');
  
  hamburgerMenu.classList.add('rotate');

  setTimeout(() => {
    hamburgerMenu.classList.remove('rotate');
  }, 1000);

  toggleAnchorMenuEvent();
  e.target.blur();
}

function setPositionNavMarker(e) {
  const marker = document.querySelector('.navbar #marker');
  const elementOffsetWidth = e.target.offsetWidth;
  const elementOffsetLeft = e.target.offsetLeft;

  marker.style.width = elementOffsetWidth + 'px';
  marker.style.left = elementOffsetLeft + 'px';

  if (e.type === 'mouseenter') {
    document.activeElement.blur();
  }
}

// Helper Functions

function isKeyValid(key) {
  return validKeys.has(key);
}

function preventDefaultBehavior(event, key) {
  const nodeName = event.target.nodeName;
  
  if (nodeName === "A" && key === "Space") {
    event.preventDefault();
  }
  else if (nodeName !== "BUTTON" && key === "Space") {
    event.preventDefault();
  }
  else if (nodeName !== "BUTTON" && key === "Enter") {
    event.preventDefault();
  }

  return;
}

function toggleAnchorMenuEvent() {
  const hamburgerMenu = document.querySelector('.toggleMenu');
  const navLinks = document.querySelectorAll('.navbar a');

  const isMenuToggled = hamburgerMenu.classList.contains('toggleMenu');

  for (let i = 0; i < navLinks.length; i++) {
    const navLink = navLinks[i];

    if (isMenuToggled) {
      navLink.addEventListener('click', toggleMenu);
      navLink.addEventListener('keydown', (event) => {
        preventDefaultBehavior(event, event.code);
        toggleMenu(event);
      });
    } 
    else {
      navLink.removeEventListener('click', toggleMenu);
      navLink.removeEventListener('keydown', (event) => {
        preventDefaultBehavior(event, event.code);
        toggleMenu(event);
      });
    }
  }

  return;
}

function addEventListeners() {
  // Search functionality
  const jobSearch = document.getElementById('jobSearch');
  const departmentFilter = document.getElementById('departmentFilter');
  const searchBtn = document.querySelector('.search-btn');
  
  if (jobSearch) {
    jobSearch.addEventListener('input', searchJobs);
    jobSearch.addEventListener('keydown', (event) => {
      if (event.code === 'Enter') {
        searchJobs();
      }
    });
  }
  
  if (departmentFilter) {
    departmentFilter.addEventListener('change', searchJobs);
  }
  
  if (searchBtn) {
    searchBtn.addEventListener('click', searchJobs);
  }

  // Hamburger menu
  const hamburgerMenu = document.querySelector('.toggleMenu');
  hamburgerMenu.addEventListener('click', toggleMenu);
  hamburgerMenu.addEventListener('keydown', (event) => {
    preventDefaultBehavior(event, event.code);
    toggleMenu(event);
  });

  // Navigation marker
  const navLinks = document.querySelectorAll('.navbar a');
  navLinks.forEach(link => {
    link.addEventListener('focus', setPositionNavMarker);
    link.addEventListener('mouseenter', setPositionNavMarker);
  });

  // Close modal on escape key
  document.addEventListener('keydown', (event) => {
    if (event.code === 'Escape') {
      closeJobModal();
    }
  });

  // Close modal on background click
  document.addEventListener('click', (event) => {
    if (event.target.classList.contains('job-modal')) {
      closeJobModal();
    }
  });
}

// Initialize App
document.addEventListener('DOMContentLoaded', () => {
  addEventListeners();
  
  // Set initial marker position on active link
  const activeLink = document.querySelector('.navbar a.active');
  if (activeLink) {
    const marker = document.querySelector('.navbar #marker');
    marker.style.width = activeLink.offsetWidth + 'px';
    marker.style.left = activeLink.offsetLeft + 'px';
  }
  
  // Display all jobs initially
  displayJobs(jobs);
});

// Make functions globally accessible
window.showJobDetails = showJobDetails;
window.closeJobModal = closeJobModal;
window.applyForJob = applyForJob;
