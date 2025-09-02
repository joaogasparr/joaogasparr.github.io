// ===== CONFIGURAÇÃO INICIAL =====
document.addEventListener("DOMContentLoaded", function () {
  initializeApp();
});

function initializeApp() {
  // Inicializar todas as funcionalidades
  initMobileMenu();
  initPortfolioFilters();
  initContactForm();
  initProjectModals();
  initScrollAnimations();
  initProgressBars();
  initCharCounter();

  console.log("Portfolio website initialized successfully!");
}

// ===== MENU MOBILE =====
function initMobileMenu() {
  const hamburger = document.querySelector(".hamburger");
  const navMenu = document.querySelector(".nav-menu");

  if (hamburger && navMenu) {
    // Toggle do menu mobile
    hamburger.addEventListener("click", function () {
      hamburger.classList.toggle("active");
      navMenu.classList.toggle("active");
    });

    // Fechar menu ao clicar em um link
    const navLinks = document.querySelectorAll(".nav-link");
    navLinks.forEach((link) => {
      link.addEventListener("click", function () {
        hamburger.classList.remove("active");
        navMenu.classList.remove("active");
      });
    });

    // Fechar menu ao clicar fora
    document.addEventListener("click", function (e) {
      if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
        hamburger.classList.remove("active");
        navMenu.classList.remove("active");
      }
    });
  }
}

// ===== FILTROS DO PORTFÓLIO =====
function initPortfolioFilters() {
  const filterButtons = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");

  if (filterButtons.length > 0 && projectCards.length > 0) {
    filterButtons.forEach((button) => {
      button.addEventListener("click", function () {
        // Remover classe active de todos os botões
        filterButtons.forEach((btn) => btn.classList.remove("active"));
        // Adicionar classe active ao botão clicado
        this.classList.add("active");

        const filter = this.getAttribute("data-filter");

        // Filtrar projetos
        projectCards.forEach((card) => {
          const categories = card.getAttribute("data-category");

          if (filter === "all" || categories.includes(filter)) {
            card.style.display = "block";
            // Animação de entrada
            setTimeout(() => {
              card.style.opacity = "1";
              card.style.transform = "translateY(0)";
            }, 100);
          } else {
            card.style.opacity = "0";
            card.style.transform = "translateY(20px)";
            setTimeout(() => {
              card.style.display = "none";
            }, 300);
          }
        });
      });
    });
  }
}

// ===== FORMULÁRIO DE CONTATO =====
function initContactForm() {
  const contactForm = document.getElementById("contactForm");

  if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();

      // Validar formulário
      if (validateForm()) {
        submitForm();
      }
    });

    // Validação em tempo real
    const inputs = contactForm.querySelectorAll(".form-input");
    inputs.forEach((input) => {
      input.addEventListener("blur", function () {
        validateField(this);
      });

      input.addEventListener("input", function () {
        // Remover erro ao digitar
        this.classList.remove("error");
        const errorElement = document.getElementById(this.name + "Error");
        if (errorElement) {
          errorElement.textContent = "";
        }
      });
    });
  }
}

function validateForm() {
  let isValid = true;

  // Validar nome
  const nome = document.getElementById("nome");
  if (!nome.value.trim()) {
    showFieldError("nome", "Nome é obrigatório");
    isValid = false;
  } else if (nome.value.trim().length < 2) {
    showFieldError("nome", "Nome deve ter pelo menos 2 caracteres");
    isValid = false;
  }

  // Validar email
  const email = document.getElementById("email");
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email.value.trim()) {
    showFieldError("email", "Email é obrigatório");
    isValid = false;
  } else if (!emailRegex.test(email.value)) {
    showFieldError("email", "Email inválido");
    isValid = false;
  }

  // Validar mensagem
  const mensagem = document.getElementById("mensagem");
  if (!mensagem.value.trim()) {
    showFieldError("mensagem", "Mensagem é obrigatória");
    isValid = false;
  } else if (mensagem.value.trim().length < 10) {
    showFieldError("mensagem", "Mensagem deve ter pelo menos 10 caracteres");
    isValid = false;
  } else if (mensagem.value.length > 500) {
    showFieldError("mensagem", "Mensagem não pode exceder 500 caracteres");
    isValid = false;
  }

  // Validar termos
  const termos = document.getElementById("termos");
  if (!termos.checked) {
    showFieldError("termos", "Você deve concordar com os termos");
    isValid = false;
  }

  return isValid;
}

function validateField(field) {
  const fieldName = field.name;
  const value = field.value.trim();

  switch (fieldName) {
    case "nome":
      if (!value) {
        showFieldError("nome", "Nome é obrigatório");
        return false;
      } else if (value.length < 2) {
        showFieldError("nome", "Nome deve ter pelo menos 2 caracteres");
        return false;
      }
      break;

    case "email":
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!value) {
        showFieldError("email", "Email é obrigatório");
        return false;
      } else if (!emailRegex.test(value)) {
        showFieldError("email", "Email inválido");
        return false;
      }
      break;

    case "mensagem":
      if (!value) {
        showFieldError("mensagem", "Mensagem é obrigatória");
        return false;
      } else if (value.length < 10) {
        showFieldError(
          "mensagem",
          "Mensagem deve ter pelo menos 10 caracteres"
        );
        return false;
      }
      break;
  }

  // Se chegou até aqui, o campo é válido
  clearFieldError(fieldName);
  return true;
}

function showFieldError(fieldName, message) {
  const field = document.getElementById(fieldName);
  const errorElement = document.getElementById(fieldName + "Error");

  if (field) {
    field.classList.add("error");
  }

  if (errorElement) {
    errorElement.textContent = message;
  }
}

function clearFieldError(fieldName) {
  const field = document.getElementById(fieldName);
  const errorElement = document.getElementById(fieldName + "Error");

  if (field) {
    field.classList.remove("error");
  }

  if (errorElement) {
    errorElement.textContent = "";
  }
}

function submitForm() {
  const submitBtn = document.getElementById("submitBtn");
  const btnText = submitBtn.querySelector(".btn-text");
  const btnLoading = submitBtn.querySelector(".btn-loading");
  const formMessage = document.getElementById("formMessage");

  // Mostrar loading
  btnText.style.display = "none";
  btnLoading.style.display = "inline";
  submitBtn.disabled = true;

  // Simular envio (em um projeto real, aqui seria feita a requisição para o servidor)
  setTimeout(() => {
    // Resetar botão
    btnText.style.display = "inline";
    btnLoading.style.display = "none";
    submitBtn.disabled = false;

    // Mostrar mensagem de sucesso
    showFormMessage(
      "success",
      "✅ Mensagem enviada com sucesso! Entrarei em contato em breve."
    );

    // Limpar formulário
    document.getElementById("contactForm").reset();
    updateCharCounter();

    // Scroll para a mensagem
    formMessage.scrollIntoView({ behavior: "smooth", block: "center" });
  }, 2000);
}

function showFormMessage(type, message) {
  const formMessage = document.getElementById("formMessage");
  const messageText = formMessage.querySelector(".message-text");
  const messageIcon = formMessage.querySelector(".message-icon");

  if (formMessage && messageText) {
    // Remover classes anteriores
    formMessage.classList.remove("success", "error");

    // Adicionar nova classe
    formMessage.classList.add(type);

    // Definir ícone e texto
    if (type === "success") {
      messageIcon.textContent = "✅";
    } else {
      messageIcon.textContent = "❌";
    }

    messageText.textContent = message;

    // Mostrar mensagem
    formMessage.style.display = "block";

    // Esconder após 5 segundos
    setTimeout(() => {
      formMessage.style.display = "none";
    }, 5000);
  }
}

// ===== CONTADOR DE CARACTERES =====
function initCharCounter() {
  const mensagemField = document.getElementById("mensagem");

  if (mensagemField) {
    mensagemField.addEventListener("input", updateCharCounter);
    updateCharCounter(); // Inicializar contador
  }
}

function updateCharCounter() {
  const mensagemField = document.getElementById("mensagem");
  const charCount = document.getElementById("charCount");

  if (mensagemField && charCount) {
    const currentLength = mensagemField.value.length;
    charCount.textContent = currentLength;

    // Mudar cor se estiver próximo do limite
    const counter = charCount.parentElement;
    if (currentLength > 450) {
      counter.style.color = "var(--error-color)";
    } else if (currentLength > 400) {
      counter.style.color = "var(--warning-color)";
    } else {
      counter.style.color = "var(--text-light)";
    }
  }
}

// ===== MODAIS DOS PROJETOS =====
function initProjectModals() {
  const modal = document.getElementById("projectModal");
  const modalClose = document.querySelector(".modal-close");

  if (modal && modalClose) {
    // Fechar modal
    modalClose.addEventListener("click", closeProjectModal);

    // Fechar modal ao clicar fora
    modal.addEventListener("click", function (e) {
      if (e.target === modal) {
        closeProjectModal();
      }
    });

    // Fechar modal com ESC
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && modal.style.display === "block") {
        closeProjectModal();
      }
    });
  }
}

// ===== ANIMAÇÕES DE SCROLL =====
function initScrollAnimations() {
  // Observador de interseção para animações
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  };

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1";
        entry.target.style.transform = "translateY(0)";
      }
    });
  }, observerOptions);

  // Observar elementos que devem animar
  const animatedElements = document.querySelectorAll(
    ".highlight-card, .project-card, .course-card, .language-card, .skill-category, .faq-item"
  );

  animatedElements.forEach((element) => {
    element.style.opacity = "0";
    element.style.transform = "translateY(30px)";
    element.style.transition = "opacity 0.6s ease, transform 0.6s ease";
    observer.observe(element);
  });
}

// ===== BARRAS DE PROGRESSO =====
function initProgressBars() {
  const progressBars = document.querySelectorAll(
    ".level-progress, .skill-progress"
  );

  const progressObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const progressBar = entry.target;
          const width = progressBar.style.width;

          // Reset e animar
          progressBar.style.width = "0%";
          setTimeout(() => {
            progressBar.style.width = width;
          }, 200);

          // Não observar mais este elemento
          progressObserver.unobserve(progressBar);
        }
      });
    },
    { threshold: 0.5 }
  );

  progressBars.forEach((bar) => {
    progressObserver.observe(bar);
  });
}

// ===== SMOOTH SCROLL PARA LINKS INTERNOS =====
document.addEventListener("click", function (e) {
  const target = e.target;

  if (target.tagName === "A" && target.getAttribute("href").startsWith("#")) {
    e.preventDefault();

    const targetId = target.getAttribute("href").substring(1);
    const targetElement = document.getElementById(targetId);

    if (targetElement) {
      targetElement.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  }
});

// ===== HEADER SCROLL EFFECT =====
window.addEventListener("scroll", function () {
  const header = document.querySelector(".header");

  if (header) {
    if (window.scrollY > 100) {
      header.style.background = "rgba(255, 255, 255, 0.95)";
      header.style.backdropFilter = "blur(10px)";
    } else {
      header.style.background = "var(--bg-primary)";
      header.style.backdropFilter = "none";
    }
  }
});

// ===== PERFORMANCE MONITORING =====
if ("performance" in window) {
  window.addEventListener("load", function () {
    setTimeout(() => {
      const perfData = performance.getEntriesByType("navigation")[0];
      console.log(
        `⚡ Page Load Time: ${Math.round(
          perfData.loadEventEnd - perfData.fetchStart
        )}ms`
      );
    }, 0);
  });
}
