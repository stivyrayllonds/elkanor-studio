const bookingForm = document.querySelector(".booking-form");
const formMessage = document.querySelector(".form-message");
const clientNameInput = document.querySelector("#client-name");
const clientPhoneInput = document.querySelector("#client-phone");
const phonePattern = /^[+]?[0-9\s\-()]{7,20}$/;

// Проверка формы
bookingForm.addEventListener("submit", function(event) {
    event.preventDefault();
    formMessage.textContent = "";
    formMessage.classList.remove("error");

    const clientName = clientNameInput.value.trim();
    const clientPhone = clientPhoneInput.value.trim();

    if (clientName === "") {
        formMessage.textContent = "Пожалуйста, введите ваше имя.";
        formMessage.classList.add("error");
        return;
    }

    if (clientPhone === "") {
        formMessage.textContent = "Пожалуйста, введите номер телефона.";
        formMessage.classList.add("error");
        return;
    }

    const phoneDigits = clientPhone.replace(/\D/g, "");

    if (!phonePattern.test(clientPhone) || phoneDigits.length < 7) {
        formMessage.textContent = "Пожалуйста, введите корректный номер телефона.";
        formMessage.classList.add("error");
        return;
    }

    formMessage.classList.remove("error");
    formMessage.textContent = "Спасибо, " + clientName + "! Мы свяжемся с вами по номеру " + clientPhone + ".";

    bookingForm.reset();
});

// Мобильное меню
const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".navigation");

function setMenuState(isOpen) {
    navigation.classList.toggle("active", isOpen);

    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Закрыть меню" : "Открыть меню"
    );
}

menuToggle.addEventListener("click", function() {
    const isOpen = !navigation.classList.contains("active");
    setMenuState(isOpen);
});

const navigationLinks = document.querySelectorAll(".navigation a");

navigationLinks.forEach(function(link) {
    link.addEventListener("click", function() {
        setMenuState(false);
    });
});
const serviceCards = document.querySelectorAll(".service-card");

const observer = new IntersectionObserver(function(entries, observer) {
    entries.forEach(function(entry) {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
            observer.unobserve(entry.target);
        }
    });
});

serviceCards.forEach(function(card) {
    observer.observe(card);
});