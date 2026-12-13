document.addEventListener('DOMContentLoaded', function () {
  // 1. Mobile Navigation Toggle & Auto-Close Handlers
  const mobileToggle = document.getElementById('mobile-menu-toggle');
  const mobileNav = document.getElementById('mobile-nav');
  if (mobileToggle && mobileNav) {
    mobileToggle.addEventListener('click', function (e) {
      e.stopPropagation();
      mobileNav.classList.toggle('hidden');
    });

    // Auto-close menu when any link inside mobile drawer is clicked
    const mobileNavLinks = mobileNav.querySelectorAll('a');
    mobileNavLinks.forEach(function (link) {
      link.addEventListener('click', function () {
        mobileNav.classList.add('hidden');
      });
    });

    // Close menu when clicking anywhere outside the mobile drawer
    document.addEventListener('click', function (e) {
      if (!mobileNav.classList.contains('hidden')) {
        if (!mobileNav.contains(e.target) && !mobileToggle.contains(e.target)) {
          mobileNav.classList.add('hidden');
        }
      }
    });
  }

  // 2. Blog List Page (Filtering, Searching, Sorting)
  const tagButtons = document.querySelectorAll('.tag-btn');
  const searchInput = document.getElementById('blog-search');
  const sortSelect = document.getElementById('blog-sort');
  const blogGrid = document.getElementById('blog-posts-grid');

  let currentTag = 'All';
  let currentSearch = '';
  let currentSort = 'latest';

  function filterAndRenderPosts() {
    if (!blogGrid || typeof BLOG_POSTS === 'undefined') return;

    let posts = [...BLOG_POSTS];

    // Filter by Tag
    if (currentTag && currentTag !== 'All') {
      posts = posts.filter(
        (p) => p.tag.toLowerCase() === currentTag.toLowerCase()
      );
    }

    // Filter by Search Query
    if (currentSearch) {
      const q = currentSearch.toLowerCase();
      posts = posts.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.summary.toLowerCase().includes(q) ||
          p.tag.toLowerCase().includes(q)
      );
    }

    // Sort Posts
    if (currentSort === 'oldest') {
      posts.sort((a, b) => new Date(a.created_at) - new Date(b.created_at));
    } else if (currentSort === 'title') {
      posts.sort((a, b) => a.title.localeCompare(b.title));
    } else {
      // latest
      posts.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
    }

    renderBlogPosts(posts);
  }

  function renderBlogPosts(posts) {
    if (!blogGrid) return;

    if (!posts || posts.length === 0) {
      blogGrid.innerHTML = `
        <div class="col-span-full py-16 text-center">
          <p class="font-serif text-2xl text-stone-600">No journal entries match your criteria.</p>
          <button id="reset-filter-btn" class="mt-4 btn-secondary">Reset Filters</button>
        </div>
      `;
      const resetBtn = document.getElementById('reset-filter-btn');
      if (resetBtn) {
        resetBtn.addEventListener('click', () => {
          currentTag = 'All';
          currentSearch = '';
          currentSort = 'latest';
          if (searchInput) searchInput.value = '';
          if (sortSelect) sortSelect.value = 'latest';
          tagButtons.forEach((b) => b.classList.remove('active'));
          if (tagButtons[0]) tagButtons[0].classList.add('active');
          filterAndRenderPosts();
        });
      }
      return;
    }

    blogGrid.innerHTML = posts
      .map(
        (post) => `
      <article class="group flex flex-col rounded-md overflow-hidden border-2 border-stone-900 bg-[var(--color-parchment-deep)] hover:shadow-xl transition duration-500">
        <div class="overflow-hidden h-52 relative border-b-2 border-stone-900">
          <img src="${post.img}" alt="${post.title}" loading="lazy" class="h-full w-full object-cover group-hover:scale-110 transition duration-700" />
          <span class="absolute top-3 left-3 rounded-full bg-[var(--color-burgundy)] border border-stone-900 px-3 py-1 text-xs font-serif text-[var(--color-parchment)] shadow font-semibold">
            ${post.tag}
          </span>
        </div>
        <div class="flex flex-1 flex-col p-6">
          <div class="flex items-center gap-3 font-serif text-sm text-stone-900 font-bold">
            <span class="inline-flex items-center gap-1.5">
              <svg class="h-3.5 w-3.5 fill-current text-stone-900" viewBox="0 0 24 24"><path d="M19 4h-1V2h-2v2H8V2H6v2H5c-1.11 0-1.99.9-1.99 2L3 20c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 16H5V10h14v10zm0-12H5V6h14v2z"/></svg>
              ${post.date}
            </span>
            <span>•</span>
            <span class="inline-flex items-center gap-1.5">
              <svg class="h-3.5 w-3.5 fill-current text-stone-900" viewBox="0 0 24 24"><path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z"/></svg>
              ${post.read_time}
            </span>
          </div>
          <h2 class="font-display text-2xl font-bold mt-2 text-[var(--color-ink)] leading-snug">${post.title}</h2>
          <p class="font-serif mt-2 flex-1 text-stone-800 leading-relaxed text-[17px]">${post.summary}</p>
          <div class="mt-6 flex items-center justify-between pt-3 border-t-2 border-stone-900">
            <a href="blog-detail.html?slug=${post.slug}" class="inline-flex items-center gap-2 font-serif italic text-[var(--color-burgundy)] font-bold hover:underline">
              Read more &rarr;
            </a>
            <button class="quick-read-btn text-sm font-serif italic text-stone-900 font-bold hover:text-[var(--color-burgundy)] inline-flex items-center gap-1" data-slug="${post.slug}">
              <svg class="h-3.5 w-3.5 fill-current text-[var(--color-burgundy)]" viewBox="0 0 24 24"><path d="M7 2v11h3v9l7-12h-4l4-8z"/></svg>
              Quick Read
            </button>
          </div>
        </div>
      </article>
    `
      )
      .join('');

    // Attach Quick Read click handlers
    document.querySelectorAll('.quick-read-btn').forEach((btn) => {
      btn.addEventListener('click', function () {
        const slug = this.dataset.slug;
        const post = BLOG_POSTS.find((p) => p.slug === slug);
        if (post) openBlogModal(post);
      });
    });
  }

  // Tag filter listeners
  tagButtons.forEach((btn) => {
    btn.addEventListener('click', function () {
      tagButtons.forEach((b) => b.classList.remove('active'));
      this.classList.add('active');
      currentTag = this.dataset.tag || 'All';
      filterAndRenderPosts();
    });
  });

  // Search input with debounce
  let searchTimeout;
  if (searchInput) {
    searchInput.addEventListener('input', function () {
      clearTimeout(searchTimeout);
      searchTimeout = setTimeout(() => {
        currentSearch = this.value.trim();
        filterAndRenderPosts();
      }, 250);
    });
  }

  // Sort select listener
  if (sortSelect) {
    sortSelect.addEventListener('change', function () {
      currentSort = this.value;
      filterAndRenderPosts();
    });
  }

  // Initialize blog posts grid if present on page
  if (blogGrid) {
    filterAndRenderPosts();
  }

  // 3. Modal Quick Reader Logic
  const modalOverlay = document.getElementById('blog-modal-overlay');
  const modalBody = document.getElementById('blog-modal-body');
  const modalClose = document.getElementById('blog-modal-close');

  function renderContentHtml(content) {
    if (!content) return '';
    if (typeof content === 'object' && content !== null && Array.isArray(content.topics)) {
      return content.topics
        .map(
          (t) => `
        <div class="mb-6">
          <h3 class="font-display text-2xl font-bold text-[var(--color-burgundy)] mb-3">${t.topic}</h3>
          ${(t.subtopics || [])
            .map(
              (s) => `
            <div class="mb-4 bg-[var(--color-parchment-deep)] p-4 rounded border border-[var(--color-gilded)]/30">
              <h4 class="font-display text-lg font-bold text-[var(--color-ink)] mb-1">✦ ${s.title}</h4>
              <p class="font-serif text-base text-stone-800 leading-relaxed">${s.explanation || s.text || ''}</p>
            </div>
          `
            )
            .join('')}
        </div>
      `
        )
        .join('');
    }
    if (Array.isArray(content)) {
      return content
        .map((block) => {
          if (typeof block === 'string')
            return `<p class="font-serif text-lg leading-relaxed text-stone-800 mb-4">${block}</p>`;
          if (block.topic && Array.isArray(block.subtopics)) {
            return `
            <div class="mb-6">
              <h3 class="font-display text-2xl font-bold text-[var(--color-burgundy)] mb-3">${block.topic}</h3>
              ${block.subtopics
                .map(
                  (s) => `
                <div class="mb-4 bg-[var(--color-parchment-deep)] p-4 rounded border border-[var(--color-gilded)]/30">
                  <h4 class="font-display text-lg font-bold text-[var(--color-ink)] mb-1">✦ ${s.title}</h4>
                  <p class="font-serif text-base text-stone-800 leading-relaxed">${s.explanation || s.text || ''}</p>
                </div>
              `
                )
                .join('')}
            </div>
          `;
          }
          if (block.type === 'heading')
            return `<h3 class="font-display text-2xl font-bold text-[var(--color-burgundy)] mt-6 mb-2">${block.text}</h3>`;
          if (block.type === 'paragraph')
            return `<p class="font-serif text-lg leading-relaxed text-stone-800 mb-4">${block.text}</p>`;
          if (block.type === 'quote')
            return `<blockquote class="rounded-md border-l-4 border-[var(--color-gilded)] bg-stone-100 p-4 italic text-stone-800 my-4">“${block.text}”</blockquote>`;
          if (block.type === 'list' && block.items) {
            return `
            <div class="my-4">
              <p class="font-semibold text-stone-900 mb-2 font-serif text-lg">${block.text}</p>
              <ul class="list-disc ml-6 space-y-1 font-serif text-lg text-stone-800">
                ${block.items.map((it) => `<li>${it}</li>`).join('')}
              </ul>
            </div>
          `;
          }
          if (block.heading || block.title)
            return `<h3 class="font-display text-xl font-bold text-[var(--color-burgundy)] mt-4 mb-1">${
              block.heading || block.title
            }</h3><p class="font-serif text-lg leading-relaxed text-stone-800 mb-4">${
              block.text || block.explanation || ''
            }</p>`;
          return '';
        })
        .join('');
    }
    return '';
  }

  function openBlogModal(post) {
    if (!modalOverlay || !modalBody) return;

    let contentHtml = renderContentHtml(post.content);

    modalBody.innerHTML = `
      <div class="mb-6 overflow-hidden rounded-md border border-[var(--color-gilded)]/40 shadow-lg">
        <img src="${post.img}" alt="${post.title}" class="w-full h-64 object-cover" />
      </div>
      <div class="flex items-center gap-3 font-serif text-sm text-[var(--color-burgundy)]">
        <span class="inline-flex items-center gap-1.5 rounded-full bg-[var(--color-burgundy)]/10 px-3 py-1 font-semibold">
          <svg class="h-3.5 w-3.5 fill-current" viewBox="0 0 24 24"><path d="M21.41 11.58l-9-9C12.05 2.22 11.55 2 11 2H4c-1.1 0-2 .9-2 2v7c0 .55.22 1.05.59 1.42l9 9c.36.36.86.58 1.41.58.55 0 1.05-.22 1.41-.59l7-7c.37-.36.59-.86.59-1.41 0-.55-.23-1.06-.59-1.42zM5.5 7C4.67 7 4 6.33 4 5.5S4.67 4 5.5 4 7 4.67 7 5.5 6.33 7 5.5 7z"/></svg>
          ${post.tag}
        </span>
        <span class="inline-flex items-center gap-1.5 text-stone-600">
          <svg class="h-3.5 w-3.5 fill-current text-stone-600" viewBox="0 0 24 24"><path d="M19 4h-1V2h-2v2H8V2H6v2H5c-1.11 0-1.99.9-1.99 2L3 20c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 16H5V10h14v10zm0-12H5V6h14v2z"/></svg>
          ${post.date}
        </span>
        <span class="text-stone-600">•</span>
        <span class="inline-flex items-center gap-1.5 text-stone-600">
          <svg class="h-3.5 w-3.5 fill-current text-stone-600" viewBox="0 0 24 24"><path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z"/></svg>
          ${post.read_time}
        </span>
      </div>
      <h1 class="font-display text-4xl font-bold text-[var(--color-ink)] mt-3 leading-tight">${post.title}</h1>
      <div class="ornate-divider my-4"><span>✦</span></div>
      <p class="font-serif text-xl italic text-stone-600 mb-6">${post.summary}</p>
      <div class="article-body font-serif text-lg leading-relaxed">
        ${contentHtml}
      </div>
    `;

    modalOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  if (modalClose) {
    modalClose.addEventListener('click', function () {
      if (modalOverlay) modalOverlay.classList.remove('active');
      document.body.style.overflow = '';
    });
  }

  if (modalOverlay) {
    modalOverlay.addEventListener('click', function (e) {
      if (e.target === modalOverlay) {
        modalOverlay.classList.remove('active');
        document.body.style.overflow = '';
      }
    });
  }

  // 4. Blog Detail Page Rendering (if on blog-detail.html)
  const detailTitleEl = document.getElementById('detail-post-title');
  if (detailTitleEl && typeof BLOG_POSTS !== 'undefined') {
    const urlParams = new URLSearchParams(window.location.search);
    const slug = urlParams.get('slug') || 'subnetting-without-tears';

    const postIndex = BLOG_POSTS.findIndex((p) => p.slug === slug);
    const post = postIndex !== -1 ? BLOG_POSTS[postIndex] : BLOG_POSTS[0];
    const nextPost = BLOG_POSTS[(postIndex + 1) % BLOG_POSTS.length];

    // Page document title
    document.title = `${post.title} — Jarvis Lameck`;

    // Header elements
    detailTitleEl.textContent = post.title;
    const detailTagEl = document.getElementById('detail-post-tag');
    if (detailTagEl) {
      detailTagEl.innerHTML = `<svg class="h-3.5 w-3.5 fill-current inline mr-1" viewBox="0 0 24 24"><path d="M21.41 11.58l-9-9C12.05 2.22 11.55 2 11 2H4c-1.1 0-2 .9-2 2v7c0 .55.22 1.05.59 1.42l9 9c.36.36.86.58 1.41.58.55 0 1.05-.22 1.41-.59l7-7c.37-.36.59-.86.59-1.41 0-.55-.23-1.06-.59-1.42zM5.5 7C4.67 7 4 6.33 4 5.5S4.67 4 5.5 4 7 4.67 7 5.5 6.33 7 5.5 7z"/></svg>${post.tag}`;
    }
    const detailDateEl = document.getElementById('detail-post-date');
    if (detailDateEl) {
      detailDateEl.innerHTML = `<svg class="h-3.5 w-3.5 fill-current text-stone-600 inline mr-1" viewBox="0 0 24 24"><path d="M19 4h-1V2h-2v2H8V2H6v2H5c-1.11 0-1.99.9-1.99 2L3 20c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 16H5V10h14v10zm0-12H5V6h14v2z"/></svg>${post.date}`;
    }
    const detailReadTimeEl = document.getElementById('detail-post-readtime');
    if (detailReadTimeEl) {
      detailReadTimeEl.innerHTML = `<svg class="h-3.5 w-3.5 fill-current text-stone-600 inline mr-1" viewBox="0 0 24 24"><path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z"/></svg>${post.read_time}`;
    }
    const detailSummaryEl = document.getElementById('detail-post-summary');
    if (detailSummaryEl) detailSummaryEl.textContent = post.summary;
    const detailImgEl = document.getElementById('detail-post-image');
    if (detailImgEl) {
      detailImgEl.src = post.img;
      detailImgEl.alt = post.title;
    }

    // Paged Content Engine
    const wrapper = document.getElementById('reader-pages-wrapper');
    const prevBtn = document.getElementById('prev-page-btn');
    const nextBtn = document.getElementById('next-page-btn');
    const curNumEl = document.getElementById('current-page-num');
    const totNumEl = document.getElementById('total-page-num');
    const fullscreenBtn = document.getElementById('toggle-fullscreen-btn');
    const readerBox = document.getElementById('reader-box');

    function parseContentToPages(data) {
      const pages = [];
      let itemsList = Array.isArray(data) ? data : [data];

      if (itemsList.length <= 4) {
        let html = `<div class="mb-6">`;
        itemsList.forEach((block) => {
          if (typeof block === 'string') {
            html += `<p class="mb-5 text-stone-850 text-lg leading-relaxed">${block}</p>`;
          } else if (block.type === 'heading') {
            html += `<h2 class="font-display text-2xl md:text-3xl font-bold text-[var(--color-burgundy)] mt-6 mb-3">${block.text}</h2>`;
          } else if (block.type === 'paragraph') {
            html += `<p class="mb-5 text-stone-850 text-lg leading-relaxed">${block.text}</p>`;
          } else if (block.type === 'quote') {
            html += `<blockquote class="rounded-md border-l-4 border-[var(--color-gilded)] bg-[var(--color-parchment-deep)] p-5 italic text-stone-900 my-6 shadow-sm">“${block.text}”</blockquote>`;
          } else if (block.type === 'list' && Array.isArray(block.items)) {
            html += `
              <div class="my-5">
                <p class="font-semibold text-stone-900 mb-2 font-serif text-lg">${block.text}</p>
                <ul class="ml-6 list-disc space-y-2 marker:text-[var(--color-burgundy)] text-lg">
                  ${block.items.map((item) => `<li>${item}</li>`).join('')}
                </ul>
              </div>
            `;
          }
        });
        html += `</div>`;
        pages.push(html);
      } else {
        const blocksPerPage = 2;
        const totalPagesCount = Math.ceil(itemsList.length / blocksPerPage);

        for (let i = 0; i < itemsList.length; i += blocksPerPage) {
          const pageIndex = Math.floor(i / blocksPerPage) + 1;
          const pct = Math.round((pageIndex / totalPagesCount) * 100);
          const chunk = itemsList.slice(i, i + blocksPerPage);

          let html = `
            <div class="mb-6">
              <div class="flex items-center justify-between font-serif text-xs font-semibold border-b border-[var(--color-gilded)]/40 pb-2 mb-6 text-[var(--color-burgundy)]">
                <span>PAGE ${pageIndex} OF ${totalPagesCount}</span>
                <span class="text-stone-500">${pct}% READ</span>
              </div>
          `;

          chunk.forEach((block) => {
            if (typeof block === 'string') {
              html += `<p class="mb-5 text-stone-850 text-lg leading-relaxed">${block}</p>`;
            } else if (block.type === 'heading') {
              html += `<h2 class="font-display text-2xl md:text-3xl font-bold text-[var(--color-burgundy)] mt-6 mb-3">${block.text}</h2>`;
            } else if (block.type === 'paragraph') {
              html += `<p class="mb-5 text-stone-850 text-lg leading-relaxed">${block.text}</p>`;
            } else if (block.type === 'quote') {
              html += `<blockquote class="rounded-md border-l-4 border-[var(--color-gilded)] bg-[var(--color-parchment-deep)] p-5 italic text-stone-900 my-6 shadow-sm">“${block.text}”</blockquote>`;
            } else if (block.type === 'list' && Array.isArray(block.items)) {
              html += `
                <div class="my-5">
                  <p class="font-semibold text-stone-900 mb-2 font-serif text-lg">${block.text}</p>
                  <ul class="ml-6 list-disc space-y-2 marker:text-[var(--color-burgundy)] text-lg">
                    ${block.items.map((item) => `<li>${item}</li>`).join('')}
                  </ul>
                </div>
              `;
            }
          });

          html += `</div>`;
          pages.push(html);
        }
      }

      return pages;
    }

    const pagesHtmlList = parseContentToPages(post.content);
    const totalPages = pagesHtmlList.length;
    if (totNumEl) totNumEl.textContent = totalPages;

    let fullWrapperHtml = '';
    pagesHtmlList.forEach((pageHtml, index) => {
      fullWrapperHtml += `
        <div class="reader-page ${index === 0 ? 'active-page' : ''}" data-page="${index + 1}">
          ${pageHtml}
        </div>
      `;
    });

    if (wrapper) wrapper.innerHTML = fullWrapperHtml;

    let currentPage = 1;

    function updateReaderState() {
      document.querySelectorAll('.reader-page').forEach((pageEl) => {
        pageEl.classList.remove('active-page');
        if (parseInt(pageEl.dataset.page) === currentPage) {
          pageEl.classList.add('active-page');
        }
      });

      if (curNumEl) curNumEl.textContent = currentPage;

      if (prevBtn) prevBtn.disabled = currentPage === 1;

      if (nextBtn) {
        if (currentPage < totalPages) {
          nextBtn.innerHTML = `Next Page &rarr;`;
          nextBtn.disabled = false;
        } else {
          nextBtn.innerHTML = `Next Article &rarr;`;
          nextBtn.disabled = false;
        }
      }
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', function () {
        if (currentPage > 1) {
          currentPage--;
          updateReaderState();
          if (readerBox) readerBox.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', function () {
        if (currentPage < totalPages) {
          currentPage++;
          updateReaderState();
          if (readerBox) readerBox.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else if (currentPage === totalPages && nextPost) {
          window.location.href = `blog-detail.html?slug=${nextPost.slug}`;
        }
      });
    }

    document.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight' && currentPage < totalPages) {
        currentPage++;
        updateReaderState();
      } else if (e.key === 'ArrowLeft' && currentPage > 1) {
        currentPage--;
        updateReaderState();
      }
    });

    if (fullscreenBtn && readerBox) {
      fullscreenBtn.addEventListener('click', function () {
        readerBox.classList.toggle('is-fullscreen');
        if (readerBox.classList.contains('is-fullscreen')) {
          fullscreenBtn.innerHTML = `<span>✕</span> Exit Fullscreen`;
          document.body.style.overflow = 'hidden';
        } else {
          fullscreenBtn.innerHTML = `<span>⤢</span> Fullscreen Reader`;
          document.body.style.overflow = '';
        }
      });
    }

    // Set Next Article card info
    const nextPostTitleEl = document.getElementById('next-post-title');
    const nextPostSummaryEl = document.getElementById('next-post-summary');
    const nextPostLinkEl = document.getElementById('next-post-link');

    if (nextPostLinkEl && nextPost) {
      nextPostLinkEl.href = `blog-detail.html?slug=${nextPost.slug}`;
      if (nextPostTitleEl) nextPostTitleEl.textContent = nextPost.title;
      if (nextPostSummaryEl) nextPostSummaryEl.textContent = nextPost.summary;
    }

    updateReaderState();
  }

  // 5. Contact Form Submission (Client-Side)
  const contactForm = document.getElementById('contact-form');
  const formFeedback = document.getElementById('contact-form-feedback');

  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const name = document.getElementById('contact-name')?.value;
      const email = document.getElementById('contact-email')?.value;
      const message = document.getElementById('contact-message')?.value;

      if (!name || !email || !message) {
        if (formFeedback) {
          formFeedback.innerHTML = '<span class="text-rose-400">Please fill in all required fields.</span>';
        }
        return;
      }

      // Save message to localStorage for persistent reference
      try {
        const savedMessages = JSON.parse(localStorage.getItem('contact_messages') || '[]');
        savedMessages.push({ name, email, message, date: new Date().toISOString() });
        localStorage.setItem('contact_messages', JSON.stringify(savedMessages));
      } catch (err) {
        console.error('LocalStorage write error:', err);
      }

      if (formFeedback) {
        formFeedback.innerHTML = `<span class="text-emerald-400">✨ Thank you, ${name}! Your message has been sent successfully.</span>`;
      }
      contactForm.reset();
    });
  }
});
