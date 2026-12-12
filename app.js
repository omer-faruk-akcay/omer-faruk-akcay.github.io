// ============================================================================
// ANA UYGULAMA MOTORU (app.js)
// Mini terminal, Nmap çözücü, dinamik proje kartları ve detay penceresini yönetir.
// ============================================================================

document.addEventListener("DOMContentLoaded", () => {
  initMiniTerminal();
  initCopyEmail();
  initNmapSolver();
  renderProjects();
  initModalEvents();
});

// 1. Ana Sayfa Mini Terminal Etkileşimi
function initMiniTerminal() {
  const outputContainer = document.getElementById("terminal-output");
  const cmdButtons = document.querySelectorAll(".cmd-btn");

  if (!outputContainer || cmdButtons.length === 0) return;

  const commandResponses = {
    whoami:
      "Ömer Faruk Akçay — Bilgisayar Programcılığı Mezunu (Işık Üniversitesi)\nHedef Roller: Junior SOC Analyst (L1), NOC Operatörü, IT / Sistem Destek",
    egitim:
      "Işık Üniversitesi — Bilgisayar Programcılığı (Önlisans)\nAktif Eğitim: TryHackMe Cyber Security 101 & SOC Level 1 Öğrenme Yolu",
    odak:
      "Ağ Temelleri & Güvenlik Araçları\nLinux Komut Satırı & Python ile Temel Ağ ve Güvenlik Script Pratikleri",
    iletisim:
      "Konum: Zonguldak, Türkiye\nGitHub: github.com/omer-faruk-akcay\nLinkedIn: linkedin.com/in/omerfaruk-akcay\nMail: farukakcy67@gmail.com"
  };

  cmdButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const cmd = btn.getAttribute("data-cmd");
      const responseText = commandResponses[cmd] || "Komut bulunamadı.";

      cmdButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      outputContainer.innerHTML = "";

      const promptLine = document.createElement("p");
      promptLine.className = "prompt";
      promptLine.textContent = `$ ${cmd}`;

      const outputLine = document.createElement("p");
      outputLine.className = "output";
      outputLine.textContent = responseText;

      outputContainer.appendChild(promptLine);
      outputContainer.appendChild(outputLine);
    });
  });
}

// 2. Tek Tıkla E-posta Kopyalama
function initCopyEmail() {
  const copyBtn = document.getElementById("copy-email-btn");
  const feedback = document.getElementById("copy-feedback");

  if (!copyBtn) return;

  copyBtn.addEventListener("click", async () => {
    const email = copyBtn.getAttribute("data-email");
    try {
      await navigator.clipboard.writeText(email);
      if (feedback) {
        feedback.textContent = `Panoya kopyalandı: ${email}`;
        setTimeout(() => {
          feedback.textContent = "";
        }, 3000);
      }
    } catch {
      if (feedback) {
        feedback.textContent = `E-posta: ${email}`;
      }
    }
  });
}

// 3. Projeler Sayfası Canlı Nmap Komut Çözücü
function initNmapSolver() {
  const scenarioSelect = document.getElementById("nmap-scenario");
  const commandOutput = document.getElementById("nmap-command-output");
  const explanationOutput = document.getElementById("nmap-explanation");
  const copyNmapBtn = document.getElementById("copy-nmap-btn");

  if (!scenarioSelect || !commandOutput || !explanationOutput) return;

  const nmapData = {
    top1000: {
      cmd: "nmap <hedef-ip>",
      desc: "Hedef IP veya alan adı üzerindeki en sık kullanılan ilk 1000 TCP portunu tarar."
    },
    ping: {
      cmd: "nmap -sn <ag-adresi>/24",
      desc: "Port taraması yapmadan yerel ağdaki aktif (ayakta olan) cihazları tespit eder."
    },
    stealth: {
      cmd: "nmap -sS <hedef-ip>",
      desc: "TCP 3-yollu el sıkışmayı tamamlamadan yarı açık tarama yapar; hızlıdır ve root yetkisi gerektirir."
    },
    version: {
      cmd: "nmap -sV <hedef-ip>",
      desc: "Açık olduğu tespit edilen portlarda çalışan servislerin adını ve sürüm numarasını belirler."
    },
    os: {
      cmd: "nmap -O <hedef-ip>",
      desc: "TCP/IP paket yanıtlarını analiz ederek hedef cihazın işletim sistemini tahmin eder."
    },
    allports: {
      cmd: "nmap -p- <hedef-ip>",
      desc: "Varsayılan 1000 port yerine 1'den 65.535'e kadar tüm TCP portlarını eksiksiz tarar."
    },
    udp: {
      cmd: "nmap -sU <hedef-ip>",
      desc: "DNS (53), SNMP (161) veya DHCP gibi UDP tabanlı açık servisleri kontrol eder."
    },
    output: {
      cmd: "nmap -sV -oN tarama_sonucu.txt <hedef-ip>",
      desc: "Tarama çıktılarını raporlamak veya daha sonra incelemek üzere metin dosyasına kaydeder."
    }
  };

  scenarioSelect.addEventListener("change", () => {
    const selected = nmapData[scenarioSelect.value];
    if (!selected) return;
    commandOutput.textContent = selected.cmd;
    explanationOutput.textContent = selected.desc;
  });

  if (copyNmapBtn) {
    copyNmapBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(commandOutput.textContent);
        const originalText = copyNmapBtn.textContent;
        copyNmapBtn.textContent = "Kopyalandı";
        setTimeout(() => {
          copyNmapBtn.textContent = originalText;
        }, 1800);
      } catch {
        // Kopyalama izni yoksa sessiz geç
      }
    });
  }
}

// 4. Dinamik Proje Kartlarını Oluşturma (index.html ve projeler.html)
function renderProjects() {
  if (typeof PROJECTS === "undefined" || !Array.isArray(PROJECTS)) return;

  const featuredContainer = document.getElementById("featured-projects");
  const allContainer = document.getElementById("all-projects");

  // Ana sayfadaki öne çıkan kartlar (featured: true olanlar)
  if (featuredContainer) {
    const featuredList = PROJECTS.filter((p) => p.featured);
    featuredList.forEach((project) => {
      const card = createProjectCard(project, false);
      featuredContainer.appendChild(card);
    });
  }

  // Projeler sayfasındaki tüm kartlar
  if (allContainer) {
    PROJECTS.forEach((project) => {
      const card = createProjectCard(project, true);
      allContainer.appendChild(card);
    });

    // Ana sayfadan belirli bir karta tıklanarak gelindiyse modalı otomatik aç
    const params = new URLSearchParams(window.location.search);
    const targetProjectId = params.get("project");
    if (targetProjectId) {
      const found = PROJECTS.find((p) => p.id === targetProjectId);
      if (found) openProjectModal(found);
    }
  }
}

function createProjectCard(project, isProjectsPage) {
  const card = document.createElement("article");
  card.className = "project-card";
  card.setAttribute("tabindex", "0");
  card.setAttribute("role", "button");

  // Başlık ve sağ üst ok
  const header = document.createElement("div");
  header.className = "project-card-header";

  const title = document.createElement("h3");
  title.textContent = project.title;

  const arrow = document.createElement("span");
  arrow.className = "card-arrow";
  arrow.textContent = "↗";

  header.appendChild(title);
  header.appendChild(arrow);

  // Hover ile açılan kısa özet
  const summary = document.createElement("p");
  summary.className = "project-card-summary";
  summary.textContent = project.summary;

  // Alt kısım: Etiketler ve İncele ipucu
  const footer = document.createElement("div");
  footer.className = "project-card-footer";

  const tagsDiv = document.createElement("div");
  tagsDiv.className = "tags";
  project.tags.forEach((tag) => {
    const span = document.createElement("span");
    span.textContent = tag;
    tagsDiv.appendChild(span);
  });

  const hint = document.createElement("span");
  hint.className = "project-card-hint";
  hint.textContent = "İncele →";

  footer.appendChild(tagsDiv);
  footer.appendChild(hint);

  card.appendChild(header);
  card.appendChild(summary);
  card.appendChild(footer);

  // Tıklama ve klavye (Enter) olayı
  const handleSelect = () => {
    if (isProjectsPage) {
      openProjectModal(project);
    } else {
      window.location.href = `projeler.html?project=${encodeURIComponent(project.id)}`;
    }
  };

  card.addEventListener("click", handleSelect);
  card.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      handleSelect();
    }
  });

  return card;
}

// 5. Detay Penceresi (Modal) Yönetimi
function openProjectModal(project) {
  const modal = document.getElementById("project-modal");
  if (!modal) return;

  document.getElementById("modal-title").textContent = project.title;
  document.getElementById("modal-desc").textContent = project.description;
  document.getElementById("modal-code").textContent = project.code || "";

  const githubLink = document.getElementById("modal-github-link");
  if (project.githubUrl) {
    githubLink.href = project.githubUrl;
    githubLink.style.display = "inline-flex";
  } else {
    githubLink.style.display = "none";
  }

  const tagsContainer = document.getElementById("modal-tags");
  tagsContainer.innerHTML = "";
  project.tags.forEach((tag) => {
    const span = document.createElement("span");
    span.textContent = tag;
    tagsContainer.appendChild(span);
  });

  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeProjectModal() {
  const modal = document.getElementById("project-modal");
  if (!modal) return;

  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

function initModalEvents() {
  const closeBtn = document.getElementById("close-modal");
  const backdrop = document.getElementById("modal-backdrop");

  if (closeBtn) closeBtn.addEventListener("click", closeProjectModal);
  if (backdrop) backdrop.addEventListener("click", closeProjectModal);

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeProjectModal();
    }
  });
}