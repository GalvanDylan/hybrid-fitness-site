/*
 * Hybrid Fitness Website Script
 *
 * This script adds simple interactivity to the page including:
 * - Toggling the mobile navigation menu when the hamburger icon is clicked.
 * - Revealing sections with a fade-in animation as they scroll into view.
 */

document.addEventListener('DOMContentLoaded', () => {
  // Mobile navigation toggle
  const nav = document.querySelector('.navbar');
  const menuToggle = document.querySelector('.menu-toggle');
  const navLinks = document.querySelector('.nav-links');

  menuToggle.addEventListener('click', () => {
    nav.classList.toggle('nav-open');
  });

  // Close mobile menu when a link is clicked
  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      if (nav.classList.contains('nav-open')) {
        nav.classList.remove('nav-open');
      }
    });
  });

  // Intersection Observer for fade-in sections
  const fadeSections = document.querySelectorAll('.fade-section');
  const observerOptions = {
    threshold: 0.1,
  };

  const sectionObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        // Once visible, unobserve to avoid repeated triggers
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  fadeSections.forEach((section) => {
    sectionObserver.observe(section);
  });

  // Intersection Observer for highlighting the active navigation link
  const sections = document.querySelectorAll('section[id], header[id]');
  const navLinkItems = document.querySelectorAll('.nav-links a');

  const navHighlightObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const id = entry.target.getAttribute('id');
        // Find the corresponding nav link
        const navItem = document.querySelector(
          `.nav-links a[href="#${id}"]`
        );
        if (navItem) {
          if (entry.isIntersecting) {
            navItem.classList.add('active');
          } else {
            navItem.classList.remove('active');
          }
        }
      });
    },
    {
      // Trigger when 50% of the section is visible
      threshold: 0.5,
    }
  );

  sections.forEach((section) => {
    navHighlightObserver.observe(section);
  });
});