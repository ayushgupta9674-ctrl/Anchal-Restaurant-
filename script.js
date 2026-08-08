/* ============================================
   ANCHAL RESTAURANT — Menu Script
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  // --- DOM references ---
  const stickyBar     = document.getElementById('stickyBar');
  const searchInput   = document.getElementById('searchInput');
  const searchClear   = document.getElementById('searchClear');
  const categoryTabs  = document.getElementById('categoryTabs');
  const menuContainer = document.getElementById('menuContainer');
  const noResults     = document.getElementById('noResults');
  const noResultsTerm = document.getElementById('noResultsTerm');
  const backToTop     = document.getElementById('backToTop');
  const sections      = document.querySelectorAll('.menu-section');
  const tabs          = document.querySelectorAll('.tab');
  const allCards       = document.querySelectorAll('.menu-card');

  // --- Populate section item counts ---
  sections.forEach(section => {
    const count = section.querySelectorAll('.menu-card').length;
    const badge = section.querySelector('.section-count');
    if (badge) badge.textContent = `${count} items`;
  });

  // --- Sticky bar shadow on scroll ---
  const onScroll = () => {
    stickyBar.classList.toggle('scrolled', window.scrollY > 10);

    // Back-to-top visibility
    backToTop.classList.toggle('visible', window.scrollY > 400);

    // Active tab based on scroll position
    if (!searchInput.value.trim()) {
      updateActiveTab();
    }
  };

  window.addEventListener('scroll', onScroll, { passive: true });

  // --- Update active tab based on scroll position ---
  function updateActiveTab() {
    let current = '';
    sections.forEach(section => {
      const top = section.getBoundingClientRect().top;
      if (top <= 160) {
        current = section.id;
      }
    });
    if (current) {
      tabs.forEach(tab => {
        tab.classList.toggle('active', tab.dataset.target === current);
      });
      // Scroll the active tab into view within the tabs container
      const activeTab = categoryTabs.querySelector('.tab.active');
      if (activeTab) {
        activeTab.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
      }
    }
  }

  // --- Category tab click ---
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      // Clear search
      searchInput.value = '';
      searchClear.classList.add('hidden');
      resetSearch();

      // Scroll to section
      const target = document.getElementById(tab.dataset.target);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }

      // Update active state
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
    });
  });

  // --- Search functionality ---
  let searchTimeout;

  searchInput.addEventListener('input', () => {
    clearTimeout(searchTimeout);
    searchTimeout = setTimeout(performSearch, 150);

    // Toggle clear button
    searchClear.classList.toggle('hidden', !searchInput.value.trim());
  });

  searchClear.addEventListener('click', () => {
    searchInput.value = '';
    searchClear.classList.add('hidden');
    resetSearch();
    searchInput.focus();
  });

  function performSearch() {
    const query = searchInput.value.trim().toLowerCase();

    if (!query) {
      resetSearch();
      return;
    }

    let matchCount = 0;

    allCards.forEach(card => {
      const name = (card.dataset.name || '').toLowerCase();
      const matches = name.includes(query);
      card.classList.toggle('search-hidden', !matches);
      card.classList.toggle('search-match', matches);
      if (matches) matchCount++;
    });

    // Show / hide sections based on whether they have visible cards
    sections.forEach(section => {
      const visibleCards = section.querySelectorAll('.menu-card:not(.search-hidden)');
      section.classList.toggle('hidden', visibleCards.length === 0);
      // Ensure visible sections are animated in
      if (visibleCards.length > 0) {
        section.classList.add('visible');
      }
    });

    // No results
    if (matchCount === 0) {
      noResults.classList.remove('hidden');
      noResultsTerm.textContent = searchInput.value.trim();
    } else {
      noResults.classList.add('hidden');
    }
  }

  function resetSearch() {
    allCards.forEach(card => {
      card.classList.remove('search-hidden', 'search-match');
    });
    sections.forEach(section => {
      section.classList.remove('hidden');
    });
    noResults.classList.add('hidden');
  }

  // --- Back to top ---
  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // --- Section fade-in on scroll (Intersection Observer) ---
  const observerOptions = {
    threshold: 0.08,
    rootMargin: '0px 0px -40px 0px'
  };

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, observerOptions);

  sections.forEach(section => sectionObserver.observe(section));

  // --- Initial scroll state ---
  onScroll();
});
