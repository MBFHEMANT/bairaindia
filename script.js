const WHATSAPP_BASE = 'https://wa.me/918384879754';
    const packs = {
      single: { title: 'Single Bottle', pack: '1 × 120 ml', price: '₹299', message: 'Hi BAIRA! I would like to order 1x BAIRA Hair Oil (120 ml) for ₹299 with Free Pan-India Delivery.' },
      combo: { title: 'Combo Pack', pack: '2 × 120 ml Bottles', price: '₹500', message: 'Hi BAIRA! I would like to order the Combo Pack (2 x 120 ml BAIRA Hair Oil) for ₹500 with Free Pan-India Delivery.' }
    };
    const modal = document.getElementById('productModal');
    let selectedPack = 'single';
    function orderOnWhatsApp(packKey) {
      const item = packs[packKey];
      if (!item) return;
      window.open(`${WHATSAPP_BASE}?text=${encodeURIComponent(item.message)}`, '_blank', 'noopener,noreferrer');
    }
    function openDetails(packKey) {
      const item = packs[packKey];
      if (!item) return;
      selectedPack = packKey;
      document.getElementById('modalTitle').textContent = item.title;
      document.getElementById('modalPack').textContent = item.pack;
      document.getElementById('modalPrice').textContent = item.price;
      modal.classList.add('open');
      document.body.classList.add('no-scroll');
      document.getElementById('modalClose').focus();
    }
    function closeDetails() { modal.classList.remove('open'); document.body.classList.remove('no-scroll'); }
    document.querySelectorAll('.details-btn').forEach(btn => btn.addEventListener('click', () => openDetails(btn.dataset.pack)));
    document.querySelectorAll('.order-btn').forEach(btn => btn.addEventListener('click', () => orderOnWhatsApp(btn.dataset.pack)));
    document.getElementById('modalOrder').addEventListener('click', () => orderOnWhatsApp(selectedPack));
    document.getElementById('modalClose').addEventListener('click', closeDetails);
    modal.addEventListener('click', event => { if (event.target === modal) closeDetails(); });
    document.addEventListener('keydown', event => { if (event.key === 'Escape' && modal.classList.contains('open')) closeDetails(); });
    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.getElementById('navLinks');
    menuToggle.addEventListener('click', () => { const open = navLinks.classList.toggle('show'); menuToggle.setAttribute('aria-expanded', String(open)); menuToggle.textContent = open ? '×' : '☰'; });
    navLinks.querySelectorAll('a').forEach(link => link.addEventListener('click', () => { navLinks.classList.remove('show'); menuToggle.setAttribute('aria-expanded','false'); menuToggle.textContent = '☰'; }));
    document.getElementById('year').textContent = new Date().getFullYear();
