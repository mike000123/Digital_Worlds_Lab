/* Informational Systems Lab — fills the pages with the text in content/*.json.
   The content is edited in the Pages CMS admin panel (app.pagescms.org); this file rarely needs changing.
   After rendering it loads script.js (menus, carousel, filters). */
(function () {
  'use strict';

  var FILES = ['site', 'home', 'research', 'people', 'projects', 'publications', 'news', 'pages'];
  var C = {};

  // Preview mode (used by the /admin page): unsaved changes are passed in through sessionStorage.
  var PREVIEW = null;
  if (/[?&]preview=1/.test(location.search)) {
    try { PREVIEW = JSON.parse(sessionStorage.getItem('cms-preview') || 'null'); } catch (e) {}
    PREVIEW = PREVIEW || { files: {}, images: {} };
    document.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('a[href]');
      if (!a) return;
      var h = a.getAttribute('href');
      if (/^(https?:|mailto:|#)/i.test(h)) return;
      e.preventDefault();
      var parts = h.split('#');
      location.href = (parts[0] || location.pathname.split('/').pop()) + '?preview=1' + (parts[1] ? '#' + parts[1] : '');
    });
  }

  /* ---------- helpers ---------- */
  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  // Plain text with light formatting: *italic*, web addresses become links.
  function inline(s) {
    return esc(s)
      .replace(/\*([^*\n]+)\*/g, '<em>$1</em>')
      .replace(/(^|[\s(])(https?:\/\/[^\s<)]+)/g, '$1<a class="text-link" href="$2" target="_blank" rel="noopener noreferrer">$2</a>');
  }
  // A text field: an empty line starts a new paragraph.
  function paras(s, cls) {
    return String(s || '').split(/\n\s*\n/).map(function (p) { return p.trim(); }).filter(Boolean)
      .map(function (p) { return '<p' + (cls ? ' class="' + cls + '"' : '') + '>' + inline(p).replace(/\n/g, '<br>') + '</p>'; }).join('');
  }
  // Image paths saved as "/uploads/x.jpg" also work when the site lives in a sub-folder.
  function src(p) { if (PREVIEW && PREVIEW.images && PREVIEW.images[p]) return PREVIEW.images[p]; return esc(String(p || '').replace(/^\/+/, '')); }
  function slug(s) { return String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }
  function link(url, label, cls) {
    if (!url) return '';
    var ext = /^https?:/i.test(url);
    return '<a class="' + (cls || 'text-link') + '" href="' + esc(url) + '"' + (ext ? ' target="_blank" rel="noopener noreferrer"' : '') + '>' + esc(label || url) + '</a>';
  }
  function get(path) {
    return path.split('.').reduce(function (o, k) { return o == null ? undefined : o[k]; }, C);
  }
  function list(v) { return Array.isArray(v) ? v : []; }
  var MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  function niceDate(d) {
    var m = /^(\d{4})-(\d{2})-(\d{2})/.exec(d || '');
    return m ? (+m[3]) + ' ' + MONTHS[+m[2] - 1] + ' ' + m[1] : esc(d);
  }
  var PEOPLE_GROUPS = [
    ['management', 'management.html'], ['phd_students', 'phd-students.html'],
    ['staff', 'staff-researchers.html'], ['visiting_scholars', 'visiting-scholars.html']
  ];
  function pid(p) { return p.id ? slug(p.id) : slug(String(p.name || '').split(' ')[0]); }

  /* ---------- list renderers (same markup as the original pages) ---------- */
  function profile(p) {
    return '<article class="student-profile" id="' + esc(pid(p)) + '">' +
      (p.photo ? '<img src="' + src(p.photo) + '" alt="' + esc(p.name) + '" loading="lazy">' : '<span></span>') +
      '<div><h2>' + esc(p.name) + '</h2>' + (p.role ? '<p class="profile-role">' + esc(p.role) + '</p>' : '') +
      paras(p.bio) +
      ((p.email || p.profile_url) ? '<p>' + [p.email ? link('mailto:' + p.email, p.email) : '', link(p.profile_url, 'Profile')].filter(Boolean).join(' · ') + '</p>' : '') +
      '</div></article>';
  }
  function profiles(key) {
    var items = list(get('people.' + key));
    return items.length ? '<div class="student-profiles">' + items.map(profile).join('') + '</div>' : '';
  }

  var R = {
    'research-areas': function () {
      return list(C.research.areas).map(function (a) {
        return '<article><span class="icon" aria-hidden="true">' + esc(a.icon || '✧') + '</span><h3>' + esc(a.title) + '</h3>' +
          '<p class="research-question">' + esc(a.question) + '</p>' + paras(a.description) +
          (list(a.topics).length ? '<p class="topics">Topics: ' + a.topics.map(esc).join(' · ') + '</p>' : '') + '</article>';
      }).join('');
    },

    'home-people': function () {
      var out = '';
      PEOPLE_GROUPS.forEach(function (g) {
        list(C.people[g[0]]).forEach(function (p) {
          if (!p.show_on_home) return;
          out += '<a class="person-tile" href="' + g[1] + '#' + esc(pid(p)) + '" aria-label="View ' + esc(p.name) + ' profile">' +
            (p.photo ? '<img src="' + src(p.photo) + '" alt="" loading="lazy">' : '') +
            '<span class="person-caption"><strong>' + esc(p.name) + '</strong><span>' + esc(p.role) + '</span></span></a>';
        });
      });
      return out;
    },

    'management': function () {
      return list(C.people.management).map(function (m) {
        var affs = list(m.affiliations);
        return '<article class="management-profile" id="' + esc(pid(m)) + '"><div class="management-aside">' +
          (m.photo ? '<img class="management-photo" src="' + src(m.photo) + '" alt="' + esc(m.name) + '" loading="lazy">' : '') +
          (m.email ? '<p>' + link('mailto:' + m.email, m.email) + '</p>' : '') +
          (m.profile_url ? '<p>' + link(m.profile_url, 'University profile', 'button') + '</p>' : '') +
          '</div><div><p class="eyebrow blue">Management</p><h2>' + esc(m.name) + '</h2>' +
          (m.role ? '<p class="profile-role">' + esc(m.role) + '</p>' : '') +
          (m.bio ? paras(m.bio) : '') +
          (m.interests ? '<div class="research-interests"><h3>Research Interests</h3><p>' + esc(m.interests) + '</p></div>' : '') +
          (affs.length ? '<section class="affiliations"><h3>Affiliations &amp; Professional Activities</h3><div class="affiliations-grid">' +
            affs.map(function (a) {
              return '<article class="affiliation-card"><div class="affiliation-art' + (a.dark_background ? ' affiliation-art-dark' : '') + '">' +
                (a.logo ? '<img src="' + src(a.logo) + '" alt="' + esc(a.name) + '">' : '') + '</div>' +
                '<p><strong>' + esc(a.name) + '</strong><br>' + esc(a.role) + '</p></article>';
            }).join('') + '</div></section>' : '') +
          '</div></article>';
      }).join('');
    },

    'phd-students': function () { return profiles('phd_students'); },
    'staff': function () { return profiles('staff'); },
    'visiting-scholars': function () { return profiles('visiting_scholars'); },

    'projects': function () {
      return list(C.projects.projects).map(function (p) {
        var id = esc(p.id ? slug(p.id) : slug(p.name));
        var visual = p.card_colour === 'purple' ? 'rigmeta-visual' : 'agora-visual';
        return '<article class="portfolio-card" id="' + id + '" data-category="' + esc(p.category || 'running-projects') + '">' +
          '<div class="portfolio-visual ' + visual + '" aria-hidden="true"><span>' + esc(p.name) + '</span></div>' +
          '<div class="portfolio-card-content">' + (p.label ? '<p class="eyebrow blue">' + esc(p.label) + '</p>' : '') +
          '<h3>' + esc(p.name) + '</h3><p>' + esc(p.subtitle) + '</p>' +
          ((p.details || p.link_url) ? '<details><summary>Project details</summary>' + paras(p.details) + link(p.link_url, p.link_label) + '</details>' : '') +
          (p.logo ? '<div class="portfolio-brand"><img src="' + src(p.logo) + '" alt="' + esc(p.name) + ' project logo"></div>' : '') +
          '</div></article>';
      }).join('');
    },

    'news-filters': function () {
      var seen = {}, cats = [];
      list(C.news.posts).forEach(function (n) { var k = slug(n.category); if (k && !seen[k]) { seen[k] = 1; cats.push([k, n.category]); } });
      return '<button type="button" data-news-filter="all" aria-pressed="true">All Posts</button>' +
        cats.map(function (c) { return '<button type="button" data-news-filter="' + esc(c[0]) + '" aria-pressed="false">' + esc(c[1]) + '</button>'; }).join('');
    },

    'news': function () {
      return list(C.news.posts).slice().sort(function (a, b) { return String(b.date).localeCompare(String(a.date)); }).map(function (n) {
        return '<article class="news-card" data-news-category="' + esc(slug(n.category)) + '"><div class="news-visual" aria-hidden="true"><span>' +
          esc(String(n.category || '').toUpperCase().replace(/ AND /g, ' & ')) + '</span></div><div class="news-content">' +
          (n.category ? '<p class="eyebrow blue">' + esc(n.category) + '</p>' : '') + '<h3>' + esc(n.title) + '</h3>' +
          (n.date ? '<time datetime="' + esc(n.date) + '">' + niceDate(n.date) + '</time>' : '') +
          paras(n.summary) + link(n.link_url, n.link_label || 'Read more') + '</div></article>';
      }).join('');
    }
  };
  ['academic_articles', 'book_chapters', 'reports', 'conference_papers'].forEach(function (k) {
    R['publications-' + k] = function () {
      return list(C.publications[k]).map(function (p) {
        return '<li>' + inline(p.citation) + (p.link_url ? ' ' + link(p.link_url, p.link_label || 'View publication') : '') + '</li>';
      }).join('');
    };
  });

  /* ---------- apply ---------- */
  function apply() {
    // Single text values: data-cms="home.hero_copy"
    document.querySelectorAll('[data-cms]').forEach(function (el) {
      var v = get(el.getAttribute('data-cms'));
      if (typeof v === 'string') el.innerHTML = inline(v).replace(/\n\s*\n/g, '<br><br>').replace(/\n/g, '<br>');
    });
    // Free text blocks: data-cms-paras="pages.internships.text"
    document.querySelectorAll('[data-cms-paras]').forEach(function (el) {
      var v = get(el.getAttribute('data-cms-paras'));
      if (typeof v === 'string' && v.trim()) el.innerHTML = paras(v);
    });
    // Lists: data-cms-list="projects"
    document.querySelectorAll('[data-cms-list]').forEach(function (el) {
      var r = R[el.getAttribute('data-cms-list')];
      if (r) el.innerHTML = r();
    });
    // Contact email links
    var email = C.site.email;
    if (email) document.querySelectorAll('a[data-cms-email]').forEach(function (a) {
      a.href = 'mailto:' + email;
      if (a.getAttribute('data-cms-email') === 'text') a.textContent = email;
    });
    // Social links: become real links once a URL is filled in
    document.querySelectorAll('[data-cms-social]').forEach(function (el) {
      var url = C.site[el.getAttribute('data-cms-social') + '_url'];
      if (!url) return;
      var a = document.createElement('a');
      a.className = el.className; a.href = url; a.target = '_blank'; a.rel = 'noopener noreferrer';
      a.setAttribute('aria-label', el.getAttribute('data-cms-social') === 'youtube' ? 'YouTube' : 'Facebook');
      a.innerHTML = el.innerHTML;
      el.parentNode.replaceChild(a, el);
    });
  }

  var started = false;
  function finish() {
    if (started) return; started = true;
    document.documentElement.classList.remove('cms-loading');
    var s = document.createElement('script');
    s.src = 'script.js';
    document.body.appendChild(s);
    if (location.hash) {
      var t = document.getElementById(location.hash.slice(1));
      if (t) setTimeout(function () { t.scrollIntoView(); }, 0);
    }
  }
  // Never keep the page hidden for long: show the built-in text if content is slow.
  setTimeout(finish, 2500);

  Promise.all(FILES.map(function (f) {
    if (PREVIEW && PREVIEW.files && PREVIEW.files[f]) { C[f] = PREVIEW.files[f]; return Promise.resolve(); }
    return fetch('content/' + f + '.json', { cache: 'no-cache' }).then(function (r) {
      if (!r.ok) throw new Error(f + '.json ' + r.status);
      return r.json();
    }).then(function (d) { C[f] = d; });
  })).then(function () {
    if (!started) apply();
    finish();
  }).catch(function (e) {
    console.error('Content could not be loaded:', e);
    finish();
  });
})();
