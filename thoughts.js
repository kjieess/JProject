const thoughtList =
    document.getElementById("thoughtList");

const searchInput =
    document.getElementById("searchInput");

const refreshButton =
    document.getElementById("refreshButton");

const totalCount =
    document.getElementById("totalCount");

const visibleCount =
    document.getElementById("visibleCount");


let thoughts = [];


/* =========================================
   LOAD THOUGHTS
========================================= */

function loadThoughts() {

    try {

        thoughts =
            JSON.parse(
                localStorage.getItem(
                    "thoughts"
                )
            ) || [];

    } catch (error) {

        console.error(
            "Could not load thoughts:",
            error
        );

        thoughts = [];

    }


    renderThoughts();
}


/* =========================================
   DISPLAY THOUGHTS
========================================= */

function renderThoughts() {

    const search =
        searchInput.value
            .trim()
            .toLowerCase();


    const filtered =
        thoughts.filter(thought => {

            return thought.text
                .toLowerCase()
                .includes(search);

        });


    totalCount.textContent =
        thoughts.length;

    visibleCount.textContent =
        filtered.length;


    thoughtList.innerHTML = "";


    if (filtered.length === 0) {

        const empty =
            document.createElement("div");

        empty.className = "empty";


        const icon =
            document.createElement("div");

        icon.className = "empty-icon";

        icon.textContent = "🌿";


        const message =
            document.createElement("p");

        message.textContent =
            thoughts.length === 0
                ? "No saved thoughts yet."
                : "No thoughts match your search.";


        empty.appendChild(icon);

        empty.appendChild(message);

        thoughtList.appendChild(empty);

        return;
    }


    filtered
        .slice()
        .reverse()
        .forEach(thought => {

            createThoughtCard(thought);

        });

}


/* =========================================
   CREATE CARD
========================================= */

function createThoughtCard(thought) {

    const card =
        document.createElement("article");

    card.className =
        "thought";


    const text =
        document.createElement("p");

    text.className =
        "thought-text";

    text.textContent =
        thought.text;


    const metadata =
        document.createElement("div");

    metadata.className =
        "thought-meta";


    const date =
        document.createElement("span");

    date.textContent =
        thought.date;


    const deleteButton =
        document.createElement("button");

    deleteButton.className =
        "delete-button";

    deleteButton.textContent =
        "Delete";


    deleteButton.addEventListener(
        "click",
        () => {

            deleteThought(
                thought.id
            );

        }
    );


    metadata.appendChild(date);

    metadata.appendChild(
        deleteButton
    );


    card.appendChild(text);

    card.appendChild(metadata);


    thoughtList.appendChild(card);

}


/* =========================================
   DELETE ONE THOUGHT
========================================= */

function deleteThought(id) {

    const confirmed =
        confirm(
            "Delete this thought permanently?"
        );


    if (!confirmed) {
        return;
    }


    thoughts =
        thoughts.filter(
            thought =>
                thought.id !== id
        );


    localStorage.setItem(
        "thoughts",
        JSON.stringify(thoughts)
    );


    renderThoughts();

}


/* =========================================
   SEARCH
========================================= */

searchInput.addEventListener(
    "input",
    renderThoughts
);


/* =========================================
   REFRESH
========================================= */

refreshButton.addEventListener(
    "click",
    loadThoughts
);


/* =========================================
   START
========================================= */

loadThoughts();