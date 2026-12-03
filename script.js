/**
 * ============================================================================
 * SCRIPT UTAMA WEBSITE UKM PENCAK SILAT UNIVERSITAS SEMARANG (USM)
 * ============================================================================
 * Merender seluruh konten dari data.js (UKM_DATA), membangun orbit Astrolabe
 * Luxury IPSI + Perguruan melayang, mengatur Studio 3D Pendekar IPSI,
 * serta menjalankan koreografi animasi Luxury dengan GSAP & ScrollTrigger.
 * Dilindungi dengan IIFE "use strict", sanitasi XSS/URL, & handler terkunci.
 */
(function () {
  "use strict";

  function escapeHtml(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function sanitizeUrl(urlStr) {
    const raw = String(urlStr == null ? "" : urlStr).trim();
    if (!raw || raw === "#") return "#";
    if (raw.startsWith("#")) return raw;
    if (/^https?:\/\//i.test(raw)) return raw;
    if (/^\/?(?:assets\/)[a-zA-Z0-9._\-\/]+$/.test(raw)) return raw;
    return "#";
  }

  function isPlaceholderText(val) {
    const s = String(val == null ? "" : val).trim();
    return (
      !s ||
      /^\[[\s\S]*\]$/.test(s) ||
      /\[(?:isi|nama|tahun|biaya|testimoni|judul|link|url|prodi|angkatan|placeholder)[^\]]*\]/i.test(s)
    );
  }

  function defineLockedHandler(name, fn) {
    try {
      Object.defineProperty(window, name, {
        value: fn,
        writable: false,
        configurable: false
      });
    } catch (_) {
      window[name] = fn;
    }
  }

  function resolvePath(pathStr) {
    if (!pathStr) return "";
    const cleaned = String(pathStr).trim();
    if (cleaned.includes("..") || /^javascript:/i.test(cleaned)) return "";
    return cleaned.startsWith("/") ? cleaned.slice(1) : cleaned;
  }

  // Fallback elegan saat file gambar logo belum tersedia di /assets/logos/
  defineLockedHandler("handleLogoError", function (imgEl, fallbackName, isIpsi) {
    const parent = imgEl.parentElement;
    if (!parent) return;
    if (isIpsi) {
      parent.innerHTML = `
        <div class="ipsi-crest-seal">
          <span class="ipsi-fallback-kicker">PUSAT NAUNGAN</span>
          <span class="ipsi-fallback-title">IPSI</span>
          <span class="ipsi-fallback-rule"></span>
          <span class="ipsi-fallback-sub">USM SEMARANG</span>
        </div>
      `;
    } else {
      parent.innerHTML = `<span class="circle-placeholder-text">${escapeHtml(fallbackName)}</span>`;
    }
  });

// Membungkus kata-kata headline Hero agar bisa dianimasikan secara luxury per kata
function buildLuxuryHeadlineWords(headlineText) {
  const words = headlineText.trim().split(/\s+/);
  // Dua kata terakhir diberi gaya serif italic luxury
  const splitIdx = Math.max(1, words.length - 2);
  const firstPart = words.slice(0, splitIdx);
  const italicPart = words.slice(splitIdx);

  const normalHtml = firstPart
    .map((w) => `<span class="hero-word-mask"><span class="hero-word-inner">${w}</span></span>`)
    .join(" ");

  const italicHtml = `<span class="serif-luxury-italic">${italicPart
    .map((w) => `<span class="hero-word-mask"><span class="hero-word-inner">${w}</span></span>`)
    .join(" ")}</span>`;

  return `${normalHtml} ${italicHtml}`;
}

function renderPage() {
  const d = UKM_DATA;

  // 1. Navbar & Hero Copy
  document.getElementById("navLogo").src = resolvePath(d.identity.ukmLogo);
  document.getElementById("footerLogo").src = resolvePath(d.identity.ukmLogo);
  document.getElementById("navUkmName").textContent = d.identity.ukmName;
  document.getElementById("navUnivName").textContent = d.identity.university;
  document.getElementById("footerUkmName").textContent = d.identity.ukmName;
  document.getElementById("footerUnivName").textContent = d.identity.university;

  document.getElementById("heroEyebrow").textContent = d.identity.heroEyebrow;
  document.getElementById("heroHeadline").innerHTML = buildLuxuryHeadlineWords(d.identity.heroHeadline);
  document.getElementById("heroSubtext").textContent = d.identity.heroSubtext;
  document.getElementById("heroPrimaryBtn").textContent = d.identity.primaryCtaText;
  document.getElementById("heroSecondaryBtn").textContent = d.identity.secondaryCtaText;

  document.getElementById("heroGroupPhoto").src = resolvePath(d.identity.groupPhoto);
  document.getElementById("heroGroupCaption").textContent = d.identity.groupPhotoCaption;

  // 2. Animasi Inti Hero: Pusat Logo IPSI + Orbit Logo Perguruan Melayang
  renderOrbitPerguruan();

  // 3. Baris Statistik (3 Kartu Seragam: Ikon + Angka/Nilai Besar + Keterangan)
  const statItems = [
    {
      icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
      prefix: "± ",
      val: d.stats.memberCount,
      suffix: " Orang",
      title: "Jumlah Anggota",
      note: "Mahasiswa aktif UKM Pencak Silat USM"
    },
    {
      icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`,
      prefix: "",
      val: "Semua",
      suffix: " Perguruan",
      title: "Terbuka Lintas Aliran",
      note: "IKSPI, PD, INSEBA, PSHT, GABSIMO, Pagar Nusa, PSHW, dll."
    },
    {
      icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>`,
      prefix: "",
      val: d.stats.generalChampionCount,
      suffix: "x Juara Umum",
      title: d.stats.generalChampionNote,
      note: "Rekor piala Juara Umum kontingen"
    }
  ];

  document.getElementById("statsGrid").innerHTML = statItems
    .map((s) => {
      const isNum = typeof s.val === "number" && !isNaN(s.val);
      const prefix = s.prefix || "";
      const numHtml = isNum
        ? `<div class="stat-number">${escapeHtml(prefix)}<span class="count-up" data-target="${s.val}">0</span>${escapeHtml(s.suffix)}</div>`
        : `<div class="stat-number">${escapeHtml(prefix)}${escapeHtml(s.val)}${escapeHtml(s.suffix)}</div>`;
      return `
        <article class="stat-bento-card luxury-tilt-card">
          <div class="stat-icon-badge" aria-hidden="true">${s.icon}</div>
          ${numHtml}
          <div class="stat-title">${escapeHtml(s.title)}</div>
          <div class="stat-note">${escapeHtml(s.note)}</div>
        </article>
      `;
    })
    .join("");

  // 4. Section 01: Profil UKM (Identitas 3 Chip, Visi & Misi Accordion, Jadwal & Maps)
  document.getElementById("profileParagraphs").innerHTML = d.profile.paragraphs
    .map((p) => `<p>${escapeHtml(p)}</p>`)
    .join("");

  const identityHighlightsEl = document.getElementById("identityHighlightsGrid");
  if (identityHighlightsEl) {
    const rawFounded = d.stats && d.stats.foundedYear;
    const isFoundedPlaceholder = isPlaceholderText(rawFounded);
    const foundedVal = isFoundedPlaceholder ? "Segera diperbarui" : String(rawFounded).trim();
    const memberText = typeof d.stats.memberCount === "number" ? `± ${d.stats.memberCount} Orang` : String(d.stats.memberCount);
    const perguruanText = `${d.perguruan.length}+ Aliran`;

    const idChips = [
      {
        icon: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>`,
        label: "Tahun Berdiri",
        value: foundedVal,
        isPlaceholder: isFoundedPlaceholder
      },
      {
        icon: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
        label: "Anggota Aktif",
        value: memberText,
        isPlaceholder: false
      },
      {
        icon: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`,
        label: "Perguruan Naungan",
        value: perguruanText,
        isPlaceholder: false
      }
    ];

    identityHighlightsEl.innerHTML = idChips
      .map(
        (c) => `
        <div class="identity-chip-item">
          <span class="identity-chip-icon" aria-hidden="true">${c.icon}</span>
          <div class="identity-chip-text">
            <span class="identity-chip-label">${escapeHtml(c.label)}</span>
            <strong class="identity-chip-value ${c.isPlaceholder ? "is-placeholder" : ""}">${escapeHtml(c.value)}</strong>
          </div>
        </div>
      `
      )
      .join("");
  }

  document.getElementById("profileTrainingPhoto").src = resolvePath(d.profile.trainingPhoto);
  document.getElementById("profileTrainingCaption").textContent = d.profile.trainingPhotoCaption;
  document.getElementById("profileVision").textContent = d.profile.vision;

  // Misi: tampilkan langsung seluruh poin misi
  const missionsAll = d.profile.missions || [];
  const missionsMainEl = document.getElementById("profileMissions");
  if (missionsMainEl) {
    missionsMainEl.innerHTML = missionsAll
      .map((m) => `<li>${escapeHtml(m)}</li>`)
      .join("");
  }

  document.getElementById("profileSchedule").textContent = d.profile.schedule;
  document.getElementById("profileLocation").textContent = d.profile.location;
  const openMapsBtn = document.getElementById("btnOpenMaps");
  if (openMapsBtn && d.profile.mapsUrl) {
    openMapsBtn.href = sanitizeUrl(d.profile.mapsUrl);
  }

  // 5. Section 02: Perguruan Naungan Grid (Kartu Tombol + Modal Info Singkat dengan Focus Trap)
  document.getElementById("perguruanSectionTitle").textContent = d.perguruanSection.title;
  document.getElementById("perguruanSectionDesc").textContent = d.perguruanSection.description;

  const perguruanGridEl = document.getElementById("perguruanGrid");
  if (perguruanGridEl) {
    perguruanGridEl.innerHTML = d.perguruan
      .map((item, idx) => {
        const labelText = item.shortLabel || item.nama;
        const safeName = labelText.replace(/'/g, "\\'");
        const logoInner = item.logo
          ? `<img
              src="${resolvePath(item.logo)}"
              alt="Logo ${escapeHtml(item.nama)}"
              loading="lazy"
              onerror="handleLogoError(this, '${safeName}', false)"
            />`
          : `<span class="circle-placeholder-text">${escapeHtml(labelText)}</span>`;

        return `
          <button
            type="button"
            class="perguruan-card gs-reveal"
            id="perguruanCard-${idx}"
            data-perguruan-idx="${idx}"
            aria-haspopup="dialog"
            aria-label="Lihat info singkat perguruan ${escapeHtml(item.nama)}"
          >
            <span class="perguruan-card-logo">
              ${logoInner}
            </span>
            <span class="perguruan-card-name">${escapeHtml(item.nama)}</span>
            <span class="perguruan-card-hint">Info singkat &rarr;</span>
          </button>
        `;
      })
      .join("");

    setupPerguruanModal(perguruanGridEl);
  }

  // 6. Section 03: Pendekar IPSI 3D (<model-viewer> & Hotspots)
  setupPendekar3D();

  // 7. Section 04: Prestasi (Ringkasan Visual: Kota, Peringkat Juara Umum I/II, Tahun — tanpa tombol berita duplikat)
  const trophySvg = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>`;

  document.getElementById("championsGrid").innerHTML = d.achievements.generalChampions
    .map((c) => {
      const isSecond = /\b(ii|2)\b/i.test(c.labelRed || "");
      const rankMod = isSecond ? "champion-rank-2" : "champion-rank-1";
      const rankDisplay = isSecond ? "Juara Umum II" : c.labelRed || "Juara Umum I";
      return `
      <article class="champion-bento ${rankMod} luxury-tilt-card gs-reveal">
        <div class="champion-top-row">
          <span class="champion-rank-chip">
            <span class="champion-trophy-icon" aria-hidden="true">${trophySvg}</span>
            <span>${escapeHtml(rankDisplay)}</span>
          </span>
          <span class="champion-year-chip">${escapeHtml(c.year)}</span>
        </div>
        <div class="champion-main-block">
          <h3 class="champion-city-big">${escapeHtml(c.city)}</h3>
          <p class="champion-event-summary">${escapeHtml(c.eventName)}</p>
        </div>
      </article>
    `;
    })
    .join("");

  function getAthleteInitials(fullName) {
    const clean = String(fullName || "")
      .replace(/[^a-zA-Z\s]/g, " ")
      .trim()
      .split(/\s+/)
      .filter(Boolean);
    if (clean.length === 0) return "AT";
    if (clean.length === 1) return clean[0].slice(0, 2).toUpperCase();
    return (clean[0][0] + clean[1][0]).toUpperCase();
  }

  document.getElementById("athletesStack").innerHTML = d.achievements.athletes
    .map((ath, idx) => {
      const parsedAll = (ath.titles || []).map((t, i) =>
        parseAthleteTitleItem(t, ath.categoryClass, i)
      );
      const realItems = parsedAll.filter((item) => !item.isPlaceholder);

      // Hitung otomatis 3 mini counter medali dari data
      const goldCount = realItems.filter((item) => item.rank === 1).length;
      const silverCount = realItems.filter((item) => item.rank === 2).length;
      const bronzeCount = realItems.filter((item) => item.rank === 3).length;
      const hasRealData = realItems.length > 0;

      // Urutkan agar 2 sorotan di kartu mengambil prestasi terbaru & peringkat tertinggi
      const sortedReal = [...realItems].sort((a, b) => {
        if (b.yearSort !== a.yearSort) return b.yearSort - a.yearSort;
        if (a.rankSort !== b.rankSort) return a.rankSort - b.rankSort;
        return a.originalIdx - b.originalIdx;
      });
      const previewItems = sortedReal.slice(0, 2);

      // Avatar: tampilkan inisial dalam lingkaran aksen bila foto masih placeholder/kosong
      const hasRealPhoto =
        Boolean(ath.photo) && !String(ath.photo).toLowerCase().includes("placeholder");
      const initials = getAthleteInitials(ath.name);
      const avatarInnerHtml = hasRealPhoto
        ? `<img src="${resolvePath(ath.photo)}" alt="Foto ${ath.name}" loading="lazy" onerror="this.outerHTML='<span class=\\'athlete-initials-text\\'>${initials}</span>'" />`
        : `<span class="athlete-initials-text" aria-hidden="true">${initials}</span>`;

      // Total kemenangan: 3 mini counter otomatis atau teks "Data segera diperbarui"
      const totalWinsHtml = hasRealData
        ? `<div class="athlete-mini-counters" aria-label="${goldCount} Emas, ${silverCount} Perak, ${bronzeCount} Perunggu">
             <span class="athlete-mini-counter is-gold"><span aria-hidden="true">🥇</span>${goldCount}</span>
             <span class="athlete-mini-counter is-silver"><span aria-hidden="true">🥈</span>${silverCount}</span>
             <span class="athlete-mini-counter is-bronze"><span aria-hidden="true">🥉</span>${bronzeCount}</span>
           </div>`
        : `<span class="athlete-placeholder-muted">Data segera diperbarui</span>`;

      // Isi 2 chip juara (Baris 1: ikon + Juara X, Baris 2: nama event huruf biasa)
      const chipsHtml = hasRealData
        ? previewItems
            .map((item) => {
              const icon = getMedalBadgeIcon(item.rank);
              return `
                <div class="athlete-title-chip">
                  <span class="athlete-chip-rank">
                    <span class="athlete-chip-icon" aria-hidden="true">${icon}</span>
                    <span>${item.rankLabel}</span>
                  </span>
                  <span class="athlete-chip-event">${item.line2}</span>
                </div>
              `;
            })
            .join("")
        : `<div class="athlete-placeholder-box">Data segera diperbarui</div>`;

      const categoryText =
        ath.categoryClass && !String(ath.categoryClass).trim().startsWith("[")
          ? ath.categoryClass
          : `<span class="athlete-placeholder-muted">Data segera diperbarui</span>`;

      const viewAllLabel = hasRealData
        ? `Lihat Semua Daftar Juara (${realItems.length})`
        : "Lihat Semua Daftar Juara";

      return `
      <article
        class="athlete-bento-card athlete-card-clickable luxury-tilt-card gs-reveal"
        onclick="openAthleteModal(${idx})"
        role="button"
        tabindex="0"
        aria-label="Lihat semua daftar juara ${ath.name}"
        onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();openAthleteModal(${idx});}"
      >
        <div class="athlete-photo-wrap">
          <div class="athlete-avatar-circle">
            ${avatarInnerHtml}
          </div>
        </div>
        <div class="athlete-info-col">
          <h3 class="athlete-name-big">${ath.name}</h3>
          <div class="athlete-meta-row">
            <div>
              <span class="field-label">Kelas / Kategori</span>
              <div class="athlete-stat-red">${categoryText}</div>
            </div>
            <div>
              <span class="field-label">Total Kemenangan</span>
              ${totalWinsHtml}
            </div>
          </div>
          <span class="field-label">Daftar Juara</span>
          <div class="pill-list-wrap">
            ${chipsHtml}
          </div>
          <div class="athlete-card-action-bar">
            <span class="btn-athlete-view-all">
              <span>${viewAllLabel}</span>
              <span class="view-all-arrow" aria-hidden="true">&rarr;</span>
            </span>
          </div>
        </div>
      </article>
    `;
    })
    .join("");

  setupAthleteModal();

  // 8. Section 05: Tim Pengurus (Lingkaran Inisial Merah-Putih + Dukungan Foto Asli + Kartu Ajakan)
  document.getElementById("teamPeriodBadge").textContent = d.team.period;

  function buildTeamAvatarHtml(name, photo, sizeClass) {
    const cleanWords = String(name || "")
      .replace(/[^a-zA-Z\s]/g, " ")
      .trim()
      .split(/\s+/)
      .filter(Boolean);
    const initials =
      cleanWords.length === 0
        ? "UK"
        : cleanWords.length === 1
        ? cleanWords[0].slice(0, 2).toUpperCase()
        : (cleanWords[0][0] + cleanWords[1][0]).toUpperCase();
    const hasRealPhoto =
      Boolean(photo) && !String(photo).toLowerCase().includes("placeholder");

    const inner = hasRealPhoto
      ? `<img src="${resolvePath(photo)}" alt="Foto ${escapeHtml(name)}" loading="lazy" onerror="this.outerHTML='<span class=\\'team-initials-text\\'>${initials}</span>'" />`
      : `<span class="team-initials-text" aria-hidden="true">${initials}</span>`;

    return `<div class="team-avatar-circle ${sizeClass}">${inner}</div>`;
  }

  document.getElementById("leadersBento").innerHTML = d.team.leaders
    .map(
      (l) => `
      <article class="leader-card luxury-tilt-card gs-reveal">
        ${buildTeamAvatarHtml(l.name, l.photo, "team-avatar-lg")}
        <div class="team-member-info">
          <span class="card-kicker" style="margin-bottom: 4px;">${escapeHtml(l.role)}</span>
          <h3 class="leader-name">${escapeHtml(l.name)}</h3>
        </div>
      </article>
    `
    )
    .join("");

  const waIconSvg = `<svg class="wa-btn-icon" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.14 1.6 5.95L0 24l6.32-1.66a11.88 11.88 0 0 0 5.74 1.46h.01c6.56 0 11.9-5.34 11.9-11.9 0-3.18-1.24-6.17-3.45-8.42ZM12.07 21.8h-.01a9.87 9.87 0 0 1-5.04-1.38l-.36-.21-3.75.98 1-3.65-.24-.38a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.13 1.03 7 2.9a9.82 9.82 0 0 1 2.9 7c0 5.46-4.44 9.89-9.89 9.89Zm5.43-7.42c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.22 3.08.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.42-.07-.12-.27-.2-.57-.35Z"/></svg>`;

  const boardCardsHtml = d.team.board
    .map(
      (b) => `
      <article class="board-card-row luxury-tilt-card gs-reveal">
        ${buildTeamAvatarHtml(b.name, b.photo, "team-avatar-md")}
        <div class="team-member-info">
          <span class="card-kicker" style="margin-bottom: 4px;">${escapeHtml(b.role)}</span>
          <h4 class="board-member-name">${escapeHtml(b.name)}</h4>
        </div>
      </article>
    `
    )
    .join("");

  // Jika jumlah pengurus divisi ganjil, tambahkan kartu ajakan menjadi pengurus di kolom sebelah
  const recruitWaUrl =
    "https://wa.me/6289680755567?text=Halo%20Kak%20Sofia,%20saya%20tertarik%20untuk%20mendaftar%20menjadi%20pengurus%20UKM%20Pencak%20Silat%20USM.";
  const joinBoardCardHtml =
    d.team.board.length % 2 === 1
      ? `
      <a
        href="${sanitizeUrl(recruitWaUrl)}"
        target="_blank"
        rel="noopener noreferrer"
        class="board-card-row board-recruit-card gs-reveal"
        aria-label="Mau jadi pengurus UKM Pencak Silat USM? Daftar sekarang via WhatsApp"
      >
        <div class="team-avatar-circle team-avatar-md team-avatar-recruit" aria-hidden="true">
          ${waIconSvg}
        </div>
        <div class="team-member-info">
          <span class="card-kicker" style="margin-bottom: 4px;">OPEN RECRUITMENT</span>
          <h4 class="board-member-name">Mau jadi pengurus?</h4>
          <span class="board-recruit-cta">Daftar sekarang &rarr;</span>
        </div>
      </a>
    `
      : "";

  document.getElementById("boardBento").innerHTML = boardCardsHtml + joinBoardCardHtml;

  // 9. Section 06: Jejak Tanding (Marquee + Timeline Vertikal)
  const marqueeList = [...d.trackRecord.marqueeCities, ...d.trackRecord.marqueeCities];
  document.getElementById("marqueeTrack").innerHTML = marqueeList
    .map(
      (city) => `
      <span class="marquee-item">
        <span>${city}</span>
        <span class="marquee-dot"></span>
      </span>
    `
    )
    .join("");

  document.getElementById("timelineVertical").innerHTML = d.trackRecord.timeline
    .map(
      (t) => `
      <article class="tl-item-card luxury-tilt-card ${t.isLatest ? "is-latest" : ""} gs-reveal">
        <span class="tl-dot" aria-hidden="true"></span>
        <div class="tl-badges-row" style="display: flex; flex-wrap: wrap; justify-content: space-between; gap: 10px; margin-bottom: 10px;">
          <span class="badge-pill ${t.isLatest ? "badge-red" : "badge-cream"}">${t.badge}</span>
          <span class="badge-pill badge-cream">${t.result}</span>
        </div>
        <h3 class="tl-title" style="font-family: var(--font-serif); font-size: 1.65rem; font-weight: 700;">
          Kejuaraan ${t.city} — ${t.result}
        </h3>
        <div class="tl-meta-bar" style="justify-content: space-between; align-items: center;">
          <div class="tl-meta-info" style="display: flex; flex-wrap: wrap; gap: 10px 24px;">
            <span class="tl-event-line"><span class="tl-event-prefix">Nama Event Resmi: </span><strong style="color: var(--text-black);">${t.officialEventName}</strong></span>
            <span class="tl-year-line">Waktu: <strong style="color: var(--text-black);">${t.year}</strong></span>
          </div>
          ${
            t.links && t.links.length
              ? `<div class="tl-links-row" style="display: flex; flex-wrap: wrap; gap: 8px;">
                  ${t.links
                    .map(
                      (l) => `
                      <a
                        href="${sanitizeUrl(l.url)}"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="btn btn-outline btn-sm tl-news-btn"
                        style="font-size: 0.78rem; padding: 7px 14px; min-height: 34px;"
                      >
                        ${escapeHtml(l.label)} &nearr;
                      </a>
                    `
                    )
                    .join("")}
                </div>`
              : ""
          }
        </div>
      </article>
    `
    )
    .join("");

  // 10. Section 07: Proker UKM Pencak Silat (badge, judul, & keterangan saja)
  document.getElementById("agendaGrid").innerHTML = d.agenda
    .map(
      (ag) => `
      <article class="agenda-bento-card gs-reveal">
        <div>
          <div class="agenda-card-top">
            <span class="badge-pill badge-cream">${escapeHtml(ag.badge || "Program Kerja")}</span>
          </div>
          <h3 class="agenda-card-title">${escapeHtml(ag.title)}</h3>
          <p class="agenda-card-desc">${escapeHtml(ag.description)}</p>
        </div>
      </article>
    `
    )
    .join("");

  // 10b. Section Testimoni (Otomatis Tersembunyi Bila Data Kosong / Placeholder)
  const testimonialsSection = document.getElementById("testimoni");
  const testimonialsGrid = document.getElementById("testimonialsGrid");
  const faqSectionEl = document.getElementById("faq");
  const validTestimonials = (d.testimonials || []).filter(
    (t) => t && !isPlaceholderText(t.name) && !isPlaceholderText(t.quote)
  );

  if (testimonialsSection && testimonialsGrid) {
    if (validTestimonials.length > 0) {
      testimonialsSection.hidden = false;
      if (faqSectionEl) faqSectionEl.classList.add("section-offwhite");

      testimonialsGrid.innerHTML = validTestimonials
        .slice(0, 3)
        .map((t) => {
          const roleText = isPlaceholderText(t.role) ? "Anggota UKM Pencak Silat USM" : String(t.role).trim();
          const words = String(t.name).trim().split(/\s+/).filter(Boolean);
          const initials =
            words.length >= 2
              ? (words[0][0] + words[1][0]).toUpperCase()
              : String(t.name).slice(0, 2).toUpperCase();
          return `
            <article class="testimonial-card gs-reveal">
              <div class="testimonial-quote-mark" aria-hidden="true">&ldquo;</div>
              <p class="testimonial-quote">${escapeHtml(t.quote)}</p>
              <div class="testimonial-author">
                <span class="testimonial-avatar" aria-hidden="true">${escapeHtml(initials)}</span>
                <div class="testimonial-author-info">
                  <strong class="testimonial-name">${escapeHtml(t.name)}</strong>
                  <span class="testimonial-role">${escapeHtml(roleText)}</span>
                </div>
              </div>
            </article>
          `;
        })
        .join("");
    } else {
      testimonialsSection.hidden = true;
      if (faqSectionEl) faqSectionEl.classList.remove("section-offwhite");
    }
  }

  // 10c. Section FAQ (Accordion 5 Pertanyaan Sebelum CTA, Bebas Kurung Siku Placeholder)
  const faqAccordionEl = document.getElementById("faqAccordion");
  if (faqAccordionEl && Array.isArray(d.faq)) {
    faqAccordionEl.innerHTML = d.faq
      .map((item, idx) => {
        const safeAnswer = isPlaceholderText(item.answer)
          ? item.fallbackAnswer || "Info segera diperbarui."
          : String(item.answer).trim();
        const btnId = `faqBtn-${idx}`;
        const panelId = `faqPanel-${idx}`;
        return `
          <div class="faq-item gs-reveal">
            <h3 class="faq-heading">
              <button
                type="button"
                class="faq-trigger"
                id="${btnId}"
                aria-expanded="false"
                aria-controls="${panelId}"
              >
                <span class="faq-q-num" aria-hidden="true">${String(idx + 1).padStart(2, "0")}</span>
                <span class="faq-q-text">${escapeHtml(item.question)}</span>
                <svg class="faq-chevron" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <polyline points="6 9 12 15 18 9"></polyline>
                </svg>
              </button>
            </h3>
            <div class="faq-panel" id="${panelId}" role="region" aria-labelledby="${btnId}" hidden>
              <p class="faq-answer">${escapeHtml(safeAnswer)}</p>
            </div>
          </div>
        `;
      })
      .join("");

    faqAccordionEl.querySelectorAll(".faq-trigger").forEach((trigger) => {
      trigger.addEventListener("click", () => {
        const isOpen = trigger.getAttribute("aria-expanded") === "true";
        const panel = document.getElementById(trigger.getAttribute("aria-controls"));
        const itemWrap = trigger.closest(".faq-item");
        trigger.setAttribute("aria-expanded", String(!isOpen));
        if (panel) panel.hidden = isOpen;
        if (itemWrap) itemWrap.classList.toggle("is-open", !isOpen);
      });
    });
  }

  // 11. CTA Akhir & Footer
  document.getElementById("ctaHeading").textContent = d.cta.heading;
  document.getElementById("ctaSubtext").textContent = d.cta.subtext;
  const ctaBtn = document.getElementById("ctaButton");
  ctaBtn.innerHTML = `${waIconSvg}<span>${escapeHtml(d.cta.buttonText)}</span>`;
  ctaBtn.classList.add("btn-cta-whatsapp");
  const safeCtaUrl = sanitizeUrl(d.cta.buttonUrl);
  ctaBtn.href =
    safeCtaUrl.startsWith("http") || safeCtaUrl.startsWith("#")
      ? safeCtaUrl
      : "#footer";
  if (safeCtaUrl.startsWith("http")) {
    ctaBtn.setAttribute("target", "_blank");
    ctaBtn.setAttribute("rel", "noopener noreferrer");
  }

  const floatingWaBtn = document.getElementById("floatingWaBtn");
  if (floatingWaBtn && safeCtaUrl.startsWith("http")) {
    floatingWaBtn.href = safeCtaUrl;
  }

  document.getElementById("footerAddress").textContent = d.footer.address;
  const footerAddrLink = document.getElementById("footerAddressLink");
  if (footerAddrLink && d.profile.mapsUrl) {
    footerAddrLink.href = sanitizeUrl(d.profile.mapsUrl);
  }
  document.getElementById("footerSchedule").textContent = d.footer.schedule;
  document.getElementById("footerCopyright").textContent = d.footer.copyright;

  function getSocialIconSvg(name) {
    const lower = String(name || "").toLowerCase();
    if (lower.includes("instagram")) {
      return `<svg class="footer-svg-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>`;
    }
    if (lower.includes("whatsapp")) {
      return waIconSvg;
    }
    if (lower.includes("tiktok")) {
      return `<svg class="footer-svg-icon" width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.27 6.27 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.76a4.85 4.85 0 0 1-1.01-.07Z"/></svg>`;
    }
    return `<svg class="footer-svg-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>`;
  }

  document.getElementById("footerSocials").innerHTML = d.footer.socials
    .map(
      (s) => `
      <li>
        <a href="${sanitizeUrl(s.url)}" ${sanitizeUrl(s.url).startsWith("http") ? 'target="_blank" rel="noopener noreferrer"' : ""}>
          <span class="footer-social-left">
            ${getSocialIconSvg(s.name)}
            <span>${escapeHtml(s.name)}</span>
          </span>
          <span class="footer-social-handle">${escapeHtml(s.handle)} &rarr;</span>
        </a>
      </li>
    `
    )
    .join("");
}

/* ============================================================================
   ANIMASI INTI HERO: ORBIT ASTROLABE LOGO PERGURUAN + PUSAT IPSI
   ============================================================================ */
function renderOrbitPerguruan() {
  const d = UKM_DATA;
  const ipsiNode = document.getElementById("ipsiCenterNode");
  const spokesGroup = document.getElementById("orbitSpokesGroup");
  const nodesLayer = document.getElementById("floatingNodesLayer");

  // Render Pusat IPSI
  ipsiNode.innerHTML = `
    <img
      src="${resolvePath(d.identity.ipsiLogo)}"
      alt="${d.identity.ipsiFullName}"
      onerror="handleLogoError(this, 'IPSI', true)"
    />
  `;

  const list = d.perguruan;
  const total = list.length;
  const svgCenter = 250;
  const svgRadius = 175;
  const radiusPercent = (svgRadius / 500) * 100; // Tepat 35% agar sejajar 100% dengan lingkaran SVG!

  let spokesHtml = "";
  let nodesHtml = "";

  list.forEach((item, index) => {
    const angle = (index / total) * Math.PI * 2 - Math.PI / 2;
    const xPct = Math.cos(angle) * radiusPercent;
    const yPct = Math.sin(angle) * radiusPercent;

    const svgX = svgCenter + Math.cos(angle) * svgRadius;
    const svgY = svgCenter + Math.sin(angle) * svgRadius;

    // Garis penghubung emas mengalir
    spokesHtml += `
      <line id="orbitSpoke-${index}" x1="${svgCenter}" y1="${svgCenter}" x2="${svgX.toFixed(1)}" y2="${svgY.toFixed(1)}" class="orbit-spoke-line" />
    `;

    const floatDur = (4.6 + (index % 4) * 0.55).toFixed(2) + "s";
    const floatDelay = (index * -0.6).toFixed(2) + "s";
    const labelText = item.shortLabel || item.nama;
    const safeName = labelText.replace(/'/g, "\\'");
    const circleContent = item.logo
      ? `<img
          src="${resolvePath(item.logo)}"
          alt="${item.nama}"
          onerror="handleLogoError(this, '${safeName}', false)"
        />`
      : `<span class="circle-placeholder-text">${labelText}</span>`;

    nodesHtml += `
      <div
        class="perguruan-orbit-anchor"
        data-index="${index}"
        data-name="${item.nama}"
        data-base-x="${xPct.toFixed(2)}"
        data-base-y="${yPct.toFixed(2)}"
        style="left: calc(50% + ${xPct.toFixed(2)}%); top: calc(50% + ${yPct.toFixed(2)}%);"
        onclick="scrollToPerguruanCard(${index})"
      >
        <div
          class="perguruan-float-inner"
          style="--float-dur: ${floatDur}; --float-delay: ${floatDelay};"
        >
          <div class="perguruan-circle">
            ${circleContent}
          </div>
        </div>
        <span class="perguruan-hover-pill">${item.nama}</span>
      </div>
    `;
  });

  spokesGroup.innerHTML = spokesHtml;
  nodesLayer.innerHTML = nodesHtml;
}

/* ============================================================================
   MODAL KECIL INFO PERGURUAN (ESC, KLIK LUAR, TOMBOL TUTUP, & FOCUS TRAP)
   ============================================================================ */
function setupPerguruanModal(gridEl) {
  const backdrop = document.getElementById("perguruanModalBackdrop");
  const card = document.getElementById("perguruanModalCard");
  const closeBtn = document.getElementById("perguruanModalCloseBtn");
  const logoWrap = document.getElementById("perguruanModalLogo");
  const titleEl = document.getElementById("perguruanModalTitle");
  const descEl = document.getElementById("perguruanModalDesc");
  if (!backdrop || !card || !gridEl) return;

  let lastTriggerEl = null;

  function getFocusableEls() {
    return Array.from(
      card.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])')
    ).filter((el) => !el.hidden && el.offsetParent !== null);
  }

  function closeModal() {
    backdrop.classList.remove("is-open");
    backdrop.setAttribute("aria-hidden", "true");
    backdrop.hidden = true;
    document.body.style.overflow = "";
    if (lastTriggerEl && typeof lastTriggerEl.focus === "function") {
      lastTriggerEl.focus();
    }
    lastTriggerEl = null;
  }

  function openModal(idx, triggerEl) {
    const item = UKM_DATA.perguruan && UKM_DATA.perguruan[idx];
    if (!item) return;

    lastTriggerEl = triggerEl || document.activeElement;

    const fullName = isPlaceholderText(item.fullName) ? item.nama : String(item.fullName).trim();
    const hasDesc = !isPlaceholderText(item.description);
    const descText = hasDesc ? String(item.description).trim() : "Info segera diperbarui.";

    if (logoWrap) {
      const labelText = item.shortLabel || item.nama;
      const safeName = labelText.replace(/'/g, "\\'");
      logoWrap.innerHTML = item.logo
        ? `<img src="${resolvePath(item.logo)}" alt="Logo ${escapeHtml(fullName)}" onerror="handleLogoError(this, '${safeName}', false)" />`
        : `<span class="circle-placeholder-text">${escapeHtml(labelText)}</span>`;
    }
    if (titleEl) titleEl.textContent = fullName;
    if (descEl) {
      descEl.textContent = descText;
      descEl.classList.toggle("is-info-placeholder", !hasDesc);
    }

    backdrop.hidden = false;
    backdrop.setAttribute("aria-hidden", "false");
    void backdrop.offsetWidth;
    backdrop.classList.add("is-open");
    document.body.style.overflow = "hidden";
    if (closeBtn) closeBtn.focus();
  }

  gridEl.querySelectorAll(".perguruan-card").forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = parseInt(btn.getAttribute("data-perguruan-idx"), 10);
      if (!isNaN(idx)) openModal(idx, btn);
    });
  });

  if (closeBtn) {
    closeBtn.addEventListener("click", closeModal);
  }

  backdrop.addEventListener("click", (e) => {
    if (e.target === backdrop) closeModal();
  });

  document.addEventListener("keydown", (e) => {
    if (backdrop.hidden || !backdrop.classList.contains("is-open")) return;
    if (e.key === "Escape") {
      e.preventDefault();
      closeModal();
      return;
    }
    if (e.key === "Tab") {
      const focusables = getFocusableEls();
      if (focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });
}

/* ============================================================================
   SECTION 3D: PENDEKAR IPSI (3D PARALLAX STAGE, 4 HOTSPOT BERDENYUT & ZOOM)
   ============================================================================ */
function setupPendekar3D() {
  const m = UKM_DATA.model3D;
  const stage = document.getElementById("pendekarInteractiveStage");
  const charImg = document.getElementById("pendekarCharacterImg");
  const cameraRig = document.getElementById("pendekarCameraRig");
  const tiltPlane = document.getElementById("pendekarTiltPlane");
  const backdropAura = document.getElementById("pendekarBackdropAura");
  const reticle = document.getElementById("pendekarFocusReticle");
  const reticleLabel = document.getElementById("pendekarReticleLabel");
  const hotspotsLayer = document.getElementById("pendekarHotspotsLayer");
  const cardsList = document.getElementById("hotspotCardsList");
  const btnRotate = document.getElementById("btnToggleRotate");
  const btnReset = document.getElementById("btnResetPendekarView");

  if (!stage || !charImg) return;

  if (m.imagePath) {
    charImg.src = resolvePath(m.imagePath);
  }
  charImg.alt = m.altText || "Karakter 3D Pendekar Seragam IPSI Lengkap";

  const titleEl = document.getElementById("modelFallbackTitle");
  const subEl = document.getElementById("modelFallbackSubtitle");
  if (titleEl && m.fallbackTitle) titleEl.textContent = m.fallbackTitle;
  if (subEl && m.fallbackSubtitle) subEl.textContent = m.fallbackSubtitle;

  // Render 4 titik hotspot berdenyut langsung di atas gambar karakter (sinkron dengan 01-04)
  if (hotspotsLayer) {
    hotspotsLayer.innerHTML = m.hotspots
      .map((h, idx) => {
        const badge = h.badgeNum || String(idx + 1).padStart(2, "0");
        return `
          <button
            type="button"
            class="pendekar-hotspot-pin"
            data-hotspot-idx="${idx}"
            style="left: ${h.targetX || "50%"}; top: ${h.targetY || "50%"};"
            aria-label="Pilih atribut ${escapeHtml(badge)}: ${escapeHtml(h.title)}"
            aria-pressed="false"
            title="${escapeHtml(badge)} · ${escapeHtml(h.title)}"
          >
            <span class="hotspot-pin-pulse" aria-hidden="true"></span>
            <span class="hotspot-pin-core">${escapeHtml(badge)}</span>
          </button>
        `;
      })
      .join("");

    hotspotsLayer.querySelectorAll(".pendekar-hotspot-pin").forEach((pin) => {
      pin.addEventListener("click", (e) => {
        e.stopPropagation();
        const idx = parseInt(pin.getAttribute("data-hotspot-idx"), 10);
        if (!isNaN(idx)) window.selectHotspot(idx);
      });
    });
  }

  // Render kartu atribut interaktif di kolom kanan — seluruh kartu berupa tombol klik & keyboard
  cardsList.innerHTML = m.hotspots
    .map(
      (h, idx) => `
      <button
        type="button"
        class="hotspot-detail-card"
        data-hotspot-idx="${idx}"
        aria-pressed="false"
      >
        <span class="hotspot-card-head">
          <span class="hotspot-num-badge">${escapeHtml(h.badgeNum || String(idx + 1).padStart(2, "0"))}</span>
          <span class="hotspot-detail-title">${escapeHtml(h.title)}</span>
          <span class="hotspot-zoom-chip">Fokus &rarr;</span>
        </span>
        <span class="hotspot-detail-text">${escapeHtml(h.text)}</span>
      </button>
    `
    )
    .join("");

  cardsList.querySelectorAll(".hotspot-detail-card").forEach((cardBtn) => {
    cardBtn.addEventListener("click", () => {
      const idx = parseInt(cardBtn.getAttribute("data-hotspot-idx"), 10);
      if (!isNaN(idx)) window.selectHotspot(idx);
    });
  });

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let isAnimating = !prefersReduced;
  let activeIndex = -1;
  let lastHotspotActionAt = 0;
  const HOTSPOT_DEBOUNCE_MS = 300;

  function ensureStageInViewSmooth() {
    if (!stage) return;
    const rect = stage.getBoundingClientRect();
    const headerOffset = window.innerWidth <= 640 ? 60 : 84;
    const isOutOfView = rect.bottom < headerOffset + 40 || rect.top > window.innerHeight - 60;
    if (isOutOfView) {
      stage.scrollIntoView({
        behavior: prefersReduced ? "auto" : "smooth",
        block: "nearest"
      });
    }
  }

  function syncRotateButton() {
    if (!btnRotate) return;
    btnRotate.setAttribute("aria-pressed", String(isAnimating));
    btnRotate.classList.toggle("is-off", !isAnimating);
    const labelSpan = btnRotate.querySelector(".toggle-3d-label");
    if (labelSpan) {
      labelSpan.textContent = `Animasi 3D: ${isAnimating ? "On" : "Off"}`;
    } else {
      btnRotate.textContent = `Animasi 3D: ${isAnimating ? "On" : "Off"}`;
    }
    stage.classList.toggle("is-paused", !isAnimating);
  }
  syncRotateButton();

  const castShadow = document.getElementById("pendekarCastShadow");
  const studioLight = document.getElementById("pendekarStudioLight");

  // Efek Perspektif Kamera Studio & Pencahayaan Realistis saat Kursor Bergerak
  stage.addEventListener("mousemove", (e) => {
    if (!isAnimating) return;
    const rect = stage.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;

    const rotY = (nx * 10).toFixed(2);
    const rotX = (-ny * 5).toFixed(2);
    const shiftX = (nx * 8).toFixed(1);

    tiltPlane.style.transform = `rotateX(${rotX}deg) rotateY(${rotY}deg) translate3d(${shiftX}px, 0px, 0)`;

    if (castShadow) {
      castShadow.style.transform = `translate3d(${(-nx * 18).toFixed(1)}px, 0px, 0) skewX(${(-nx * 14).toFixed(1)}deg)`;
    }
    if (studioLight) {
      studioLight.style.transform = `translate3d(${(nx * 36).toFixed(1)}px, ${(ny * 24).toFixed(1)}px, 0)`;
    }
  });

  stage.addEventListener("mouseleave", () => {
    tiltPlane.style.transform = "rotateX(0deg) rotateY(0deg) translate3d(0px, 0px, 0)";
    if (castShadow) {
      castShadow.style.transform = "translate3d(0px, 0px, 0) skewX(0deg)";
    }
    if (studioLight) {
      studioLight.style.transform = "translate3d(0px, 0px, 0)";
    }
  });

  // Klik area kosong pada stage untuk reset zoom jika sedang zoom-in
  stage.addEventListener("click", (e) => {
    if (
      activeIndex !== -1 &&
      !e.target.closest(".hotspot-detail-card") &&
      !e.target.closest(".pendekar-hotspot-pin")
    ) {
      window.resetPendekarView();
    }
  });

  // Tombol Toggle Animasi 3D On/Off (ikon + aria-pressed)
  if (btnRotate) {
    btnRotate.addEventListener("click", () => {
      isAnimating = !isAnimating;
      syncRotateButton();
      if (!isAnimating) {
        tiltPlane.style.transform = "rotateX(0deg) rotateY(0deg) translate3d(0px, 0px, 0)";
        if (backdropAura) backdropAura.style.transform = "translate3d(0px, 0px, 0)";
      }
    });
  }

  // Tombol Reset ke Tampilan Penuh
  if (btnReset) {
    btnReset.addEventListener("click", () => {
      window.resetPendekarView();
    });
  }

  window.selectHotspot = function (index) {
    const now = Date.now();
    if (now - lastHotspotActionAt < HOTSPOT_DEBOUNCE_MS) return;
    lastHotspotActionAt = now;

    const h = m.hotspots[index];
    if (!h) return;

    if (activeIndex === index) {
      window.resetPendekarView(true);
      return;
    }

    activeIndex = index;

    document.querySelectorAll(".hotspot-detail-card").forEach((c, i) => {
      const isActive = i === index;
      c.classList.toggle("active", isActive);
      c.setAttribute("aria-pressed", String(isActive));
    });

    document.querySelectorAll(".pendekar-hotspot-pin").forEach((pin, i) => {
      const isActive = i === index;
      pin.classList.toggle("is-active", isActive);
      pin.setAttribute("aria-pressed", String(isActive));
    });

    const isMobileView = window.innerWidth <= 640;
    const rawScale = h.zoomScale || 1.38;
    const scale = isMobileView ? Math.min(rawScale, 1.3) : rawScale;
    const scalePan = (val) => {
      if (!isMobileView) return val || "0%";
      const num = parseFloat(val);
      return isNaN(num) ? "0%" : `${(num * 0.65).toFixed(1)}%`;
    };
    const panX = scalePan(h.panX);
    const panY = scalePan(h.panY);

    cameraRig.style.transform = `scale(${scale}) translate3d(${panX}, ${panY}, 0px)`;
    stage.classList.add("is-zoomed");

    if (reticle) {
      reticle.style.left = h.targetX || "50%";
      reticle.style.top = h.targetY || "50%";
      reticle.classList.toggle("is-callout-top", h.calloutPos === "top");
      reticle.classList.add("is-visible");
    }
    if (reticleLabel) {
      const num = h.badgeNum || String(index + 1).padStart(2, "0");
      const explain = h.shortExplain || h.text;
      reticleLabel.innerHTML = `
        <span class="reticle-kicker">BAGIAN ${escapeHtml(num)} • PENJELASAN ATRIBUT</span>
        <strong class="reticle-title">${escapeHtml(h.title)}</strong>
        <span class="reticle-desc">${escapeHtml(explain)}</span>
      `;
    }
    if (titleEl) {
      titleEl.textContent = `Fokus Bagian ${h.badgeNum || index + 1}: ${h.title}`;
    }
    if (subEl) {
      subEl.textContent = h.shortExplain || h.text;
    }
    if (btnReset) {
      btnReset.style.display = "inline-flex";
    }
    ensureStageInViewSmooth();
  };

  window.resetPendekarView = function (skipDebounce) {
    const now = Date.now();
    if (!skipDebounce && now - lastHotspotActionAt < HOTSPOT_DEBOUNCE_MS) return;
    lastHotspotActionAt = now;

    activeIndex = -1;
    document.querySelectorAll(".hotspot-detail-card").forEach((c) => {
      c.classList.remove("active");
      c.setAttribute("aria-pressed", "false");
    });
    document.querySelectorAll(".pendekar-hotspot-pin").forEach((pin) => {
      pin.classList.remove("is-active");
      pin.setAttribute("aria-pressed", "false");
    });
    cameraRig.style.transform = "scale(1) translate3d(0%, 0%, 0px)";
    stage.classList.remove("is-zoomed");
    if (reticle) {
      reticle.classList.remove("is-visible");
      reticle.classList.remove("is-callout-top");
    }
    if (titleEl && m.fallbackTitle) {
      titleEl.textContent = m.fallbackTitle;
    }
    if (subEl && m.fallbackSubtitle) {
      subEl.textContent = m.fallbackSubtitle;
    }
    if (btnReset) {
      btnReset.style.display = "none";
    }
  };
}

/* ============================================================================
   MODAL POP-UP DAFTAR LENGKAP SEMUA JUARA ATLET BERPRESTASI
   ============================================================================ */
function parseAthleteTitleItem(rawTitle, defaultCategoryClass, originalIdx) {
  const text = String(rawTitle || "").trim();
  const isPlaceholder = text.startsWith("[");

  // 1. Deteksi peringkat (Juara 1 / 2 / 3)
  let rank = 0;
  let rankLabel = "Prestasi";
  const rankMatch = text.match(/^juara\s*(1|2|3|i{1,3})\b/i);
  if (!isPlaceholder && rankMatch) {
    const token = rankMatch[1].toUpperCase();
    if (token === "1" || token === "I") rank = 1;
    else if (token === "2" || token === "II") rank = 2;
    else if (token === "3" || token === "III") rank = 3;
    if (rank > 0) rankLabel = `Juara ${rank}`;
  }

  // 2. Deteksi tahun (4 digit 20xx)
  const yearMatches = text.match(/\b(20\d{2})\b/g);
  const yearStr = yearMatches ? yearMatches[yearMatches.length - 1] : "";
  const yearNum = yearStr ? parseInt(yearStr, 10) : 0;

  // 3. Pecah menjadi Baris 1 (Peringkat · Kelas) dan Baris 2 (Nama Event & Tahun)
  let line1 = "";
  let line2 = "";

  if (isPlaceholder) {
    line1 = `${rankLabel} · ${defaultCategoryClass || "Kelas Dewasa"}`;
    line2 = text;
  } else if (text.includes("—") || text.includes(" - ")) {
    const parts = text.split(/\s*(?:—|\s-\s)\s*/);
    const leftPart = parts[0].trim();
    const rightPart = parts.slice(1).join(" — ").trim();

    const classPart = leftPart.replace(/^juara\s*(?:1|2|3|i{1,3})\s*/i, "").trim();
    line1 = classPart
      ? `${rankLabel} · ${classPart}`
      : `${rankLabel} · ${defaultCategoryClass || "Kelas Dewasa"}`;
    line2 = rightPart || text;
  } else {
    const eventPart = text.replace(/^juara\s*(?:1|2|3|i{1,3})\s*/i, "").trim();
    line1 = `${rankLabel} · ${defaultCategoryClass || "Kelas Dewasa"}`;
    line2 = eventPart || text;
  }

  // Jika tahun belum tertulis tetapi event diketahui tahunnya, gunakan untuk urutan
  let inferredYear = yearNum;
  if (!inferredYear && !isPlaceholder) {
    if (/surabaya\s+city\s+of\s+heroes/i.test(text)) inferredYear = 2026;
    else if (/kapolda/i.test(text)) inferredYear = 2025;
    else if (/magelang/i.test(text)) inferredYear = 2024;
  }

  return {
    raw: text,
    isPlaceholder,
    rank,
    rankLabel,
    line1,
    line2,
    yearChip: yearStr || (inferredYear ? String(inferredYear) : ""),
    yearSort: inferredYear || 0,
    rankSort: rank > 0 ? rank : 99,
    originalIdx
  };
}

function getMedalBadgeIcon(rank) {
  if (rank === 1) return "🥇";
  if (rank === 2) return "🥈";
  if (rank === 3) return "🥉";
  return "🏅";
}

function setupAthleteModal() {
  const backdrop = document.getElementById("athleteModalBackdrop");
  const closeBtn = document.getElementById("athleteModalCloseBtn");
  const listEl = document.getElementById("athleteModalTitlesList");
  const listHead = document.querySelector(".athlete-modal-list-head");
  if (!backdrop) return;

  // Pastikan backdrop modal berada langsung di body agar z-index selalu di atas navbar & tombol WA mengambang
  if (backdrop.parentElement !== document.body) {
    document.body.appendChild(backdrop);
  }

  // Bungkus list dengan wrapper scroll-fade jika belum dibungkus
  if (listEl && !listEl.parentElement.classList.contains("athlete-modal-scroll-wrap")) {
    const scrollWrap = document.createElement("div");
    scrollWrap.className = "athlete-modal-scroll-wrap";
    listEl.parentNode.insertBefore(scrollWrap, listEl);
    scrollWrap.appendChild(listEl);

    listEl.addEventListener("scroll", () => {
      const isAtBottom = listEl.scrollTop + listEl.clientHeight >= listEl.scrollHeight - 6;
      scrollWrap.classList.toggle("is-scrolled-end", isAtBottom);
    });
  }

  // Tambahkan tombol "Bagikan" outline emas di sebelah label jumlah prestasi
  if (listHead && !document.getElementById("athleteModalShareBtn")) {
    const actionsRight = document.createElement("div");
    actionsRight.className = "athlete-modal-head-actions";
    const countBadge = document.getElementById("athleteModalCountBadge");
    if (countBadge) {
      actionsRight.appendChild(countBadge);
    }
    const shareBtn = document.createElement("button");
    shareBtn.type = "button";
    shareBtn.id = "athleteModalShareBtn";
    shareBtn.className = "athlete-modal-share-btn";
    shareBtn.setAttribute("aria-label", "Bagikan rekor prestasi atlet");
    shareBtn.innerHTML = `
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <circle cx="18" cy="5" r="3"></circle>
        <circle cx="6" cy="12" r="3"></circle>
        <circle cx="18" cy="19" r="3"></circle>
        <line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line>
        <line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line>
      </svg>
      <span>Bagikan</span>
    `;
    actionsRight.appendChild(shareBtn);
    listHead.appendChild(actionsRight);
  }

  if (closeBtn) {
    closeBtn.addEventListener("click", () => window.closeAthleteModal());
  }

  backdrop.addEventListener("click", (e) => {
    if (e.target === backdrop) {
      window.closeAthleteModal();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && backdrop.classList.contains("is-open")) {
      window.closeAthleteModal();
    }
  });

  // Geser ke bawah (swipe-down) untuk menutup bottom sheet khusus di mobile <= 640px
  const dialog = backdrop.querySelector(".athlete-modal-dialog");
  if (dialog) {
    let startY = 0;
    let currentDy = 0;
    let dragging = false;

    dialog.addEventListener(
      "touchstart",
      (e) => {
        if (window.innerWidth > 640 || !backdrop.classList.contains("is-open")) return;
        const inList = e.target.closest("#athleteModalTitlesList");
        if (inList && listEl && listEl.scrollTop > 0) return;
        startY = e.touches[0].clientY;
        currentDy = 0;
        dragging = true;
      },
      { passive: true }
    );

    dialog.addEventListener(
      "touchmove",
      (e) => {
        if (!dragging) return;
        const dy = e.touches[0].clientY - startY;
        if (dy > 0) {
          currentDy = dy;
          dialog.style.transition = "none";
          dialog.style.transform = `translateY(${Math.min(dy, 280)}px)`;
        } else {
          dragging = false;
          dialog.style.transition = "";
          dialog.style.transform = "";
        }
      },
      { passive: true }
    );

    const endDrag = () => {
      if (!dragging) return;
      dragging = false;
      dialog.style.transition = "";
      if (currentDy > 80) {
        dialog.style.transform = "";
        window.closeAthleteModal();
      } else {
        dialog.style.transform = "";
      }
      currentDy = 0;
    };

    dialog.addEventListener("touchend", endDrag, { passive: true });
    dialog.addEventListener("touchcancel", endDrag, { passive: true });
  }
}

window.openAthleteModal = function (index) {
  const athletes = UKM_DATA.achievements && UKM_DATA.achievements.athletes;
  const ath = athletes && athletes[index];
  const backdrop = document.getElementById("athleteModalBackdrop");
  if (!ath || !backdrop) return;

  const photoEl = document.getElementById("athleteModalPhoto");
  const nameEl = document.getElementById("athleteModalName");
  const classEl = document.getElementById("athleteModalClass");
  const winsEl = document.getElementById("athleteModalWins");
  const countBadge = document.getElementById("athleteModalCountBadge");
  const listEl = document.getElementById("athleteModalTitlesList");
  const shareBtn = document.getElementById("athleteModalShareBtn");

  if (photoEl) {
    photoEl.src = resolvePath(ath.photo);
    photoEl.alt = `Foto ${ath.name}`;
  }
  if (nameEl) nameEl.textContent = ath.name;
  if (classEl) classEl.textContent = ath.categoryClass || "-";

  const allTitles = ath.titles || [];
  const parsedItems = allTitles.map((t, i) =>
    parseAthleteTitleItem(t, ath.categoryClass, i)
  );

  // Hitung otomatis jumlah medali Emas, Perak, dan Perunggu dari daftar juara
  const goldCount = parsedItems.filter((item) => item.rank === 1).length;
  const silverCount = parsedItems.filter((item) => item.rank === 2).length;
  const bronzeCount = parsedItems.filter((item) => item.rank === 3).length;
  const totalMedals = goldCount + silverCount + bronzeCount;

  // Render 3 Counter Visual Berdampingan di dalam #athleteModalWins
  if (winsEl) {
    const winsBox = winsEl.closest(".modal-meta-box");
    if (winsBox) {
      winsBox.classList.add("modal-meta-box-counters");
      const labelEl = winsBox.querySelector(".field-label");
      if (labelEl) {
        labelEl.innerHTML = `TOTAL KEMENANGAN <span class="modal-total-medals-tag">${totalMedals} Medali</span>`;
      }
    }
    winsEl.innerHTML = `
      <div class="medal-counters-grid" role="group" aria-label="Total ${totalMedals} Medali: ${goldCount} Emas, ${silverCount} Perak, ${bronzeCount} Perunggu">
        <div class="medal-counter-col is-gold">
          <div class="medal-counter-top">
            <span class="medal-counter-icon" aria-hidden="true">🥇</span>
            <span class="medal-counter-num">${goldCount}</span>
          </div>
          <span class="medal-counter-label">Emas</span>
        </div>
        <div class="medal-counter-divider" aria-hidden="true"></div>
        <div class="medal-counter-col is-silver">
          <div class="medal-counter-top">
            <span class="medal-counter-icon" aria-hidden="true">🥈</span>
            <span class="medal-counter-num">${silverCount}</span>
          </div>
          <span class="medal-counter-label">Perak</span>
        </div>
        <div class="medal-counter-divider" aria-hidden="true"></div>
        <div class="medal-counter-col is-bronze">
          <div class="medal-counter-top">
            <span class="medal-counter-icon" aria-hidden="true">🥉</span>
            <span class="medal-counter-num">${bronzeCount}</span>
          </div>
          <span class="medal-counter-label">Perunggu</span>
        </div>
      </div>
    `;
  }

  // Urutkan otomatis dari tahun terbaru ke terlama, lalu berdasarkan peringkat (Juara 1 -> 2 -> 3)
  const sortedItems = [...parsedItems].sort((a, b) => {
    if (b.yearSort !== a.yearSort) return b.yearSort - a.yearSort;
    if (a.rankSort !== b.rankSort) return a.rankSort - b.rankSort;
    return a.originalIdx - b.originalIdx;
  });

  if (countBadge) {
    countBadge.textContent = `${sortedItems.length} PRESTASI`;
  }

  if (listEl) {
    listEl.innerHTML = sortedItems
      .map((item, i) => {
        const rankClass =
          item.rank === 1
            ? "medal-rank-1"
            : item.rank === 2
            ? "medal-rank-2"
            : item.rank === 3
            ? "medal-rank-3"
            : "medal-rank-other";
        const icon = getMedalBadgeIcon(item.rank);
        const yearChipHtml = item.yearChip
          ? `<span class="modal-title-year-chip">${item.yearChip}</span>`
          : "";

        return `
        <li class="athlete-modal-title-item ${rankClass}" style="--stagger-delay: ${i * 40}ms;">
          <span class="modal-title-num" aria-label="${item.rankLabel}">
            <span class="medal-badge-icon" aria-hidden="true">${icon}</span>
          </span>
          <div class="modal-title-content">
            <div class="modal-title-line1">${item.line1}</div>
            <div class="modal-title-line2">${item.line2}</div>
          </div>
          ${yearChipHtml}
        </li>
      `;
      })
      .join("");

    // Cek apakah daftar perlu menampilkan fade bawah
    requestAnimationFrame(() => {
      const scrollWrap = listEl.parentElement;
      if (scrollWrap && scrollWrap.classList.contains("athlete-modal-scroll-wrap")) {
        listEl.scrollTop = 0;
        const noScrollNeeded = listEl.scrollHeight <= listEl.clientHeight + 4;
        scrollWrap.classList.toggle("is-scrolled-end", noScrollNeeded);
      }
    });
  }

  // Handler tombol Bagikan
  if (shareBtn) {
    shareBtn.onclick = async () => {
      const summaryText = [
        `Prestasi Atlet UKM Pencak Silat USM`,
        `${ath.name} (${ath.categoryClass})`,
        `Total: ${totalMedals} Medali (${goldCount} Emas, ${silverCount} Perak, ${bronzeCount} Perunggu)`,
        ``,
        ...sortedItems.map((it, idx) => `${idx + 1}. ${it.line1} — ${it.line2}`)
      ].join("\n");

      if (navigator.share) {
        try {
          await navigator.share({
            title: `Rekor Prestasi ${ath.name} — UKM Pencak Silat USM`,
            text: summaryText,
            url: window.location.href
          });
          return;
        } catch (_) {
          // Lanjut ke salin clipboard jika user membatalkan dialog share
        }
      }

      if (navigator.clipboard && navigator.clipboard.writeText) {
        try {
          await navigator.clipboard.writeText(summaryText);
          const spanEl = shareBtn.querySelector("span");
          if (spanEl) {
            const prev = spanEl.textContent;
            spanEl.textContent = "Tersalin!";
            shareBtn.classList.add("is-copied");
            setTimeout(() => {
              spanEl.textContent = prev;
              shareBtn.classList.remove("is-copied");
            }, 1800);
          }
        } catch (_) {}
      }
    };
  }

  const dialog = backdrop.querySelector(".athlete-modal-dialog");
  if (dialog) {
    dialog.style.transform = "";
    dialog.style.transition = "";
  }
  backdrop.classList.add("is-open");
  backdrop.setAttribute("aria-hidden", "false");
  document.documentElement.style.overflow = "hidden";
  document.body.style.overflow = "hidden";
};

window.closeAthleteModal = function () {
  const backdrop = document.getElementById("athleteModalBackdrop");
  if (!backdrop) return;
  const dialog = backdrop.querySelector(".athlete-modal-dialog");
  if (dialog) {
    dialog.style.transform = "";
    dialog.style.transition = "";
  }
  backdrop.classList.remove("is-open");
  backdrop.setAttribute("aria-hidden", "true");
  document.documentElement.style.overflow = "";
  document.body.style.overflow = "";
};

/* ============================================================================
   KOREOGRAFI ANIMASI LUXURY (PRELOADER CURTAIN, HERO BLOOM, 3D TILT, PARALLAX)
   ============================================================================ */
function runLuxuryHeroChoreography() {
  if (!window.gsap) return;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reducedMotion) return;

  const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

  // 1. Eyebrow & Ornamen Berlian
  tl.fromTo(
    "#heroEyebrowWrap",
    { y: 20, opacity: 0 },
    { y: 0, opacity: 1, duration: 0.9 },
    0.1
  );

  // 2. Masked Word-by-Word Reveal pada Headline Utama
  tl.fromTo(
    "#heroHeadline .hero-word-inner",
    { yPercent: 115, rotateZ: 3, opacity: 0 },
    { yPercent: 0, rotateZ: 0, opacity: 1, duration: 1.1, stagger: 0.08, ease: "expo.out" },
    0.18
  );

  // 3. Garis Emas, Sub-teks, & Tombol CTA
  tl.fromTo(
    ["#heroDivider", "#heroSubtext", "#heroCtaGroup"],
    { y: 24, opacity: 0 },
    { y: 0, opacity: 1, duration: 0.95, stagger: 0.1, ease: "power3.out" },
    0.42
  );

  // 4. Pusat Medali IPSI Mekar di Tengah Orbit
  tl.fromTo(
    "#ipsiCenterNode",
    { scale: 0.4, opacity: 0 },
    { scale: 1, opacity: 1, duration: 1.1, ease: "back.out(1.4)" },
    0.25
  );

  // 5. 7 Medali Perguruan Mekar Radial Keluar dari Pusat IPSI (Luxury Blooming Orbit)
  tl.fromTo(
    ".perguruan-orbit-anchor",
    { left: "50%", top: "50%", scale: 0, opacity: 0 },
    {
      left: (i, el) => `calc(50% + ${el.dataset.baseX}%)`,
      top: (i, el) => `calc(50% + ${el.dataset.baseY}%)`,
      scale: 1,
      opacity: 1,
      duration: 1.25,
      stagger: 0.07,
      ease: "expo.out"
    },
    0.38
  );

  // 6. Foto Bersama Hero Unveil dengan Efek Tirai & Slow Ken Burns Zoom-Out
  tl.fromTo(
    "#heroGalleryCard",
    { y: 40, opacity: 0 },
    { y: 0, opacity: 1, duration: 1.15, ease: "power3.out" },
    0.55
  );

  tl.fromTo(
    "#heroGroupPhoto",
    { scale: 1.12 },
    { scale: 1, duration: 1.8, ease: "power2.out" },
    0.55
  );
}

function initAnimationsAndEvents() {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // 0. Preloader Tirai Luxury
  const preloader = document.getElementById("luxuryPreloader");
  const preloaderLine = document.getElementById("preloaderLine");
  if (preloader && preloaderLine) {
    let pct = 0;
    const timer = setInterval(() => {
      pct += 28;
      if (pct >= 100) {
        pct = 100;
        clearInterval(timer);
        preloaderLine.style.width = "100%";
        setTimeout(() => {
          preloader.classList.add("is-lifted");
          runLuxuryHeroChoreography();
        }, 240);
      } else {
        preloaderLine.style.width = pct + "%";
      }
    }, 85);
  } else {
    runLuxuryHeroChoreography();
  }

  // 1. Mobile Menu Hamburger (bisa ditutup dengan Esc, klik di luar, tombol tutup, & klik link)
  const navToggle = document.getElementById("navToggle");
  const navMenu = document.getElementById("navMenu");
  const navCloseBtn = document.getElementById("navCloseBtn");
  const navBackdrop = document.getElementById("navMenuBackdrop");

  function setMobileMenuOpen(isOpen, restoreFocus) {
    if (!navMenu || !navToggle) return;
    navMenu.classList.toggle("is-open", isOpen);
    navToggle.setAttribute("aria-expanded", String(isOpen));
    navToggle.setAttribute("aria-label", isOpen ? "Tutup Menu" : "Buka Menu");
    if (navBackdrop) {
      navBackdrop.classList.toggle("is-open", isOpen);
      navBackdrop.setAttribute("aria-hidden", String(!isOpen));
    }
    if (!isOpen && restoreFocus) {
      navToggle.focus();
    }
  }

  if (navToggle && navMenu) {
    navToggle.addEventListener("click", (e) => {
      e.stopPropagation();
      const willOpen = !navMenu.classList.contains("is-open");
      setMobileMenuOpen(willOpen, false);
    });

    if (navCloseBtn) {
      navCloseBtn.addEventListener("click", () => setMobileMenuOpen(false, true));
    }

    if (navBackdrop) {
      navBackdrop.addEventListener("click", () => setMobileMenuOpen(false, false));
    }

    navMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setMobileMenuOpen(false, false));
    });

    document.addEventListener("click", (e) => {
      if (
        navMenu.classList.contains("is-open") &&
        !navMenu.contains(e.target) &&
        !navToggle.contains(e.target)
      ) {
        setMobileMenuOpen(false, false);
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && navMenu.classList.contains("is-open")) {
        setMobileMenuOpen(false, true);
      }
    });
  }

  // 2. Mouse Parallax Presisi pada OrbitStage secara utuh (agar medali tidak pernah bergeser keluar dari garis lingkaran!)
  const orbitStage = document.getElementById("orbitStage");

  if (!reducedMotion && orbitStage) {
    let targetX = 0, targetY = 0;
    let curX = 0, curY = 0;

    window.addEventListener(
      "mousemove",
      (e) => {
        targetX = (e.clientX / window.innerWidth - 0.5) * 14;
        targetY = (e.clientY / window.innerHeight - 0.5) * 14;
      },
      { passive: true }
    );

    function tickParallax() {
      curX += (targetX - curX) * 0.07;
      curY += (targetY - curY) * 0.07;
      orbitStage.style.transform = `translate3d(${curX.toFixed(1)}px, ${curY.toFixed(1)}px, 0)`;
      requestAnimationFrame(tickParallax);
    }
    requestAnimationFrame(tickParallax);
  }

  // Tombol Magnetic Luxury & 3D Tilt (hanya desktop pointer agar sentuhan HP tetap mulus)
  const isTouchMobile = window.innerWidth < 768;
  if (!reducedMotion && !isTouchMobile) {
    document.querySelectorAll(".magnetic-btn").forEach((btn) => {
      btn.addEventListener("mousemove", (e) => {
        const rect = btn.getBoundingClientRect();
        const x = (e.clientX - rect.left - rect.width / 2) * 0.22;
        const y = (e.clientY - rect.top - rect.height / 2) * 0.22;
        btn.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
      });
      btn.addEventListener("mouseleave", () => {
        btn.style.transform = "translate3d(0, 0, 0)";
      });
    });

    // 3D Perspective Tilt Halus pada Bento Cards
    document.querySelectorAll(".luxury-tilt-card, .bento-card").forEach((card) => {
      card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const rotY = ((x / rect.width) - 0.5) * 5;
        const rotX = ((y / rect.height) - 0.5) * -5;
        card.style.transform = `perspective(1000px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) translateY(-3px)`;
      });
      card.addEventListener("mouseleave", () => {
        card.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)";
      });
    });
  }

  // 3. GSAP ScrollTrigger: Hanya animasi halus di desktop; di HP langsung tampil penuh agar tidak pudar/blank
  if (!reducedMotion && !isTouchMobile && window.gsap && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);

    gsap.utils.toArray(".gs-reveal").forEach((el) => {
      gsap.fromTo(
        el,
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 95%",
            once: true
          }
        }
      );
    });
  }

  // 4. Count-Up Statistik (hanya untuk angka & hormati prefers-reduced-motion)
  const countEls = document.querySelectorAll(".count-up");
  if (reducedMotion) {
    countEls.forEach((el) => {
      const target = parseInt(el.getAttribute("data-target"), 10);
      if (!isNaN(target)) el.textContent = target;
    });
  } else {
    const countObs = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target;
            const target = parseInt(el.getAttribute("data-target"), 10);
            if (!isNaN(target)) {
              const duration = 900;
              const startTime = performance.now();
              function animateNum(now) {
                const progress = Math.min(1, (now - startTime) / duration);
                const eased = 1 - Math.pow(1 - progress, 3);
                el.textContent = Math.round(eased * target);
                if (progress < 1) {
                  requestAnimationFrame(animateNum);
                } else {
                  el.textContent = target;
                }
              }
              requestAnimationFrame(animateNum);
            }
            obs.unobserve(el);
          }
        });
      },
      { threshold: 0.35 }
    );
    countEls.forEach((el) => countObs.observe(el));
  }

  // 5. Penanda Menu Aktif pada Navbar
  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".nav-link");
  const secObs = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute("id");
          navLinks.forEach((link) => {
            link.classList.toggle("active", link.dataset.section === id);
          });
        }
      });
    },
    { rootMargin: "-30% 0px -60% 0px", threshold: 0 }
  );
  sections.forEach((s) => secObs.observe(s));

  // 6. Auto-Cycling Orbit Perguruan Spotlight (Membuat Penasaran di Hero)
  initOrbitAutoSpotlight();

  // 7. Luxury Cursor Follower & Scroll Gold Progress Bar
  initLuxuryCursorAndScrollBar(reducedMotion);

  // 8. Pin Cerita Interaktif pada Foto Bersama & Live Countdown Latihan Berikutnya
  initStoryPinsAndCountdown();

  // 9. Mode Gelap / Terang (Luxury Dark Mode Toggle)
  initThemeToggle();
}

function initThemeToggle() {
  const btn = document.getElementById("themeToggleBtn");
  const label = document.getElementById("themeToggleLabel");
  const eclipseWave = document.getElementById("themeEclipseWave");
  const root = document.documentElement;
  const STORAGE_KEY = "ukm_silat_usm_theme";

  function applyTheme(theme, animateTriggerEl) {
    if (animateTriggerEl && eclipseWave) {
      const rect = animateTriggerEl.getBoundingClientRect();
      eclipseWave.style.left = `${rect.left + rect.width / 2}px`;
      eclipseWave.style.top = `${rect.top + rect.height / 2}px`;
      eclipseWave.classList.remove("is-rippling");
      void eclipseWave.offsetWidth; // Reflow
      eclipseWave.classList.add("is-rippling");
    }

    if (theme === "dark") {
      root.setAttribute("data-theme", "dark");
      if (label) label.textContent = "Terang";
    } else {
      root.removeAttribute("data-theme");
      if (label) label.textContent = "Gelap";
    }

    // Beri efek denyut mekar pada medali orbit saat berganti mode
    if (animateTriggerEl && window.gsap) {
      gsap.fromTo(
        ".ipsi-center-node, .perguruan-circle",
        { scale: 0.86 },
        { scale: 1, duration: 0.65, stagger: 0.035, ease: "back.out(1.6)" }
      );
    }
  }

  const savedTheme = localStorage.getItem(STORAGE_KEY);
  if (savedTheme === "dark" || savedTheme === "light") {
    applyTheme(savedTheme, null);
  }

  if (btn) {
    btn.addEventListener("click", () => {
      const isDark = root.getAttribute("data-theme") === "dark";
      const nextTheme = isDark ? "light" : "dark";
      applyTheme(nextTheme, btn);
      localStorage.setItem(STORAGE_KEY, nextTheme);
    });
  }

  // Jalankan Kanvas Partikel Emas & Spotlight Kartu Khusus Mode Gelap
  initDarkModeExclusiveAnimations();
}

function initDarkModeExclusiveAnimations() {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // 1. Pelacak Posisi Kursor di Atas Setiap Kartu untuk Radial Golden Spotlight
  const spotlightCards = document.querySelectorAll(
    ".bento-card, .stat-bento-card, .perguruan-card, .champion-bento, .athlete-bento-card, .leader-card, .board-card-row, .tl-item-card, .agenda-bento-card"
  );
  spotlightCards.forEach((card) => {
    card.addEventListener(
      "mousemove",
      (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--card-mx", `${(e.clientX - rect.left).toFixed(1)}px`);
        card.style.setProperty("--card-my", `${(e.clientY - rect.top).toFixed(1)}px`);
      },
      { passive: true }
    );
  });

  if (reducedMotion) return;

  // 2. Kanvas Kunang-Kunang Emas & Jaring Konstelasi Kursor (Hanya Merender Saat Mode Gelap Aktif)
  const canvas = document.getElementById("darkAmbienceCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  let w = (canvas.width = window.innerWidth);
  let h = (canvas.height = window.innerHeight);

  window.addEventListener("resize", () => {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  });

  const particleCount = window.innerWidth < 768 ? 28 : 56;
  const particles = Array.from({ length: particleCount }, () => ({
    x: Math.random() * w,
    y: Math.random() * h,
    r: Math.random() * 2.1 + 0.8,
    vx: (Math.random() - 0.5) * 0.35,
    vy: -Math.random() * 0.45 - 0.12,
    alpha: Math.random() * 0.55 + 0.25,
    phase: Math.random() * Math.PI * 2,
    isCrimson: Math.random() < 0.28
  }));

  let mouseX = -9999;
  let mouseY = -9999;
  window.addEventListener(
    "mousemove",
    (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    },
    { passive: true }
  );

  function renderDarkParticles() {
    requestAnimationFrame(renderDarkParticles);
    // Hanya menggambar saat Mode Gelap aktif (hemat baterai & CPU di Mode Terang)
    if (document.documentElement.getAttribute("data-theme") !== "dark") return;

    ctx.clearRect(0, 0, w, h);

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.phase += 0.025;
      p.x += p.vx + Math.sin(p.phase) * 0.15;
      p.y += p.vy;

      if (p.y < -10) {
        p.y = h + 10;
        p.x = Math.random() * w;
      }
      if (p.x < -10) p.x = w + 10;
      if (p.x > w + 10) p.x = -10;

      const twinkle = p.alpha * (0.65 + 0.35 * Math.sin(p.phase * 1.5));

      // Gambar partikel cahaya emas / merah silat
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.isCrimson
        ? `rgba(215, 38, 61, ${twinkle.toFixed(2)})`
        : `rgba(232, 197, 120, ${twinkle.toFixed(2)})`;
      ctx.fill();

      // Hubungkan garis tipis emas dari partikel ke kursor jika jaraknya dekat
      const dx = p.x - mouseX;
      const dy = p.y - mouseY;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 145) {
        const lineAlpha = (1 - dist / 145) * 0.28;
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(mouseX, mouseY);
        ctx.strokeStyle = `rgba(197, 160, 89, ${lineAlpha.toFixed(3)})`;
        ctx.lineWidth = 0.8;
        ctx.stroke();
      }
    }
  }

  requestAnimationFrame(renderDarkParticles);
}

// Klik medali di Orbit Hero -> scroll mulus ke kartu perguruan & beri highlight kilau
window.scrollToPerguruanCard = function (index) {
  const card = document.getElementById(`perguruanCard-${index}`);
  if (!card) return;
  card.scrollIntoView({ behavior: "smooth", block: "center" });
  document.querySelectorAll(".perguruan-card").forEach((c) => c.classList.remove("is-highlighted-flash"));
  setTimeout(() => {
    card.classList.add("is-highlighted-flash");
    setTimeout(() => card.classList.remove("is-highlighted-flash"), 2400);
  }, 550);
};

function initOrbitAutoSpotlight() {
  const anchors = document.querySelectorAll(".perguruan-orbit-anchor");
  const spotlightNameEl = document.getElementById("spotlightPerguruanName");
  const spotlightBar = document.getElementById("orbitLiveSpotlight");
  const spotlightInfoBtn = document.getElementById("spotlightInfoBtn");
  const prevBtn = document.getElementById("spotlightPrevBtn");
  const nextBtn = document.getElementById("spotlightNextBtn");
  const dotsWrap = document.getElementById("spotlightDots");
  if (anchors.length === 0) return;

  let currentIdx = 0;
  let isPaused = false;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Render indikator titik carousel untuk setiap perguruan
  if (dotsWrap) {
    dotsWrap.innerHTML = Array.from(anchors)
      .map((_, i) => {
        const nama = (UKM_DATA.perguruan[i] && UKM_DATA.perguruan[i].nama) || `Perguruan ${i + 1}`;
        return `<button type="button" class="spotlight-dot" role="tab" aria-selected="${i === 0 ? "true" : "false"}" aria-label="Sorot ${escapeHtml(nama)}" data-dot-idx="${i}"></button>`;
      })
      .join("");
  }

  const dotBtns = dotsWrap ? dotsWrap.querySelectorAll(".spotlight-dot") : [];

  function setSpotlight(idx) {
    currentIdx = (idx + anchors.length) % anchors.length;
    anchors.forEach((a, i) => {
      a.classList.toggle("is-spotlighted", i === currentIdx);
      const spoke = document.getElementById(`orbitSpoke-${i}`);
      if (spoke) spoke.classList.toggle("is-active-spoke", i === currentIdx);
    });
    dotBtns.forEach((dot, i) => {
      const active = i === currentIdx;
      dot.classList.toggle("is-active", active);
      dot.setAttribute("aria-selected", String(active));
    });
    if (spotlightNameEl && UKM_DATA.perguruan[currentIdx]) {
      spotlightNameEl.textContent = `${String(currentIdx + 1).padStart(2, "0")}. ${UKM_DATA.perguruan[currentIdx].nama}`;
    }
  }

  setSpotlight(0);

  if (!reducedMotion) {
    setInterval(() => {
      if (!isPaused) {
        setSpotlight(currentIdx + 1);
      }
    }, 3000);
  }

  if (prevBtn) {
    prevBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      setSpotlight(currentIdx - 1);
    });
  }
  if (nextBtn) {
    nextBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      setSpotlight(currentIdx + 1);
    });
  }
  dotBtns.forEach((dot) => {
    dot.addEventListener("click", (e) => {
      e.stopPropagation();
      const idx = parseInt(dot.getAttribute("data-dot-idx"), 10);
      if (!isNaN(idx)) setSpotlight(idx);
    });
  });

  anchors.forEach((a, idx) => {
    a.addEventListener("mouseenter", () => {
      isPaused = true;
      setSpotlight(idx);
    });
    a.addEventListener("mouseleave", () => {
      isPaused = false;
    });
  });

  if (spotlightBar) {
    spotlightBar.addEventListener("mouseenter", () => {
      isPaused = true;
    });
    spotlightBar.addEventListener("mouseleave", () => {
      isPaused = false;
    });
  }

  if (spotlightInfoBtn) {
    spotlightInfoBtn.addEventListener("click", () => {
      window.scrollToPerguruanCard(currentIdx);
    });
  }
}

function initLuxuryCursorAndScrollBar(reducedMotion) {
  const progressLine = document.getElementById("scrollGoldProgress");
  window.addEventListener(
    "scroll",
    () => {
      if (!progressLine) return;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? (window.scrollY / docHeight) * 100 : 0;
      progressLine.style.width = `${Math.min(100, Math.max(0, pct))}%`;
    },
    { passive: true }
  );

  if (reducedMotion) return;
  const dot = document.getElementById("luxCursorDot");
  const halo = document.getElementById("luxCursorHalo");
  if (!dot || !halo) return;

  let mx = window.innerWidth / 2, my = window.innerHeight / 2;
  let hx = mx, hy = my;

  window.addEventListener(
    "mousemove",
    (e) => {
      mx = e.clientX;
      my = e.clientY;
      dot.style.left = `${mx}px`;
      dot.style.top = `${my}px`;
    },
    { passive: true }
  );

  function loopHalo() {
    hx += (mx - hx) * 0.16;
    hy += (my - hy) * 0.16;
    halo.style.left = `${hx}px`;
    halo.style.top = `${hy}px`;
    requestAnimationFrame(loopHalo);
  }
  requestAnimationFrame(loopHalo);

  document
    .querySelectorAll("a, button, .perguruan-orbit-anchor, .story-pin, .bento-card, .perguruan-card")
    .forEach((el) => {
      el.addEventListener("mouseenter", () => document.body.classList.add("cursor-expanded"));
      el.addEventListener("mouseleave", () => document.body.classList.remove("cursor-expanded"));
    });
}

function initStoryPinsAndCountdown() {
  // Toggle pin cerita saat diklik di mobile/desktop
  const pins = document.querySelectorAll(".story-pin");
  pins.forEach((pin) => {
    pin.addEventListener("click", (e) => {
      e.stopPropagation();
      const alreadyOpen = pin.classList.contains("is-open");
      pins.forEach((p) => p.classList.remove("is-open"));
      if (!alreadyOpen) pin.classList.add("is-open");
    });
  });

  document.addEventListener("click", () => {
    pins.forEach((p) => p.classList.remove("is-open"));
  });

  // Hitung mundur otomatis ke jadwal latihan terdekat: Senin (1) atau Selasa (2) jam 18:00 - 20:00 WIB
  function isSessionLiveNow(now) {
    const day = now.getDay();
    if (day !== 1 && day !== 2) return false;
    const minsFromMidnight = now.getHours() * 60 + now.getMinutes();
    return minsFromMidnight >= 18 * 60 && minsFromMidnight < 20 * 60;
  }

  function getNextTrainingDate(now) {
    const candidates = [1, 2]; // 1 = Senin, 2 = Selasa
    let bestDate = null;

    for (let offsetDays = 0; offsetDays <= 7; offsetDays++) {
      const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + offsetDays, 18, 0, 0, 0);
      if (candidates.includes(d.getDay()) && d.getTime() > now.getTime()) {
        bestDate = d;
        break;
      }
    }
    return bestDate || new Date(now.getTime() + 86400000);
  }

  function updateCountdown() {
    const dEl = document.getElementById("cdDays");
    const hEl = document.getElementById("cdHours");
    const mEl = document.getElementById("cdMins");
    const sEl = document.getElementById("cdSecs");
    const labelEl = document.getElementById("countdownStatusLabel");
    const subEl = document.getElementById("countdownSessionSub");
    const boxesEl = document.getElementById("trainingCountdownBoxes");
    const liveBannerEl = document.getElementById("countdownLiveBanner");
    const wrapEl = document.getElementById("liveTrainingCountdown");
    if (!dEl || !hEl || !mEl || !sEl) return;

    const now = new Date();
    const isLive = isSessionLiveNow(now);

    if (isLive) {
      if (labelEl) labelEl.textContent = "Sesi latihan sedang berlangsung";
      if (subEl) subEl.textContent = "Auditorium USM • 18.00 – 20.00 WIB";
      if (boxesEl) boxesEl.hidden = true;
      if (liveBannerEl) liveBannerEl.hidden = false;
      if (wrapEl) wrapEl.classList.add("is-live");
      dEl.textContent = "00";
      hEl.textContent = "00";
      mEl.textContent = "00";
      sEl.textContent = "00";
      return;
    }

    if (boxesEl) boxesEl.hidden = false;
    if (liveBannerEl) liveBannerEl.hidden = true;
    if (wrapEl) wrapEl.classList.remove("is-live");

    const target = getNextTrainingDate(now);
    const diff = Math.max(0, target.getTime() - now.getTime());

    const days = Math.max(0, Math.floor(diff / (1000 * 60 * 60 * 24)));
    const hours = Math.max(0, Math.floor((diff / (1000 * 60 * 60)) % 24));
    const mins = Math.max(0, Math.floor((diff / 1000 / 60) % 60));
    const secs = Math.max(0, Math.floor((diff / 1000) % 60));

    dEl.textContent = String(days).padStart(2, "0");
    hEl.textContent = String(hours).padStart(2, "0");
    mEl.textContent = String(mins).padStart(2, "0");
    sEl.textContent = String(secs).padStart(2, "0");

    if (labelEl) {
      labelEl.textContent = "Sesi latihan berikut";
    }
    if (subEl) {
      const dayName = target.getDay() === 1 ? "Senin" : "Selasa";
      subEl.textContent = `${dayName}, 18.00 WIB · Auditorium USM`;
    }
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);
}

document.addEventListener("DOMContentLoaded", () => {
  renderPage();
  initAnimationsAndEvents();
});
})();
