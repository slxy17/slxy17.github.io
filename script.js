
document.addEventListener("DOMContentLoaded", () => {
    const calendar = document.getElementById("calendar");
    const modal = document.getElementById("modal");
    const modalDay = document.getElementById("modalDay");
    const modalTitle = document.getElementById("modalTitle");
    const modalText = document.getElementById("modalText");
    const modalImageContainer = document.getElementById("modalImageContainer");
    const closeModal = document.getElementById("closeModal");
    const year = 2026;
    const testDay = null;
    let animationRunning = false;

    const images = [
        { day: 2, src: "img/1.jpeg" },
        { day: 6, src: "img/2.jpeg" },
        { day: 10, src: "img/3.jpeg" },
        { day: 12, src: "img/4.jpeg" },
        { day: 14, src: "img/5.jpeg" },
        { day: 16, src: "img/6.jpeg" },
        { day: 18, src: "img/7.jpeg" },
        { day: 20, src: "img/8.jpeg" },
        { day: 22, src: "img/9.jpeg" },
        { day: 24, src: "img/10.jpeg" }
    ];


    const surprises = {
        1: { title: "Una cosa per te ❤️", text: "Ho iniziato a prepararti una cosa, ma non ti dirò ancora niente." },
        2: { title: "Non è un regalo qualsiasi", text: "Ci sto dedicando un po' di tempo, quindi spero proprio che ti piaccia." },
        3: { title: "Un piccolo indizio", text: "Non è una cosa che ho comprato e basta. C'è anche un po' del mio lavoro." },
        4: { title: "Devi avere pazienza", text: "Lo so che sei curiosa, ma se ti dicessi tutto adesso rovinerei la sorpresa." },
        5: { title: "Ci sto lavorando", text: "Ci sono voluti un po' di tentativi per fare le cose come volevo io." },
        6: { title: "Non è ancora finita", text: "Per ora ti dico solo che sto cercando di curare anche i dettagli più piccoli." },
        7: { title: "Una cosa diversa", text: "Non è il solito regalo che ti aspetteresti di ricevere." },
        8: { title: "Un altro pezzetto", text: "Ho scelto di fare qualcosa che potesse ricordarti un po' di me." },
        9: { title: "Sta prendendo forma", text: "Piano piano sta diventando come l'avevo immaginata." },
        10: { title: "Un po' di lavoro", text: "Non pensavo ci volesse così tanto, ma ormai sono troppo avanti per mollare." },
        11: { title: "Piccoli dettagli", text: "Ci sono diverse cosine che messe insieme hanno un senso preciso." },
        12: { title: "A metà strada", text: "Non posso ancora mostrartelo, ma sono abbastanza soddisfatto di come sta venendo." },
        13: { title: "Non indovinare!", text: "Secondo me stai cercando di capire cosa sia, ma non credo ci arriverai così facilmente." },
        14: { title: "Fatto da me", text: "La cosa bella è che non ci sarà qualcun altro ad averlo fatto al posto mio." },
        15: { title: "Sempre più vicino", text: "Ormai manca meno di quanto pensi. Devo solo sistemare ancora un paio di cose." },
        16: { title: "Un po' complicato", text: "Ammetto che qualche passaggio mi ha fatto perdere la pazienza, ma ne vale la pena." },
        17: { title: "Non è enorme", text: "Non serve fare qualcosa di gigantesco per preparare un regalo a cui tengo." },
        18: { title: "Un dettaglio in più", text: "A questo punto posso dirti che ci sono più parti di quanto immagini." },
        19: { title: "Quasi pronto", text: "Sto sistemando le ultime cose. Non vedo l'ora di vedere la tua reazione." },
        20: { title: "Ormai ci siamo", text: "Manca davvero poco e sono curioso di sapere cosa penserai quando lo vedrai." },
        21: { title: "Ci sei vicina", text: "Hai qualche idea? Non vale chiedermi direttamente cosa sia." },
        22: { title: "Ultimi preparativi", text: "Devo solo finire di sistemare tutto per bene, poi sarà pronto." },
        23: { title: "Domani!", text: "Basta indizi, domani finalmente potrai vedere cosa ti ho preparato." },
        24: { title: "Buon Natale, amore mio! ❤️", text: "L'ho fatto io, pensando a te e a quanto sei importante per me. Ci ho messo tempo, pazienza e un sacco di attenzione, perché volevo regalarti qualcosa di diverso dal solito. Spero che ti piaccia e che ogni volta che lo guarderai ti ricorderai di me. Ti amo ❤️" }
    };

    function getCurrentDay() {
        if (testDay !== null) return testDay;
        const now = new Date();
        if (now.getFullYear() < year) return 0;
        if (now.getFullYear() > year) return 24;
        if (now.getMonth() < 11) return 0;
        if (now.getMonth() > 11) return 24;
        return now.getDate();
    }

    function getOpened() {
        try {
            const saved = JSON.parse(localStorage.getItem("advent_2026_opened"));
            return Array.isArray(saved) ? saved : [];
        } catch {
            return [];
        }
    }

    function saveOpened(days) {
        localStorage.setItem("advent_2026_opened", JSON.stringify(days));
    }

    function renderCalendar() {
        const today = getCurrentDay();
        const opened = getOpened();

        calendar.querySelectorAll(".day").forEach(button => {
            const day = Number(button.dataset.day);
            const isPast = day < today;
            const isToday = day === today;
            const isOpened = opened.includes(day);
            const icon = button.querySelector(".day-icon");
            const label = button.querySelector(".day-label");

            button.classList.remove("opened", "today", "locked", "flipping");

            if (isPast || isOpened) {
                button.classList.add("opened");
                button.disabled = false;
                icon.textContent = "♡";
                label.textContent = "APERTO";
            } else if (isToday) {
                button.classList.add("today");
                button.disabled = false;
                icon.textContent = "🎁";
                label.textContent = "APRI OGGI";
            } else {
                button.classList.add("locked");
                button.disabled = true;
                icon.textContent = "🔒";
                label.textContent = "DA ASPETTARE";
            }

            button.setAttribute("aria-label", `Giorno ${day}: ${label.textContent}`);
        });
    }

    function showSurprise(day) {
        const surprise = surprises[day];
        if (!surprise) return;

        modalDay.textContent = `GIORNO ${String(day).padStart(2, "0")} · DICEMBRE`;
        modalTitle.textContent = surprise.title;
        modalText.textContent = surprise.text;
        modalImageContainer.replaceChildren();
        modalImageContainer.classList.remove("visible");

        const selectedImage = images.find(image => image.day === day);

        if (selectedImage) {
            const image = document.createElement("img");
            image.src = selectedImage.src;
            image.alt = "Una sorpresa speciale";
            image.onload = () => modalImageContainer.classList.add("visible");
            image.onerror = () => modalImageContainer.classList.remove("visible");
            modalImageContainer.appendChild(image);
        }

        modal.classList.add("active");
        modal.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden";
    }

    function openDay(button) {
        if (animationRunning) return;

        const day = Number(button.dataset.day);
        const today = getCurrentDay();

        if (day > today) return;

        const opened = getOpened();

        if (day === today && !opened.includes(day)) {
            opened.push(day);
            saveOpened(opened);
            renderCalendar();
        }

        animationRunning = true;
        button.classList.remove("flipping");
        void button.offsetWidth;
        button.classList.add("flipping");

        button.addEventListener("animationend", () => {
            button.classList.remove("flipping");
            showSurprise(day);
            animationRunning = false;
        }, { once: true });
    }

    calendar.querySelectorAll(".day").forEach(button => {
        button.addEventListener("click", () => {
            if (button.disabled) return;
            openDay(button);
        });
    });

    function hideModal() {
        modal.classList.remove("active");
        modal.setAttribute("aria-hidden", "true");
        document.body.style.overflow = "";
    }

    closeModal.addEventListener("click", hideModal);
    document.getElementById("modalBackdrop").addEventListener("click", hideModal);

    document.addEventListener("keydown", event => {
        if (event.key === "Escape" && modal.classList.contains("active")) {
            hideModal();
        }
    });

    function createSnow() {
        const snow = document.getElementById("snow");
        const symbols = ["❄", "❅", "❆"];
        for (let i = 0; i < 55; i++) {
            const flake = document.createElement("span");
            flake.className = "snowflake";
            flake.textContent = symbols[Math.floor(Math.random() * symbols.length)];
            flake.style.left = Math.random() * 100 + "%";
            flake.style.fontSize = (Math.random() * 10 + 8) + "px";
            flake.style.opacity = Math.random() * .7 + .3;
            flake.style.animationDuration = (Math.random() * 8 + 7) + "s";
            flake.style.animationDelay = (-Math.random() * 15) + "s";
            flake.style.setProperty("--drift", (Math.random() * 120 - 60) + "px");
            snow.appendChild(flake);
        }
    }


    function createSnow() {
        const snow = document.getElementById("snow");
        if (!snow) return;
        snow.innerHTML = "";
        const symbols = ["❄", "❅", "❆", "✧"];
        for (let i = 0; i < 65; i++) {
            const flake = document.createElement("span");
            flake.className = "snowflake";
            flake.textContent = symbols[Math.floor(Math.random() * symbols.length)];
            flake.style.left = Math.random() * 100 + "%";
            flake.style.fontSize = (Math.random() * 12 + 8) + "px";
            flake.style.animationDuration = (Math.random() * 8 + 7) + "s";
            flake.style.animationDelay = (-Math.random() * 15) + "s";
            flake.style.setProperty("--drift", (Math.random() * 120 - 60) + "px");
            flake.style.opacity = Math.random() * .7 + .3;
            snow.appendChild(flake);
        }
    }

    renderCalendar();
    createSnow();
});
