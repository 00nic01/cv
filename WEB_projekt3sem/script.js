// VYBEREME TLACITKO A NAVIGACI

const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".navigation");


// OTEVRENI A ZAVRENI MENU

menuToggle.addEventListener("click", () => {

    navigation.classList.toggle("active");

    const isOpen = navigation.classList.contains("active");

    menuToggle.setAttribute("aria-expanded", isOpen);

});

// VYHLEDÁVÁNÍ AKTUALIT

const newsSearch = document.querySelector("#newsSearch");
const newsItems = document.querySelectorAll(".news-item");
const newsEmpty = document.querySelector(".news-empty");

if (newsSearch) {

    newsSearch.addEventListener("input", () => {

        const searchText = newsSearch.value
            .toLowerCase()
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "");

        let visibleCount = 0;

        newsItems.forEach(item => {

            const text = item.textContent
                .toLowerCase()
                .normalize("NFD")
                .replace(/[\u0300-\u036f]/g, "");

            const matches = text.includes(searchText);

            item.style.display = matches ? "flex" : "none";

            if (matches) {
                visibleCount++;
            }

        });

        if (newsEmpty) {
            newsEmpty.style.display =
                visibleCount === 0 ? "block" : "none";
        }

    });

}


// KONTROLA PŘIHLÁŠKOVÉHO FORMULÁŘE

const interestForm = document.querySelector("#interestForm");

if (interestForm) {

    interestForm.addEventListener("submit", (event) => {

        // Zabráníme standardnímu odeslání formuláře
        event.preventDefault();

        // Kontrola povinných polí a formátu e-mailu
        if (!interestForm.checkValidity()) {
            interestForm.reportValidity();
            return;
        }

        // Kontrola věku dítěte
        const childAge = Number(
            document.querySelector("#childAge").value
        );

        if (childAge < 7 || childAge > 15) {
            document.querySelector("#childAge").setCustomValidity(
                "Věk dítěte musí být mezi 7 a 15 lety."
            );

            document.querySelector("#childAge").reportValidity();
            document.querySelector("#childAge").setCustomValidity("");
            return;
        }

        // Zobrazení zprávy o úspěšné kontrole
        const formMessage = document.querySelector("#formMessage");

        formMessage.textContent =
            "Formulář je správně vyplněný. Děkujeme!";

        formMessage.style.color = "#26382c";

    });

}