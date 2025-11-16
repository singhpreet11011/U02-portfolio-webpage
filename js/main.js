// Main JavaScript file for portfolio
(function () {
  'use strict';

  // State management
  const state = {
    translations: null,
    cvData: null,
    currentFilter: 'all',
    projectView: 'grid',
    theme: localStorage.getItem('theme') || 'light',
    language: localStorage.getItem('language') || 'en'
  };

  // DOM Elements
  const elements = {
    loader: null,
    cvEducationList: null,
    cvWorkList: null,
    projectsGrid: null,
    modal: null,
    backToTop: null,
    header: null
  };

  // Initialize the application
  document.addEventListener('DOMContentLoaded', init);

  async function init() {
    // Show loader
    showLoader();

    // Initialize DOM elements
    initializeElements();

    // Theme / UI basics
    initializeTheme();
    initializeNavigation();
    initializeScrollEffects();
    initializeTypingEffect();
    initializeModal();
    initializeBackToTop();
    initializeProjectsView();
    initializeCVFilters();
    initializeIntersectionObserver();

    // Load language + CV data from JSON
    await loadTranslations(state.language);

    // Wire language buttons
    initializeLanguage();

    // Hide loader after a short delay
    setTimeout(() => hideLoader(), 500);
  }

  // -----------------------
  // JSON LOADING & LANGUAGE
  // -----------------------

  async function loadTranslations(lang) {
    try {
      const response = await fetch(`data/${lang}.json`);
      const data = await response.json();

      state.translations = data;
      state.cvData = data.cv || null;
      state.language = lang;
      localStorage.setItem('language', lang);

      // Update text + CV sections
      updateLanguageText();
      renderEducation();
      renderWorkExperience();
    } catch (error) {
      console.error('Error loading translations JSON:', error);
    }
  }

  function getTranslation(path) {
    if (!state.translations) return null;
    return path.split('.').reduce((obj, key) => {
      if (obj && Object.prototype.hasOwnProperty.call(obj, key)) {
        return obj[key];
      }
      return null;
    }, state.translations);
  }

  // Update all text nodes that have data-lang="..."
  function updateLanguageText() {
    const translatable = document.querySelectorAll('[data-lang]');
    translatable.forEach(el => {
      const key = el.dataset.lang;
      const value = getTranslation(key);
      if (typeof value === 'string') {
        el.textContent = value;
      }
    });
  }

  // Initialize language toggle buttons
  function initializeLanguage() {
    const langButtons = document.querySelectorAll('.lang-btn');
    if (!langButtons.length) return;

    const currentLang = state.language;

    langButtons.forEach(btn => {
      const btnLang = btn.dataset.langSwitch;
      btn.classList.toggle('active', btnLang === currentLang);

      btn.addEventListener('click', async () => {
        if (btnLang === state.language) return;
        await loadTranslations(btnLang);

        // Update button active state
        langButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
      });
    });
  }

  // -----------------------
  // DOM ELEMENTS
  // -----------------------

  function initializeElements() {
    elements.loader = document.getElementById('loader');
    elements.cvEducationList = document.getElementById('cv-education');
    elements.cvWorkList = document.getElementById('cv-work');
    elements.projectsGrid = document.getElementById('projects-grid');
    elements.modal = document.getElementById('project-modal');
    elements.backToTop = document.getElementById('back-to-top');
    elements.header = document.querySelector('.site-header');
  }

  // Show/Hide loader
  function showLoader() {
    if (elements.loader) {
      elements.loader.classList.remove('hidden');
    }
  }

  function hideLoader() {
    if (elements.loader) {
      elements.loader.classList.add('hidden');
    }
  }

  // -----------------------
  // CV RENDERING
  // -----------------------

  // Render Education section from JSON
  function renderEducation() {
    if (!elements.cvEducationList || !state.cvData || !state.cvData.education) return;

    elements.cvEducationList.innerHTML = '';

    state.cvData.education.forEach((edu, index) => {
      const item = document.createElement('article');
      item.className = 'item';
      item.style.animationDelay = `${index * 0.1}s`;

      const isOngoing = edu.status === 'Ongoing' || edu.status === 'Pågående';
      const statusClass = isOngoing ? 'ongoing' : '';

      const statusText = edu.status || '';

      item.innerHTML = `
        <div class="top">
          <div class="role">${edu.degree}</div>
          ${statusText ? `<span class="pill ${statusClass}">${statusText}</span>` : ''}
        </div>
        <div class="meta">
          <span>${edu.institution}</span>
          <span>${edu.location}</span>
          <span>${edu.startDate} – ${edu.endDate}</span>
        </div>
        <div class="item-details">
          <p>${edu.description || ''}</p>
          ${edu.skills && edu.skills.length ? `
            <div class="tech-tags">
              ${edu.skills.map(skill => `<span class="tech-tag">${skill}</span>`).join('')}
            </div>
          ` : ''}
        </div>
      `;

      // Toggle expand/collapse
      item.addEventListener('click', () => {
        item.classList.toggle('expanded');
      });

      elements.cvEducationList.appendChild(item);
    });
  }

  // Render Work Experience section from JSON
  function renderWorkExperience() {
    if (!elements.cvWorkList || !state.cvData || !state.cvData.workExperience) return;

    elements.cvWorkList.innerHTML = '';

    state.cvData.workExperience.forEach((work, index) => {
      const item = document.createElement('article');
      item.className = 'item';
      item.style.animationDelay = `${index * 0.1}s`;

      const employmentTypeText = work.employmentType || '';
      const endDateText = work.endDate || '';

      item.innerHTML = `
        <div class="top">
          <div class="role">${work.title}</div>
          ${employmentTypeText ? `<span class="pill">${employmentTypeText}</span>` : ''}
        </div>
        <div class="meta">
          <span>${work.company}</span>
          <span>${work.location}</span>
          <span>${work.startDate} – ${endDateText}</span>
        </div>
        <div class="item-details">
          <p>${work.description || ''}</p>
          ${work.responsibilities && work.responsibilities.length ? `
            <ul class="responsibilities">
              ${work.responsibilities.map(resp => `<li>${resp}</li>`).join('')}
            </ul>
          ` : ''}
          ${work.technologies && work.technologies.length ? `
            <div class="tech-tags">
              ${work.technologies.map(tech => `<span class="tech-tag">${tech}</span>`).join('')}
            </div>
          ` : ''}
        </div>
      `;

      // Toggle expand/collapse
      item.addEventListener('click', () => {
        item.classList.toggle('expanded');
      });

      elements.cvWorkList.appendChild(item);
    });
  }

  // -----------------------
  // THEME TOGGLE
  // -----------------------

  function initializeTheme() {
    const root = document.documentElement;
    const themeToggle = document.getElementById('themeToggle');
    const sun = document.getElementById('sun');
    const moon = document.getElementById('moon');
    const themeLabel = document.getElementById('themeLabel');

    // Set initial theme
    setTheme(state.theme);

    if (themeToggle) {
      themeToggle.addEventListener('click', () => {
        state.theme = state.theme === 'dark' ? 'light' : 'dark';
        setTheme(state.theme);
      });
    }

    function setTheme(mode) {
      if (mode === 'dark') {
        root.setAttribute('data-theme', 'dark');
        if (sun) sun.style.display = 'none';
        if (moon) moon.style.display = 'inline';
        if (themeLabel) themeLabel.textContent = getTranslation('misc.lightMode') || 'Light';
      } else {
        root.setAttribute('data-theme', 'light');
        if (sun) sun.style.display = 'inline';
        if (moon) moon.style.display = 'none';
        if (themeLabel) themeLabel.textContent = getTranslation('misc.darkMode') || 'Dark';
      }
      localStorage.setItem('theme', mode);
    }
  }

  // -----------------------
  // NAVIGATION
  // -----------------------

  function initializeNavigation() {
    const menuToggle = document.getElementById('menuToggle');
    const primaryNav = document.getElementById('primaryNav');

    if (menuToggle && primaryNav) {
      // Toggle mobile menu
      menuToggle.addEventListener('click', () => {
        const isOpen = primaryNav.classList.toggle('show');
        menuToggle.classList.toggle('active');
        menuToggle.setAttribute('aria-expanded', isOpen);
      });

      // Close menu on link click
      primaryNav.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
          primaryNav.classList.remove('show');
          menuToggle.classList.remove('active');
          menuToggle.setAttribute('aria-expanded', 'false');
        });
      });

      // Close menu on Escape key
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && primaryNav.classList.contains('show')) {
          primaryNav.classList.remove('show');
          menuToggle.classList.remove('active');
          menuToggle.setAttribute('aria-expanded', 'false');
        }
      });
    }

    // Update active nav link on scroll
    updateActiveNavOnScroll();
  }

  function updateActiveNavOnScroll() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('nav a[href^="#"]');

    window.addEventListener('scroll', () => {
      let current = '';

      sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        const sectionHeight = section.offsetHeight;

        if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
          current = section.getAttribute('id');
        }
      });

      navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
          link.classList.add('active');
        }
      });
    });
  }

  // -----------------------
  // SCROLL EFFECTS
  // -----------------------

  function initializeScrollEffects() {
    window.addEventListener('scroll', () => {
      const currentScroll = window.pageYOffset;

      // Add/remove header shadow
      if (elements.header) {
        if (currentScroll > 50) {
          elements.header.classList.add('scrolled');
        } else {
          elements.header.classList.remove('scrolled');
        }
      }
    });
  }

  // -----------------------
  // TYPING EFFECT
  // -----------------------

  function initializeTypingEffect() {
    const typingElement = document.querySelector('.typing-text');
    if (!typingElement) return;

    const text = typingElement.textContent;
    typingElement.textContent = '';
    let charIndex = 0;

    function type() {
      if (charIndex < text.length) {
        typingElement.textContent += text.charAt(charIndex);
        charIndex++;
        setTimeout(type, 50);
      }
    }

    // Start typing after a short delay
    setTimeout(type, 500);
  }

  // -----------------------
  // MODAL
  // -----------------------

  function initializeModal() {
    const modal = elements.modal;
    if (!modal) return;

    const closeBtn = modal.querySelector('.close-modal');

    // Close modal on close button click
    if (closeBtn) {
      closeBtn.addEventListener('click', closeModal);
    }

    // Close modal on outside click
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        closeModal();
      }
    });

    // Close modal on Escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('active')) {
        closeModal();
      }
    });
  }

  function openModal(projectData) {
    const modal = elements.modal;
    if (!modal) return;

    const modalBody = modal.querySelector('.modal-body');
    if (modalBody) {
      modalBody.innerHTML = `
        <h2>${projectData.title}</h2>
        <p>${projectData.description}</p>
        <div class="tech-tags">
          ${projectData.technologies.map(tech => `<span class="tech-tag">${tech}</span>`).join('')}
        </div>
      `;
    }

    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    const modal = elements.modal;
    if (!modal) return;

    modal.classList.remove('active');
    document.body.style.overflow = '';
  }

  // -----------------------
  // BACK TO TOP
  // -----------------------

  function initializeBackToTop() {
    const backToTop = elements.backToTop;
    if (!backToTop) return;

    // Show/hide button based on scroll position
    window.addEventListener('scroll', () => {
      if (window.scrollY > 500) {
        backToTop.classList.add('visible');
      } else {
        backToTop.classList.remove('visible');
      }
    });

    // Scroll to top on click
    backToTop.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  // -----------------------
  // PROJECTS VIEW TOGGLE
  // -----------------------

  function initializeProjectsView() {
    const viewButtons = document.querySelectorAll('.view-btn');
    const projectsGrid = elements.projectsGrid;

    if (!viewButtons.length || !projectsGrid) return;

    viewButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        const view = btn.dataset.view;

        // Update active button
        viewButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        // Update grid class
        if (view === 'list') {
          projectsGrid.classList.add('list-view');
        } else {
          projectsGrid.classList.remove('list-view');
        }

        state.projectView = view;
      });
    });
  }

  // -----------------------
  // CV FILTERS
  // -----------------------

  function initializeCVFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');

    if (!filterButtons.length) return;

    filterButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        const filter = btn.dataset.filter;

        // Update active button
        filterButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        // Show/hide sections based on filter
        if (filter === 'education') {
          document.getElementById('work-section')?.style.setProperty('display', 'none');
          document.getElementById('education-section')?.style.setProperty('display', 'block');
        } else if (filter === 'work') {
          document.getElementById('education-section')?.style.setProperty('display', 'none');
          document.getElementById('work-section')?.style.setProperty('display', 'block');
        } else {
          document.getElementById('education-section')?.style.setProperty('display', 'block');
          document.getElementById('work-section')?.style.setProperty('display', 'block');
        }

        state.currentFilter = filter;
      });
    });
  }

  // -----------------------
  // INTERSECTION OBSERVER
  // -----------------------

  function initializeIntersectionObserver() {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    // Observe elements with animation classes
    document.querySelectorAll('.fade-in').forEach(el => {
      observer.observe(el);
    });
  }

  // -----------------------
  // PROJECT CARD CLICK (MODAL)
  // -----------------------

  document.addEventListener('click', (e) => {
    const projectCard = e.target.closest('.project-card');
    if (projectCard && !e.target.closest('.action')) {
      const projectData = {
        title: projectCard.querySelector('h3')?.textContent || 'Project',
        description: projectCard.querySelector('p')?.textContent || '',
        technologies: Array.from(projectCard.querySelectorAll('.tech-tag')).map(tag => tag.textContent)
      };
      openModal(projectData);
    }
  });

  // -----------------------
  // SMOOTH SCROLLING
  // -----------------------

  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (!href || href === '#') return;
      const target = document.querySelector(href);
      if (!target) return;

      e.preventDefault();
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    });
  });

  // -----------------------
  // PARALLAX HERO
  // -----------------------

  const heroSection = document.querySelector('.hero');
  if (heroSection) {
    window.addEventListener('scroll', () => {
      const scrolled = window.pageYOffset;
      const parallaxSpeed = 0.5;
      heroSection.style.transform = `translateY(${scrolled * parallaxSpeed}px)`;
    });
  }

})();