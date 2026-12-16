
const games = [
    {
        id: 1,
        name: "Dark Escape",
        category: "Terror",
        emoji: "👁️",
        description: "Uma experiência de terror e mistério."
    },
    {
        id: 2,
        name: "Pixel Adventure",
        category: "Aventura",
        emoji: "🗺️",
        description: "Explore um mundo cheio de aventuras."
    },
    {
        id: 3,
        name: "Neon Racer",
        category: "Corrida",
        emoji: "🏎️",
        description: "Dispute corridas em pistas futuristas."
    },
    {
        id: 4,
        name: "Puzzle Master",
        category: "Puzzle",
        emoji: "🧩",
        description: "Resolva enigmas e desafios."
    }
];

let currentCategory = "Todos";

let favorites = JSON.parse(
    localStorage.getItem("mmg-favorites") || "[]"
);

const gameList = document.getElementById("gameList");
const favoriteList = document.getElementById("favoriteList");
const search = document.getElementById("search");
const modal = document.getElementById("modal");
const modalInfo = document.getElementById("modalInfo");

function saveFavorites() {
    localStorage.setItem(
        "mmg-favorites",
        JSON.stringify(favorites)
    );
}

function createCard(game) {
    const isFavorite = favorites.includes(game.id);

    return `
        <article class="game-card">
            <div class="game-cover">${game.emoji}</div>

            <div class="game-info">
                <h3>${game.name}</h3>
                <p>${game.category}</p>

                <div class="game-actions">
                    <button onclick="showGame(${game.id})">
                        Detalhes
                    </button>

                    <button class="favorite"
                        onclick="toggleFavorite(${game.id})">
                        ${isFavorite ? "❤️" : "♡"}
                    </button>
                </div>
            </div>
        </article>
    `;
}

function renderGames() {
    const term = search.value.toLowerCase();

    const filtered = games.filter(game => {
        const matchesCategory =
            currentCategory === "Todos" ||
            game.category === currentCategory;

        const matchesSearch =
            game.name.toLowerCase().includes(term);

        return matchesCategory && matchesSearch;
    });

    gameList.innerHTML = filtered.length
        ? filtered.map(createCard).join("")
        : '<p class="empty">Nenhum jogo encontrado.</p>';

    const favoriteGames = games.filter(game =>
        favorites.includes(game.id)
    );

    favoriteList.innerHTML = favoriteGames.length
        ? favoriteGames.map(createCard).join("")
        : '<p class="empty">Você ainda não tem favoritos.</p>';
}

function toggleFavorite(id) {
    if (favorites.includes(id)) {
        favorites = favorites.filter(item => item !== id);
    } else {
        favorites.push(id);
    }

    saveFavorites();
    renderGames();
}

function showGame(id) {
    const game = games.find(item => item.id === id);

    modalInfo.innerHTML = `
        <div class="game-cover">${game.emoji}</div>
        <h2>${game.name}</h2>
        <p>${game.category}</p>
        <br>
        <p>${game.description}</p>
        <br>
        <p>Este jogo é uma demonstração do catálogo.</p>
    `;

    modal.style.display = "flex";
}

document.getElementById("closeModal").onclick = () => {
    modal.style.display = "none";
};

modal.onclick = event => {
    if (event.target === modal) {
        modal.style.display = "none";
    }
};

search.addEventListener("input", renderGames);

document.querySelectorAll(".categories button").forEach(button => {
    button.addEventListener("click", () => {
        currentCategory = button.dataset.category;

        document.querySelectorAll(".categories button")
            .forEach(item => item.classList.remove("active"));

        button.classList.add("active");
        renderGames();
    });
});

renderGames();
