// biere.js

export class Biere extends HTMLElement {
    constructor() {
        super();
        this.url = "https://punkapi.online/v3/beers/random";

        // Shadow DOM
        this.attachShadow({ mode: "open" });

        // Structure de base
        this.shadowRoot.innerHTML = `
            <style>
                .card {
                    border: 1px solid #ccc;
                    border-radius: 10px;
                    padding: 16px;
                    max-width: 300px;
                    text-align: center;
                    font-family: Arial, sans-serif;
                    box-shadow: 0 2px 6px rgba(0,0,0,0.2);
                }
                img {
                    height: 200px;
                    object-fit: contain;
                    margin-bottom: 12px;
                }
                button {
                    margin-top: 10px;
                    padding: 8px 12px;
                    cursor: pointer;
                }
            </style>

            <div class="card">
                <p>Chargement de la bière...</p>
            </div>
        `;
        this.card = this.shadowRoot.querySelector(".card");
    }

    connectedCallback() {
        this.loadBeer();
    }

    async loadBeer() {
        try {
            const response = await fetch(this.url);
            if (!response.ok) throw new Error("Erreur API");

            const data = await response.json();
            const beer = data;

            this.card.innerHTML = `
                <h2>${beer.name}</h2>
                <img src="https://punkapi.online/v3/images/${beer.image}" alt="${beer.name}">
                <p><strong>${beer.tagline}</strong></p>
                <p>Alcool : ${beer.abv}%</p>
                <button id="reload">Encore une 🍺</button>
            `;

            this.card.querySelector("#reload").addEventListener("click", () => {
                this.card.innerHTML = "<p>Chargement...</p>";
                this.loadBeer();
            });

        } catch (e) {
            this.card.innerHTML = "<p>Impossible de charger la bière 😢</p>";
        }
    }
}

// Enregistrer le composant
customElements.define("biere-card", Biere);
