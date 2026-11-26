/**
 * Team Ghazouani - Site Officiel
 * Coach Ahmed Ghazouani | Kickboxing & Muay Thai
 * 100% Français - Logique & Interactions
 */

document.addEventListener('DOMContentLoaded', () => {
  const COACH_PHONE = '21624294015';

  // 1. Menu Mobile
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileMenu = document.getElementById('mobileMenu');
  const mobileMenuClose = document.getElementById('mobileMenuClose');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link');

  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
      mobileMenu.classList.remove('hidden');
      setTimeout(() => mobileMenu.classList.add('opacity-100'), 10);
      document.body.style.overflow = 'hidden';
    });

    const closeMobileMenu = () => {
      mobileMenu.classList.remove('opacity-100');
      setTimeout(() => mobileMenu.classList.add('hidden'), 250);
      document.body.style.overflow = 'auto';
    };

    if (mobileMenuClose) {
      mobileMenuClose.addEventListener('click', closeMobileMenu);
    }

    mobileLinks.forEach(link => {
      link.addEventListener('click', closeMobileMenu);
    });
  }

  // 2. Navbar avec flou et fond sombre lors du scroll
  const mainNavbar = document.getElementById('mainNavbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      mainNavbar.classList.add('bg-black/95', 'shadow-2xl', 'border-b', 'border-red-900/30');
      mainNavbar.classList.remove('bg-black/75');
    } else {
      mainNavbar.classList.remove('bg-black/95', 'shadow-2xl', 'border-b', 'border-red-900/30');
      mainNavbar.classList.add('bg-black/75');
    }
  });

  // 3. Sélecteur de taille Maillot & Générateur de commande WhatsApp
  let selectedSize = 'L';
  const sizeButtons = document.querySelectorAll('.size-btn');
  const orderTshirtBtn = document.getElementById('orderTshirtBtn');
  const currentSizeDisplay = document.getElementById('currentSelectedSize');

  const updateTshirtLink = (size) => {
    selectedSize = size;
    if (currentSizeDisplay) currentSizeDisplay.textContent = size;
    const msg = `Bonjour Coach Ahmed 🔥, je souhaite commander le Maillot Officiel Team Ghazouani en taille [ ${size} ]. Pouvez-vous me confirmer la disponibilité et le tarif ? Merci !`;
    if (orderTshirtBtn) {
      orderTshirtBtn.href = `https://wa.me/${COACH_PHONE}?text=${encodeURIComponent(msg)}`;
    }
  };

  sizeButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      sizeButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const size = btn.getAttribute('data-size');
      updateTshirtLink(size);
    });
  });

  updateTshirtLink('L');

  // 4. Filtrage Galerie par Catégorie
  const filterBtns = document.querySelectorAll('.gallery-filter-btn');
  const galleryItems = document.querySelectorAll('.gallery-item');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => {
        b.classList.remove('bg-red-600', 'text-white', 'border-red-500');
        b.classList.add('bg-zinc-900', 'text-zinc-400', 'border-zinc-800');
      });
      btn.classList.remove('bg-zinc-900', 'text-zinc-400', 'border-zinc-800');
      btn.classList.add('bg-red-600', 'text-white', 'border-red-500');

      const filterValue = btn.getAttribute('data-filter');

      galleryItems.forEach(item => {
        const itemCategory = item.getAttribute('data-category');
        if (filterValue === 'all' || itemCategory === filterValue) {
          item.style.display = 'block';
        } else {
          item.style.display = 'none';
        }
      });
    });
  });

  // 5. Lightbox pour agrandir les photos
  const imageModal = document.getElementById('imageModal');
  const modalImg = document.getElementById('modalImg');
  const modalCaption = document.getElementById('modalCaption');
  const closeModalBtn = document.getElementById('closeModalBtn');

  const openLightbox = (src, caption) => {
    if (!imageModal || !modalImg) return;
    modalImg.src = src;
    if (modalCaption) modalCaption.textContent = caption || 'Team Ghazouani';
    imageModal.classList.add('active');
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    if (!imageModal) return;
    imageModal.classList.remove('active');
    document.body.style.overflow = 'auto';
  };

  document.querySelectorAll('.open-lightbox').forEach(el => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      const src = el.getAttribute('data-src') || el.querySelector('img')?.src;
      const caption = el.getAttribute('data-caption') || el.querySelector('img')?.alt;
      if (src) openLightbox(src, caption);
    });
  });

  if (closeModalBtn) closeModalBtn.addEventListener('click', closeLightbox);
  if (imageModal) {
    imageModal.addEventListener('click', (e) => {
      if (e.target === imageModal) closeLightbox();
    });
  }

  // 6. Lecteur Vidéo Popup (Modale)
  const videoModal = document.getElementById('videoModal');
  const modalVideoPlayer = document.getElementById('modalVideoPlayer');
  const closeVideoModalBtn = document.getElementById('closeVideoModalBtn');

  window.openVideoModal = (videoSrc, title) => {
    if (!videoModal || !modalVideoPlayer) return;
    modalVideoPlayer.src = videoSrc;
    const titleEl = document.getElementById('videoModalTitle');
    if (titleEl) titleEl.textContent = title || 'Entraînement Team Ghazouani';
    videoModal.classList.add('active');
    modalVideoPlayer.play();
    document.body.style.overflow = 'hidden';
  };

  const closeVideoModal = () => {
    if (!videoModal || !modalVideoPlayer) return;
    modalVideoPlayer.pause();
    modalVideoPlayer.src = '';
    videoModal.classList.remove('active');
    document.body.style.overflow = 'auto';
  };

  if (closeVideoModalBtn) closeVideoModalBtn.addEventListener('click', closeVideoModal);
  if (videoModal) {
    videoModal.addEventListener('click', (e) => {
      if (e.target === videoModal) closeVideoModal();
    });
  }

  // Touche Échap pour fermer les fenêtres modales
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeLightbox();
      closeVideoModal();
    }
  });

  // 7. Formulaire Express WhatsApp 100% en Français
  const quickContactForm = document.getElementById('quickContactForm');
  if (quickContactForm) {
    quickContactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('formName')?.value || 'Client';
      const category = document.getElementById('formCategory')?.value || 'Information Générale';
      const userMsg = document.getElementById('formMessage')?.value || '';

      const fullMessage = `Bonjour Coach Ahmed 🔥,\nNom & Prénom : ${name}\nProgramme souhaité : ${category}\nMessage : ${userMsg}\n\nPouvez-vous m'indiquer la démarche pour débuter ? Merci !`;
      const url = `https://wa.me/${COACH_PHONE}?text=${encodeURIComponent(fullMessage)}`;
      window.open(url, '_blank');
    });
  }
});
