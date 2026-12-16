const exhibitionGroups = [
  [
    [null, ["01", "오지원"], ["02", "김태리"]],
    [null, ["03", "오세훈"], ["04", "김예서"]],
  ],
  [
    [["05", "이지윤"], ["06", "배윤아"], ["07", "이주향"]],
    [["08", "채민서"], ["09", "최예원"], ["10", "이태희"]],
  ],
  [
    [["11", "정유민"], ["12", "정혜윤"], ["13", "지성혁"]],
    [["14", "이주현"], ["15", "이현승"], ["16", "오성연"]],
  ],
  [
    [["17", "박희아"], ["18", "엥흐진"], ["19", "박서연"]],
    [["20", "크세니아"], ["21", "유민주"], ["22", "김도경"]],
  ],
];

const letteringLabels = { gak: "각", yang: "양", kan: "칸" };
const letteringRows = [
  [["gak", "black"], ["yang", "black"], ["gak", "black"]],
  [["kan", "black"], ["gak", "white"], ["yang", "white"]],
  [["gak", "white"], ["kan", "white"], ["gak", "black"]],
  [["yang", "black"], ["gak", "black"], ["kan", "black"]],
];

const query = new URLSearchParams(location.search);
const pageDestinationKey = "exhibition-page-destination";
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

function isRegularLinkClick(event, link) {
  return !event.defaultPrevented && event.button === 0 &&
    !event.altKey && !event.ctrlKey && !event.metaKey && !event.shiftKey &&
    (!link.target || link.target === "_self");
}

function markPageArrival(destination) {
  try {
    sessionStorage.setItem(pageDestinationKey, destination);
  } catch {
    // 페이지 이동은 브라우저 저장소를 사용할 수 없어도 동작합니다.
  }
}

function animatePageArrival() {
  try {
    const destination = sessionStorage.getItem(pageDestinationKey);
    sessionStorage.removeItem(pageDestinationKey);
    if (destination === location.href && !reducedMotion.matches) {
      document.querySelector("main")?.classList.add("page-enter");
    }
  } catch {
    // 페이지 이동은 브라우저 저장소를 사용할 수 없어도 동작합니다.
  }
}

function workImagePath(id, view) {
  if (view === "poster") return `./assets/works/srgb/${id}-poster.png`;
  return `./assets/works/${id}-${view}.jpg`;
}

function makeTile(kind, path, label, { studentId, alternatePath } = {}) {
  const tile = document.createElement(studentId ? "a" : "button");
  tile.className = `asset exhibition-tile exhibition-${kind}`;
  if (studentId) {
    tile.id = `student-${studentId}`;
    tile.href = `./locker.html?student=${studentId}`;
    tile.setAttribute("aria-label", `${label} 작업 열어보기`);
  }

  const image = document.createElement("img");
  image.alt = "";
  if (studentId) image.loading = "lazy";
  image.src = path;
  const fallback = document.createElement("span");
  fallback.className = "asset-fallback";
  fallback.textContent = label;
  tile.append(image, fallback);

  if (alternatePath) {
    tile.classList.add("exhibition-keyvisual");
    tile.type = "button";
    tile.disabled = true;
    tile.setAttribute("aria-label", `${label} 색 반전`);
    tile.setAttribute("aria-pressed", "false");

    const alternate = document.createElement("img");
    alternate.className = "exhibition-keyvisual-alternate";
    alternate.alt = "";
    alternate.src = alternatePath;
    tile.append(alternate);
    Promise.all([image.decode(), alternate.decode()]).then(() => {
      tile.disabled = false;
    }, () => {
      // 두 버전이 모두 있어야 색을 전환할 수 있습니다.
    });
    tile.addEventListener("click", () => {
      tile.setAttribute("aria-pressed", String(tile.getAttribute("aria-pressed") === "false"));
    });
  }

  const cell = document.createElement("li");
  cell.append(tile);
  return cell;
}

function renderExhibition(scroll) {
  const strip = scroll.querySelector(".exhibition-strip");
  for (const [index, rows] of exhibitionGroups.entries()) {
    const group = document.createElement("ul");
    group.className = "exhibition-group";
    group.setAttribute("aria-label", `사물함 ${index + 1}번째 구역`);
    for (const [row, entries] of rows.entries()) {
      for (const student of entries) {
        if (student) {
          const [id, name] = student;
          group.append(makeTile("student", workImagePath(id, "poster"), name, { studentId: id }));
        } else {
          const posterPath = `./assets/works/exhibition-poster-${row + 1}`;
          group.append(makeTile("poster", `${posterPath}.svg`, `전시 대표 포스터 ${row + 1}`, {
            alternatePath: `${posterPath}-inverted.svg`,
          }));
        }
      }
    }
    for (const [letter, tone] of letteringRows[index]) {
      const path = `./assets/lettering/${letter}-${tone}.svg`;
      const otherTone = tone === "black" ? "white" : "black";
      const cell = makeTile("letter", path, letteringLabels[letter], {
        alternatePath: `./assets/lettering/${letter}-${otherTone}.svg`,
      });
      cell.dataset.tone = tone;
      group.append(cell);
    }
    strip.append(group);
  }

  scroll.addEventListener("click", (event) => {
    const link = event.target.closest(".exhibition-student");
    if (!link) return;
    const href = new URL(link.href);
    href.searchParams.set("left", scroll.scrollLeft);
    link.href = href;
    history.replaceState({ ...history.state, exhibitionLeft: scroll.scrollLeft }, "");
    if (isRegularLinkClick(event, link) && !reducedMotion.matches) {
      markPageArrival(link.href);
    }
  });

  const navigation = performance.getEntriesByType("navigation")[0];
  if (navigation?.type === "reload") {
    history.scrollRestoration = "manual";
    history.replaceState({ ...history.state, exhibitionLeft: 0 }, "");
    window.addEventListener("pageshow", () => {
      scroll.scrollLeft = 0;
      window.scrollTo(0, 0);
    }, { once: true });
    return;
  }

  const savedLeft = history.state?.exhibitionLeft ?? readScrollPosition();
  if (savedLeft !== null) {
    scroll.scrollLeft = savedLeft;
  } else {
    const target = document.getElementById(location.hash.slice(1));
    const group = target?.closest(".exhibition-group");
    if (group) scroll.scrollLeft = group.offsetLeft;
  }
}

function readScrollPosition() {
  if (!query.has("left")) return null;
  const left = Number(query.get("left"));
  return Number.isFinite(left) && left >= 0 ? left : null;
}

function alignExhibitionMenu(menu, exhibition) {
  const [first, second] = exhibition.querySelector(".exhibition-group").children;
  const lettering = document.querySelector(".explore-lettering");
  const align = () => {
    const menuBox = menu.getBoundingClientRect();
    const firstBox = first.getBoundingClientRect();
    const secondBox = second.getBoundingClientRect();
    const railLeft = exhibition.getBoundingClientRect().left;
    const letteringBox = lettering.getBoundingClientRect();
    // ‘열’ 외곽선은 레터링 너비의 약 62% 지점에서 끝납니다.
    const letteringEnd = letteringBox.left + letteringBox.width * 0.62 + 0.5;
    const panelWidth = Math.max(secondBox.right - firstBox.left, letteringEnd - railLeft);
    menu.style.setProperty("--menu-grid-start", `${railLeft - menuBox.left}px`);
    menu.style.setProperty("--menu-grid-end", `${menuBox.bottom - firstBox.bottom}px`);
    menu.style.setProperty("--menu-grid-width", `${panelWidth}px`);
  };
  align();
  const observer = new ResizeObserver(align);
  for (const element of [menu, first, lettering]) observer.observe(element);
}

function animateMenuNavigation(menu) {
  const panel = menu.querySelector("nav");
  let departure = null;

  panel.addEventListener("click", (event) => {
    const link = event.target.closest("a[href]");
    if (!link || !isRegularLinkClick(event, link) || link.href === location.href ||
      reducedMotion.matches || typeof panel.animate !== "function") return;

    event.preventDefault();
    if (departure) return;
    departure = panel.animate(
      [{ opacity: getComputedStyle(panel).opacity }, { opacity: 0 }],
      { duration: 160, easing: "ease-in", fill: "forwards" },
    );
    const navigate = () => {
      markPageArrival(link.href);
      location.assign(link.href);
    };
    departure.finished.then(navigate, navigate);
  });

  window.addEventListener("pageshow", (event) => {
    if (!event.persisted || !departure) return;
    menu.open = false;
    departure.cancel();
    departure = null;
  });
}

function renderWork(article) {
  const id = query.get("student");
  const student = exhibitionGroups.flat(2).find((entry) => entry?.[0] === id);
  if (!student) return;

  const [, name] = student;
  const copy = workCopy[id] ?? {};
  const images = Array.from(article.querySelectorAll("[data-work-image]"));
  const toggle = article.querySelector("[data-work-toggle]");
  const hint = article.querySelector("[data-work-hint]");
  const title = article.querySelector("[data-work-title]");
  const studentName = article.querySelector("[data-work-student]");
  const description = article.querySelector("[data-work-description]");
  const back = article.querySelector(".work-back");
  const left = readScrollPosition();
  back.href = left === null ? `./index.html#student-${id}` : `./index.html?left=${left}`;
  back.addEventListener("click", (event) => {
    if (isRegularLinkClick(event, back) && !reducedMotion.matches) {
      markPageArrival(back.href);
    }
  });

  studentName.textContent = name;
  document.title = `${name} | 각양각칸`;
  for (const view of images) {
    const image = view.querySelector("img");
    const label = view.dataset.workImage === "poster" ? "대표 포스터" : "사물함 내부";
    image.alt = `${name} ${label}`;
    if (view.dataset.workImage === "locker") {
      image.removeAttribute("src");
    } else {
      image.src = workImagePath(id, view.dataset.workImage);
    }
  }

  const textElements = [title, studentName, description];
  let textAnimations = [];
  let activeView = "poster";

  function renderCopy(viewName) {
    const isPoster = viewName === "poster";
    const details = copy[viewName];
    title.textContent = details?.title ?? (isPoster ? "대표 포스터" : "사물함 내부");
    const text = details?.description ?? (isPoster ? "스타일 이야기를 준비하고 있습니다." : "공간 구성 설명을 준비하고 있습니다.");
    const paragraphs = [];
    for (const [language, content] of [["ko", text], ["en", details?.descriptionEn]]) {
      if (!content) continue;
      for (const part of content.split(/\n\s*\n/)) {
        const paragraph = document.createElement("p");
        paragraph.lang = language;
        paragraph.textContent = part;
        paragraphs.push(paragraph);
      }
    }
    description.replaceChildren(...paragraphs);
  }

  function switchCopy(viewName, animate) {
    const shouldAnimate = animate && !reducedMotion.matches && typeof title.animate === "function";
    const opacity = shouldAnimate ? textElements.map((element) => getComputedStyle(element).opacity) : [];
    for (const animation of textAnimations) animation.cancel();
    if (!shouldAnimate) {
      textAnimations = [];
      renderCopy(viewName);
      return;
    }

    const outgoing = textElements.map((element, index) => element.animate(
      [{ opacity: opacity[index], easing: "ease-in-out" }, { opacity: 0, offset: 0.57 }, { opacity: 0 }],
      { duration: 350, fill: "forwards" },
    ));
    textAnimations = outgoing;
    Promise.all(outgoing.map((animation) => animation.finished)).then(() => {
      if (textAnimations !== outgoing) return;
      renderCopy(viewName);
      for (const animation of outgoing) animation.cancel();
      textAnimations = textElements.map((element) => element.animate(
        [{ opacity: 0, transform: "translateY(4px)" }, { opacity: 1, transform: "translateY(0)" }],
        { duration: 350, easing: "ease-in-out" },
      ));
    }, () => {
      // 다시 누르면 진행 중인 글 모션은 취소됩니다.
    });
  }

  function showView(viewName, animate = false) {
    activeView = viewName;
    const isPoster = viewName === "poster";
    toggle.toggleAttribute("data-open", !isPoster);
    for (const view of images) {
      view.setAttribute("aria-hidden", String(view.dataset.workImage !== viewName));
    }
    toggle.setAttribute("aria-label", isPoster ? "사물함 열기" : "포스터로 돌아가기");
    hint.textContent = isPoster ? "포스터를 터치하면 사물함이 열려요" : "사물함을 터치하면 포스터로 돌아가요";
    switchCopy(viewName, animate);
  }

  toggle.addEventListener("click", () => showView(activeView === "poster" ? "locker" : "poster", true));
  showView(activeView);
  document.querySelector("[data-work-empty]").hidden = true;
  article.hidden = false;
}

const exhibition = document.querySelector(".exhibition-scroll");
const work = document.querySelector("[data-work-detail]");
if (exhibition) renderExhibition(exhibition);
if (work) renderWork(work);
animatePageArrival();

const siteMenu = document.querySelector(".site-menu");
if (siteMenu) {
  if (exhibition) alignExhibitionMenu(siteMenu, exhibition);
  animateMenuNavigation(siteMenu);

  document.addEventListener("click", (event) => {
    if (!siteMenu.open || siteMenu.contains(event.target)) return;
    siteMenu.open = false;
    event.preventDefault();
    event.stopPropagation();
  }, { capture: true });

  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape" || !siteMenu.open) return;
    siteMenu.open = false;
    siteMenu.querySelector("summary").focus();
  });
}

for (const image of document.querySelectorAll(".asset > img[src]:not(.exhibition-keyvisual-alternate)")) {
  const showImage = () => {
    image.parentElement.classList.add("has-image");
    image.hidden = false;
  };

  if (image.complete) {
    if (image.naturalWidth > 0) showImage();
  } else {
    image.addEventListener("load", showImage, { once: true });
  }
}
