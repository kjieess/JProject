/* =========================================
   THOUGHT FOR A MOMENT
   Main JavaScript
========================================= */

const thoughtInput =
    document.getElementById("thoughtInput");

const releaseButton =
    document.getElementById("releaseButton");

const againButton =
    document.getElementById("againButton");

const thoughtCard =
    document.getElementById("thoughtCard");

const releaseScreen =
    document.getElementById("releaseScreen");

const characterCount =
    document.getElementById("characterCount");


/* -----------------------------------------
   Character Counter
----------------------------------------- */

thoughtInput.addEventListener("input", () => {

    const currentLength =
        thoughtInput.value.length;

    characterCount.textContent =
        `${currentLength} / 2000`;

});


/* -----------------------------------------
   Enable / Disable Release Button
----------------------------------------- */

function updateButtonState() {

    const hasThought =
        thoughtInput.value.trim().length > 0;

    releaseButton.disabled =
        !hasThought;

}

thoughtInput.addEventListener(
    "input",
    updateButtonState
);

updateButtonState();


/* -----------------------------------------
   RELEASE THOUGHT
----------------------------------------- */

releaseButton.addEventListener("click", () => {

    const thought =
        thoughtInput.value.trim();

    if (!thought) {
        return;
    }


    /*
        STORE THE THOUGHT

        This uses browser localStorage.
        No database is required.

        The thought will be available to
        thoughts.html on the same website/origin.
    */

    saveThought(thought);


    /*
        Clear the textarea after saving.
    */

    thoughtInput.value = "";

    characterCount.textContent =
        "0 / 2000";

    releaseButton.disabled = true;


    /* -----------------------------------------
       Show release screen
    ----------------------------------------- */

    thoughtCard.style.display = "none";

    releaseScreen.classList.add("visible");

    releaseScreen.setAttribute(
        "aria-hidden",
        "false"
    );


    setTimeout(() => {

        againButton.focus();

    }, 1800);

});


/* -----------------------------------------
   SAVE THOUGHT
----------------------------------------- */

function saveThought(thought) {

    let thoughts = [];

    try {

        thoughts =
            JSON.parse(
                localStorage.getItem(
                    "thoughts"
                )
            ) || [];

    } catch (error) {

        console.error(
            "Could not read saved thoughts:",
            error
        );

        thoughts = [];

    }


    const newThought = {

        id:
            Date.now() +
            "-" +
            Math.random()
                .toString(36)
                .substring(2),

        text: thought,

        date:
            new Date().toLocaleString()

    };


    thoughts.push(newThought);


    try {

        localStorage.setItem(
            "thoughts",
            JSON.stringify(thoughts)
        );

        console.log(
            "Thought saved successfully."
        );

    } catch (error) {

        console.error(
            "Could not save thought:",
            error
        );

    }

}


/* -----------------------------------------
   Write Another Thought
----------------------------------------- */

againButton.addEventListener("click", () => {

    releaseScreen.classList.remove(
        "visible"
    );

    releaseScreen.setAttribute(
        "aria-hidden",
        "true"
    );

    thoughtCard.style.display =
        "block";


    setTimeout(() => {

        thoughtInput.focus();

    }, 100);

});


/* -----------------------------------------
   Keyboard Shortcut
----------------------------------------- */

thoughtInput.addEventListener(
    "keydown",
    (event) => {

        if (
            (event.ctrlKey || event.metaKey) &&
            event.key === "Enter"
        ) {

            event.preventDefault();

            if (!releaseButton.disabled) {

                releaseButton.click();

            }

        }

    }
);


/* =========================================
   DARK MODE
========================================= */

const themeToggle =
    document.getElementById("themeToggle");

const themeIcon =
    document.getElementById("themeIcon");


/* -----------------------------------------
   Load Saved Theme
----------------------------------------- */

const savedTheme =
    localStorage.getItem("thoughtTheme");


if (savedTheme === "dark") {

    document.body.classList.add("dark-mode");

    themeIcon.textContent = "☀️";

    themeToggle.setAttribute(
        "aria-label",
        "Switch to light mode"
    );

    themeToggle.setAttribute(
        "title",
        "Switch to light mode"
    );

}


/* -----------------------------------------
   Toggle Dark / Light Mode
----------------------------------------- */

themeToggle.addEventListener(
    "click",
    () => {

        document.body.classList.toggle(
            "dark-mode"
        );


        const isDark =
            document.body.classList.contains(
                "dark-mode"
            );


        if (isDark) {

            themeIcon.textContent = "☀️";

            themeToggle.setAttribute(
                "aria-label",
                "Switch to light mode"
            );

            themeToggle.setAttribute(
                "title",
                "Switch to light mode"
            );

            localStorage.setItem(
                "thoughtTheme",
                "dark"
            );

        } else {

            themeIcon.textContent = "🌙";

            themeToggle.setAttribute(
                "aria-label",
                "Switch to dark mode"
            );

            themeToggle.setAttribute(
                "title",
                "Switch to dark mode"
            );

            localStorage.setItem(
                "thoughtTheme",
                "light"
            );

        }

    }
);

/* =========================================
   BIRTHDAY POPUP
========================================= */

const birthdayOverlay =
    document.getElementById("birthdayOverlay");

const birthdayButton =
    document.getElementById("birthdayButton");


birthdayButton.addEventListener(
    "click",
    () => {

        birthdayOverlay.classList.add(
            "hidden"
        );

        /*
            Give the popup a moment to
            disappear before focusing
            on the thought box.
        */

        setTimeout(() => {

            thoughtInput.focus();

        }, 350);

    }
);