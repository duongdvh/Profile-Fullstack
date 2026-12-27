(() => {
  "use strict";

  // Edit profile content and project goals here. Keep page markup and styles separate.
  const PROFILE_DATA = {
    person: {
      firstName: "Đào Văn",
      displayName: "Hải Dương",
      aliases: ["HAI DUONG", "HACKATO"],
      aliasHandle: "@hackato",
      role: "FREELANCER · AI × WEB",
      eyebrow: "Freelancer · Từ ý tưởng đến giá trị · AI đồng hành",
      heroSummary: "Bạn có ý tưởng? Mình cùng AI tìm cách biến nó thành giá trị thực tế — từ video, website và nội dung số đến giải pháp cho những vấn đề cụ thể.",
      heroChips: ["Freelancer · AI × Web", "Tạo video & nội dung bằng AI", "Website · Giải quyết vấn đề", "HACKATO · @hackato"],
      about: "Mình là sinh viên IT tại UTH. Trong công việc freelance, mình ứng dụng AI để tạo video, nội dung, website, hướng dẫn kỹ năng AI và tìm giải pháp cho những vấn đề thực tế.",
      aboutSubtitle: "Một sinh viên IT thích khám phá cách công nghệ có thể giúp mọi người làm được nhiều điều hơn.",
      imageAlt: "Ảnh chân dung Hải Dương",
      footerLine: "HACKATO · Freelancer AI × Web"
    },
    photos: {
      directory: "./images/",
      prefix: "picture",
      extension: "jpg",
      maxNumber: 50,
      batchSize: 6,
      missingLimit: 6,
      intervalMs: 5200
    },
    quotes: {
      intervalMs: 5000,
      items: [
        "Mình dùng AI để biến câu hỏi thành bước đi đầu tiên.",
        "AI giúp mình thử nhanh; tư duy giúp mình chọn đúng hướng.",
        "Từ một ý tưởng nhỏ, cùng AI dựng nên bản đầu tiên.",
        "Mình không chỉ hỏi AI — mình cùng AI làm đến khi ra sản phẩm.",
        "AI mở rộng khả năng; sự tò mò giữ mình tiến về phía trước.",
        "Mỗi lần thử với AI là một cơ hội học thêm điều mới.",
        "Mình biến việc khó thành từng bước rõ ràng cùng AI.",
        "AI đồng hành từ phác thảo, xây dựng đến hoàn thiện."
      ]
    },
    biographyHeading: "Chào bạn, mình là Dương",
    focusIntro: "Chỉ cần có ý tưởng, mình cùng AI sẽ tìm cách đưa nó thành một kết quả hữu ích.",
    focus: [
      { code: "CREATE", title: "Tạo video & nội dung số", description: "Dùng AI hỗ trợ phát triển ý tưởng thành video và nội dung phù hợp mục tiêu." },
      { code: "BUILD", title: "Phát triển web với AI", description: "Biến ý tưởng thành website và sản phẩm số rõ ràng, dễ sử dụng." },
      { code: "SOLVE", title: "Giải quyết vấn đề cùng AI", description: "Chia nhỏ việc cần làm, thử cách tiếp cận và hướng dẫn kỹ năng AI thực tế." }
    ],
    skills: [
      { icon: "⌘", title: "Phát triển web", description: "HTML · CSS · JavaScript · responsive UI", state: "BUILD" },
      { icon: "⌁", title: "Công cụ & quy trình", description: "Node.js · Python · Git · GitHub", state: "SHIP" },
      { icon: "✳", title: "Ứng dụng AI", description: "Prompting · Codex · Claude · AI-assisted workflow", state: "AI × WORK" },
      { icon: "↗", title: "Tạo sản phẩm", description: "Làm rõ nhu cầu · thử nghiệm nhanh · cải tiến trải nghiệm", state: "ITERATE" }
    ],
    skillsNote: "Mình cập nhật kỹ năng qua từng sản phẩm và dự án thực tế.",
    approach: [
      { title: "01 · Hiểu việc cần làm", description: "Làm rõ mục tiêu và người sẽ sử dụng." },
      { title: "02 · Dùng AI để thử nhanh", description: "Tạo bản đầu, quan sát và điều chỉnh." },
      { title: "03 · Hoàn thiện rồi chia sẻ", description: "Ưu tiên trải nghiệm dễ hiểu, hữu ích." }
    ],
    projects: [
      {
        name: "SkillLoop",
        status: "Đang phát triển",
        goal: "Giúp mọi người học kỹ năng bằng mục tiêu nhỏ, lộ trình thực hành, AI Coach và cộng đồng; hướng tới lưu tiến độ khi cấu hình Supabase.",
        repoUrl: "https://github.com/duongdvh/SkillLoop"
      },
      {
        name: "Gọn",
        status: "Đang mở rộng",
        goal: "Gom tiện ích số và công cụ Idea → AI vào một website dễ dùng, ưu tiên riêng tư và xử lý tệp ngay trên thiết bị.",
        websiteUrl: "https://duongdvh.github.io/Gon/",
        repoUrl: "https://github.com/duongdvh/Gon"
      }
    ],
    upcomingPlans: [
      {
        name: "Video & nội dung cùng AI",
        status: "Ý tưởng mở · tìm cộng sự",
        goal: "Cùng người sáng tạo hoặc đội nhóm thử quy trình biến ý tưởng thành video và nội dung số. Mình muốn kết nối với người có ý tưởng, câu chuyện hoặc tệp khán giả cần phục vụ."
      },
      {
        name: "Tiện ích AI cho công việc",
        status: "Ý tưởng mở · tìm cộng sự",
        goal: "Chọn một việc lặp lại trong học tập hoặc công việc, rồi cùng thử cách dùng AI và web để đơn giản hóa. Mình muốn nghe vấn đề thực tế từ người dùng tiềm năng."
      },
      {
        name: "Chia sẻ kỹ năng AI thực hành",
        status: "Kế hoạch · mở kết nối",
        goal: "Phát triển nội dung hướng dẫn dễ áp dụng cho người mới. Mình sẵn sàng kết nối với người muốn cùng xây dựng chủ đề hoặc tổ chức buổi chia sẻ."
      }
    ],
    futureFeatures: [
      { code: "01 — PROJECT FINDER", title: "Bộ lọc dự án", description: "Lọc sản phẩm theo lĩnh vực, công nghệ và trạng thái để người xem tìm đúng điều họ quan tâm." },
      { code: "02 — NOTES", title: "Góc chia sẻ kiến thức", description: "Đăng ghi chú ngắn về AI, cách làm website và những bài học rút ra từ công việc freelance." },
      { code: "03 — QUICK CONTACT", title: "Gửi yêu cầu hợp tác", description: "Biểu mẫu gọn để người xem mô tả mục tiêu, phạm vi và cách muốn cùng triển khai." }
    ],
    collaboration: {
      summary: "Mình mong được kết nối với người muốn tạo video, nội dung số, website hoặc tìm cách giải quyết công việc cùng AI.",
      topics: ["Ý tưởng video & nội dung số", "Website & sản phẩm số", "Giải pháp AI cho công việc", "Chia sẻ kỹ năng AI", "Góp ý và trao đổi ý tưởng"],
      currentTools: {
        label: "CÔNG CỤ AI ĐANG ĐỒNG HÀNH",
        title: "Claude & Codex trong quy trình",
        description: "Claude và Codex hỗ trợ mình nghiên cứu, lên ý tưởng, xây dựng và rà soát sản phẩm. Mình chọn hướng đi, kiểm tra đầu ra và chịu trách nhiệm với kết quả cuối.",
        tools: ["Claude", "Codex AI"]
      },
      futurePartners: {
        label: "✦ SẮP KẾT NỐI",
        title: "Đối tác tiếp theo có thể là bạn",
        description: "Mình luôn cởi mở với cá nhân hoặc đội nhóm muốn cùng thử nghiệm AI, xây web hay chia sẻ kỹ năng. Các đối tác mới sẽ được cập nhật tại đây.",
        linkLabel: "Mở lời hợp tác"
      }
    },
    contacts: [
      { type: "link", label: "Telegram · @hackatoo", href: "https://t.me/hackatoo" },
      { type: "alias", label: "Biệt danh", value: "HACKATO · @hackato" },
      { type: "link", label: "duongdvh.py@gmail.com", href: "mailto:duongdvh.py@gmail.com" },
      { type: "link", label: "Kết nối qua Zalo ↗", href: "https://zalo.me/0399839304" }
    ]
  };

  // Set this to a public read-only JSON endpoint when a backend is introduced.
  // The static config remains the fallback so the GitHub Pages site works without a server.
  const PROFILE_API_URL = "/api/profile";

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function mergeData(base, override) {
    if (Array.isArray(override)) return override;
    if (!override || typeof override !== "object") return override === undefined ? base : override;
    const merged = { ...base };
    for (const [key, value] of Object.entries(override)) {
      merged[key] = value && typeof value === "object" && !Array.isArray(value)
        ? mergeData(base?.[key] || {}, value)
        : value;
    }
    return merged;
  }

  async function loadProfileData() {
    if (!PROFILE_API_URL) return PROFILE_DATA;
    try {
      const response = await fetch(PROFILE_API_URL, { headers: { Accept: "application/json" } });
      if (!response.ok) throw new Error("Profile API returned " + response.status);
      return mergeData(PROFILE_DATA, await response.json());
    } catch (error) {
      console.warn("Using local profile data because the API could not be loaded.", error);
      return PROFILE_DATA;
    }
  }

  function element(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function setText(selector, text) {
    const node = document.querySelector(selector);
    if (node && text !== undefined && text !== null) node.textContent = text;
  }

  function externalLink(label, href) {
    const link = element("a", "", label);
    link.href = href;
    if (href.startsWith("http")) {
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    }
    return link;
  }

  function renderChips(container, items) {
    if (!container) return;
    container.replaceChildren(...items.map(item => element("span", "chip", item)));
  }

  function renderCards(container, items, type) {
    if (!container) return;
    const cards = items.map((item, index) => {
      const card = element("article", type === "skill" ? "skill-card" : "card");
      if (type === "skill") {
        card.append(element("span", "skill-icon", item.icon));
        const content = element("div");
        content.append(element("h3", "", item.title), element("p", "", item.description));
        card.append(content, element("span", "skill-state", item.state));
        return card;
      }
      card.append(element("span", "number", item.code));
      const arrow = element("span", "arrow", "↗");
      arrow.setAttribute("aria-hidden", "true");
      card.append(arrow, element("h3", "", item.title), element("p", "", item.description));
      return card;
    });
    container.replaceChildren(...cards);
  }

  function renderSteps(container, items) {
    if (!container) return;
    container.replaceChildren(...items.map(item => {
      const step = element("div", "step");
      step.append(element("b", "", item.title), element("span", "", item.description));
      return step;
    }));
  }

  function renderProjects(container, projects) {
    if (!container) return;
    container.replaceChildren(...projects.map(project => {
      const row = element("tr", "project-row");
      const nameCell = element("td", "project-name-cell");
      nameCell.dataset.label = "Tên dự án";
      nameCell.append(element("strong", "project-name", project.name));
      if (project.status) nameCell.append(element("span", "project-status", project.status));
      const links = element("div", "project-links");
      if (project.websiteUrl) links.append(externalLink("Mở website ↗", project.websiteUrl));
      if (project.repoUrl) links.append(externalLink("Mã nguồn ↗", project.repoUrl));
      if (links.childElementCount) nameCell.append(links);
      const goalCell = element("td", "project-goal-cell", project.goal);
      goalCell.dataset.label = "Mục tiêu hướng đến";
      row.append(nameCell, goalCell);
      return row;
    }));
  }

  function renderUpcoming(container, plans) {
    if (!container) return;
    container.replaceChildren(...plans.map(plan => {
      const row = element("tr", "project-row roadmap-row");
      const nameCell = element("td", "project-name-cell");
      nameCell.dataset.label = "Hướng dự án";
      nameCell.append(element("strong", "project-name", plan.name));
      if (plan.status) nameCell.append(element("span", "project-status", plan.status));
      const goalCell = element("td", "project-goal-cell", plan.goal);
      goalCell.dataset.label = "Mục tiêu & lời mời hợp tác";
      row.append(nameCell, goalCell);
      return row;
    }));
  }

  function renderPartners(container, collaboration) {
    if (!container) return;
    const current = element("article", "partner-card partner-current");
    const currentLabel = element("span", "partner-kicker", collaboration.currentTools.label);
    currentLabel.prepend(element("i", "pulse-dot"));
    current.append(currentLabel, element("h3", "", collaboration.currentTools.title), element("p", "", collaboration.currentTools.description));
    const toolList = element("div", "partner-tools");
    collaboration.currentTools.tools.forEach(tool => toolList.append(element("span", "", tool)));
    current.append(toolList);

    const future = element("article", "partner-card partner-open");
    future.append(element("span", "partner-kicker", collaboration.futurePartners.label));
    future.append(element("h3", "", collaboration.futurePartners.title), element("p", "", collaboration.futurePartners.description));
    const futureLink = element("a", "", "");
    futureLink.href = "#contact";
    futureLink.append(document.createTextNode(collaboration.futurePartners.linkLabel + " "), element("span", "", "↗"));
    futureLink.lastElementChild.setAttribute("aria-hidden", "true");
    future.append(futureLink);
    container.replaceChildren(current, future);
  }

  function renderContacts(container, contacts) {
    if (!container) return;
    const nodes = contacts.map(contact => {
      if (contact.type === "alias") {
        const alias = element("span", "contact-alias");
        alias.append(document.createTextNode(contact.label + " · "));
        const strong = element("strong", "", contact.value);
        alias.append(strong);
        return alias;
      }
      return externalLink(contact.label, contact.href);
    });
    container.replaceChildren(...nodes);
  }

  function renderProfile(data) {
    const fullName = data.person.firstName + " " + data.person.displayName;
    document.title = fullName + " · AI × Web";
    setText("#hero-name-first", data.person.firstName);
    setText("#hero-name-last", data.person.displayName + ".");
    setText("#header-role", data.person.role);
    setText("#hero-eyebrow", data.person.eyebrow);
    setText("#hero-summary", data.person.heroSummary);
    setText("#identity-handle", data.person.aliasHandle);
    const banner = document.querySelector("#identity-banner");
    if (banner) banner.setAttribute("aria-label", fullName + ", " + data.person.aliases.join(", ") + ", biệt danh " + data.person.aliasHandle);
    document.querySelectorAll("[data-identity-rotation]").forEach(node => {
      node.dataset.identityRotation = data.person.aliases.join("|");
      node.textContent = data.person.aliases[0];
    });
    renderChips(document.querySelector("#hero-chips"), data.person.heroChips);
    const portrait = document.querySelector("#portrait");
    if (portrait) portrait.alt = data.person.imageAlt;
    setText("#about-heading", data.biographyHeading);
    setText("#about-subtitle", data.person.aboutSubtitle);
    setText("#about-summary", data.person.about);
    setText("#focus-summary", data.focusIntro);
    renderCards(document.querySelector("#focus-cards"), data.focus, "focus");
    renderCards(document.querySelector("#skill-cards"), data.skills, "skill");
    setText("#skills-note", data.skillsNote);
    renderSteps(document.querySelector("#approach-steps"), data.approach);
    renderProjects(document.querySelector("#project-rows"), data.projects);
    renderUpcoming(document.querySelector("#roadmap-rows"), data.upcomingPlans);
    renderCards(document.querySelector("#future-feature-cards"), data.futureFeatures, "focus");
    setText("#collaboration-summary", data.collaboration.summary);
    renderChips(document.querySelector("#collaboration-topics"), data.collaboration.topics);
    renderPartners(document.querySelector("#partner-cards"), data.collaboration);
    renderContacts(document.querySelector("#contact-links"), data.contacts);
    setText("#footer-copy", "© " + new Date().getFullYear() + " " + fullName + " · " + data.person.footerLine);
  }

  function setupIdentityRotation(data) {
    const targets = [...document.querySelectorAll("[data-identity-rotation]")];
    if (reducedMotion || targets.length < 1) return;
    let index = 0;
    window.setInterval(() => {
      if (document.hidden) return;
      index = (index + 1) % data.person.aliases.length;
      targets.forEach(target => {
        target.classList.remove("is-changing");
        void target.offsetWidth;
        target.textContent = data.person.aliases[index];
        target.classList.add("is-changing");
      });
    }, 2600);
  }

  async function discoverPhotoPaths(settings) {
    if (Array.isArray(settings.files) && settings.files.length) {
      return settings.files.map(filename => settings.directory + filename);
    }
    const found = [];
    let consecutiveMissing = 0;
    for (let first = 0; first <= settings.maxNumber && consecutiveMissing < settings.missingLimit; first += settings.batchSize) {
      const indexes = Array.from({ length: Math.min(settings.batchSize, settings.maxNumber - first + 1) }, (_, offset) => first + offset);
      const paths = await Promise.all(indexes.map(async index => {
        const suffix = index === 0 ? "" : String(index);
        const path = settings.directory + settings.prefix + suffix + "." + settings.extension;
        try {
          const response = await fetch(path, { method: "HEAD", cache: "force-cache" });
          return response.ok ? path : null;
        } catch (_) {
          return null;
        }
      }));
      for (const path of paths) {
        if (path) {
          found.push(path);
          consecutiveMissing = 0;
        } else {
          consecutiveMissing += 1;
          if (consecutiveMissing >= settings.missingLimit) break;
        }
      }
    }
    return found;
  }

  async function setupPhotoCarousel(settings) {
    const photoPaths = await discoverPhotoPaths(settings);
    if (!photoPaths.length) photoPaths.push(settings.directory + settings.prefix + "." + settings.extension);
    const portrait = document.getElementById("portrait");
    const caption = document.getElementById("photo-caption");
    if (!portrait || !caption) return;
    let previous = null;
    try {
      const stored = sessionStorage.getItem("duong-profile-photo");
      if (stored !== null) previous = Number(stored);
    } catch (_) {}
    const choices = photoPaths.map((_, index) => index).filter(index => index !== previous);
    let activePhoto = choices[Math.floor(Math.random() * choices.length)];
    let activeRequest = 0;

    function showPhoto(index, animate) {
      activePhoto = (index + photoPaths.length) % photoPaths.length;
      const request = ++activeRequest;
      const image = new Image();
      let updated = false;
      const update = () => {
        if (updated || request !== activeRequest) return;
        updated = true;
        portrait.src = photoPaths[activePhoto];
        caption.textContent = "Khoảnh khắc " + String(activePhoto + 1).padStart(2, "0");
        portrait.classList.remove("swapping");
        try { sessionStorage.setItem("duong-profile-photo", String(activePhoto)); } catch (_) {}
      };
      if (animate && !reducedMotion) portrait.classList.add("swapping");
      image.onload = update;
      image.onerror = () => {
        if (request === activeRequest) {
          portrait.classList.remove("swapping");
          caption.textContent = "Ảnh chưa tải được";
        }
      };
      image.src = photoPaths[activePhoto];
      if (image.complete && image.naturalWidth > 0) update();
    }

    showPhoto(activePhoto, false);
    document.getElementById("next-photo")?.addEventListener("click", () => showPhoto(activePhoto + 1, true));
    document.getElementById("prev-photo")?.addEventListener("click", () => showPhoto(activePhoto - 1, true));
    portrait.closest(".portrait-card")?.addEventListener("click", () => showPhoto(activePhoto + 1, true));

    const pauseButton = document.getElementById("pause-photos");
    let paused = reducedMotion;
    let photoTimer = null;
    function updatePauseButton() {
      if (!pauseButton) return;
      pauseButton.setAttribute("aria-pressed", String(paused));
      pauseButton.textContent = paused ? "▶" : "Ⅱ";
      pauseButton.setAttribute("aria-label", paused ? "Tiếp tục tự chuyển ảnh" : "Tạm dừng tự chuyển ảnh");
      pauseButton.title = paused ? "Tiếp tục tự chuyển ảnh" : "Tạm dừng tự chuyển ảnh";
    }
    function startCarousel() {
      if (photoTimer) window.clearInterval(photoTimer);
      if (!paused && !document.hidden) photoTimer = window.setInterval(() => showPhoto(activePhoto + 1, true), settings.intervalMs);
    }
    updatePauseButton();
    startCarousel();
    pauseButton?.addEventListener("click", () => {
      paused = !paused;
      updatePauseButton();
      startCarousel();
    });
    document.addEventListener("visibilitychange", startCarousel);
  }

  function setupNavigation() {
    const menuButton = document.getElementById("menu-toggle");
    const nav = document.getElementById("site-nav");
    menuButton?.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      menuButton.setAttribute("aria-expanded", String(open));
    });
    nav?.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
      nav.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
    }));
    document.addEventListener("keydown", event => {
      if (event.key === "Escape" && nav?.classList.contains("open")) {
        nav.classList.remove("open");
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.focus();
      }
    });
  }

  function setupScrollEffects() {
    const progress = document.getElementById("scroll-progress");
    const backTop = document.getElementById("back-top");
    if (!progress || !backTop) return;
    let scheduled = false;
    function updateScroll() {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.transform = "scaleX(" + (max > 0 ? window.scrollY / max : 0) + ")";
      backTop.classList.toggle("visible", window.scrollY > 480);
      scheduled = false;
    }
    window.addEventListener("scroll", () => {
      if (!scheduled) {
        scheduled = true;
        window.requestAnimationFrame(updateScroll);
      }
    }, { passive: true });
    updateScroll();
    backTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" }));
  }

  function setupRevealAndSectionNav() {
    const nav = document.getElementById("site-nav");
    if (!("IntersectionObserver" in window)) {
      document.querySelectorAll(".reveal").forEach(section => section.classList.add("visible"));
      return;
    }
    const revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: .12 });
    document.querySelectorAll(".reveal").forEach(section => revealObserver.observe(section));

    const sectionLinks = [...(nav?.querySelectorAll("a") || [])];
    const sectionObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        sectionLinks.forEach(link => {
          if (link.hash === "#" + entry.target.id) link.setAttribute("aria-current", "location");
          else link.removeAttribute("aria-current");
        });
      });
    }, { rootMargin: "-25% 0px -65% 0px" });
    sectionLinks.forEach(link => {
      const section = document.querySelector(link.hash);
      if (section) sectionObserver.observe(section);
    });
  }

  function startQuoteRotation(data) {
    const quote = document.getElementById("ai-quote");
    if (!quote || reducedMotion || data.quotes.items.length < 2) return;
    let index = 0;
    window.setInterval(() => {
      if (document.hidden) return;
      index = (index + 1) % data.quotes.items.length;
      quote.classList.add("quote-changing");
      window.setTimeout(() => {
        quote.textContent = data.quotes.items[index];
        quote.classList.remove("quote-changing");
      }, 180);
    }, data.quotes.intervalMs);
  }

  async function initialize() {
    document.documentElement.classList.add("js-ready");
    renderProfile(PROFILE_DATA);
    setupNavigation();
    setupScrollEffects();
    setupRevealAndSectionNav();
    setupIdentityRotation(PROFILE_DATA);
    startQuoteRotation(PROFILE_DATA);
    setupPhotoCarousel(PROFILE_DATA.photos).catch(error => console.error("Could not start photo carousel.", error));
    const profileData = await loadProfileData();
    if (profileData !== PROFILE_DATA) renderProfile(profileData);
  }

  initialize();
})();
