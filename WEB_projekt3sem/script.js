// VYBEREME TLACITKO A NAVIGACI

const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".navigation");


// OTEVRENI A ZAVRENI MENU

menuToggle.addEventListener("click", () => {

    navigation.classList.toggle("active");

    const isOpen = navigation.classList.contains("active");

    menuToggle.setAttribute("aria-expanded", isOpen);

});