/* Kharis Essentials and Interiors: site behaviour (menu, project grid, lightbox). No libraries. */
(function () {
  // year in footer
  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();

  // mobile menu
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('site-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    nav.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { nav.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false'); });
    });
  }

  // project grid from assets/js/projects.js
  var grid = document.getElementById('project-grid');
  var list = window.PROJECTS || [];
  list.forEach(function (p) {
    var fig = document.createElement('figure');
    fig.className = 'project' + (p.full ? ' full' : (p.wide ? ' wide' : ''));
    if (p.image) {
      var img = document.createElement('img');
      img.src = 'assets/img/projects/' + p.image;
      img.alt = p.alt || (p.title + ' interior design' + (p.category ? ', ' + p.category.toLowerCase() : '') + ' by Kharis Essentials and Interiors');
      img.loading = 'lazy';
      img.decoding = 'async';
      fig.appendChild(img);
      var cap = document.createElement('figcaption');
      cap.innerHTML = '<b></b><span></span>';
      cap.querySelector('b').textContent = p.title;
      cap.querySelector('span').textContent = p.category || '';
      fig.appendChild(cap);
      fig.addEventListener('click', function () { openLightbox(img.src, p.title); });
    } else {
      fig.classList.add('empty');
      fig.innerHTML = '<div>Project photo<small>Add a photo in assets/js/projects.js</small></div>';
    }
    grid.appendChild(fig);
  });

  // lightbox
  var lb = document.getElementById('lightbox');
  var lbImg = document.getElementById('lb-img');
  var lbCap = document.getElementById('lb-cap');
  function openLightbox(src, title) {
    lbImg.src = src; lbImg.alt = title; lbCap.textContent = title;
    lb.hidden = false; document.body.style.overflow = 'hidden';
  }
  function closeLightbox() { lb.hidden = true; lbImg.src = ''; document.body.style.overflow = ''; }
  lb.addEventListener('click', function (e) { if (e.target === lb || e.target.classList.contains('lb-close')) closeLightbox(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !lb.hidden) closeLightbox(); });
})();
