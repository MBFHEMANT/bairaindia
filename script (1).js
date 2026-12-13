(() => {
      const modal = document.getElementById('productModal');
      const closeButton = modal.querySelector('.modal-close');
      const modalTitle = document.getElementById('modalTitle');
      const modalPrice = document.getElementById('modalPrice');
      const modalOrder = document.getElementById('modalOrder');
      const products = {
        single: {
          title: 'Single Bottle · 120 ml',
          price: '₹299',
          url: 'https://wa.me/918384879754?text=Hello%20BAIRA%2C%20I%27d%20like%20to%20order%20one%20120%20ml%20bottle%20for%20%E2%82%B9299.'
        },
        combo: {
          title: 'Combo Pack · 2 × 120 ml',
          price: '₹500',
          url: 'https://wa.me/918384879754?text=Hello%20BAIRA%2C%20I%27d%20like%20to%20order%20the%202%20x%20120%20ml%20combo%20pack%20for%20%E2%82%B9500.'
        }
      };
      let lastFocus = null;
      function openModal(key) {
        const item = products[key] || products.single;
        lastFocus = document.activeElement;
        modalTitle.textContent = item.title;
        modalPrice.textContent = item.price;
        modalOrder.href = item.url;
        modal.classList.add('open');
        modal.setAttribute('aria-hidden', 'false');
        document.body.classList.add('modal-open');
        closeButton.focus();
      }
      function closeModal() {
        modal.classList.remove('open');
        modal.setAttribute('aria-hidden', 'true');
        document.body.classList.remove('modal-open');
        if (lastFocus && typeof lastFocus.focus === 'function') lastFocus.focus();
      }
      document.querySelectorAll('[data-open-product]').forEach(el => {
        const activate = () => openModal(el.getAttribute('data-open-product'));
        el.addEventListener('click', activate);
        el.addEventListener('keydown', event => {
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            activate();
          }
        });
      });
      closeButton.addEventListener('click', closeModal);
      modal.addEventListener('click', event => {
        if (event.target === modal) closeModal();
      });
      document.addEventListener('keydown', event => {
        if (event.key === 'Escape' && modal.classList.contains('open')) closeModal();
      });
      document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener('click', event => {
          const target = document.querySelector(link.getAttribute('href'));
          if (target) {
            event.preventDefault();
            target.scrollIntoView({behavior: 'smooth', block: 'start'});
          }
        });
      });
    })();
