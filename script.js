const apiKey = "oq1Fe8cCZ9hfBEr0qFmaXXEueBFkj2w6OARXwZLLh6YbuXj5Bk84aGBs";
const searchBtn = document.getElementById('searchBtn');
const searchInput = document.getElementById('searchInput');
const container = document.getElementById('imageContainer');

// Funzione principale per caricare le immagini
const loadImages = async (query) => {
    try {
        const response = await fetch(`https://api.pexels.com/v1/search?query=${query}`, {
            headers: {
                Authorization: apiKey
            }
        });

        if (!response.ok) throw new Error("Errore nella richiesta");

        const data = await response.json();
        renderCards(data.photos);
    } catch (error) {
        console.error("Si è verificato un errore:", error);
    }
};

// Funzione che usa i metodi degli array per creare il template
const renderCards = (photos) => {
    container.innerHTML = ""; // Pulisce i risultati precedenti

    // Utilizzo del metodo forEach sull'array di foto
    photos.forEach(photo => {
        const col = document.createElement('div');
        col.className = "col";
        
        col.innerHTML = `
            <div class="card h-100 shadow-sm">
                <img src="${photo.src.medium}" class="card-img-top" alt="${photo.alt}">
                <div class="card-body">
                    <h5 class="card-title text-truncate">${photo.alt || "Senza Titolo"}</h5>
                    <p class="card-text text-muted small">Autore: ${photo.photographer}</p>
                    <a href="${photo.url}" target="_blank" class="btn btn-sm btn-outline-secondary">Vedi su Pexels</a>
                </div>
            </div>
        `;
        
        container.appendChild(col);
    });
};

// Event listener per il click sul bottone
searchBtn.addEventListener('click', () => {
    const query = searchInput.value.trim();
    if (query) {
        loadImages(query);
    }
});

// Carica immagini iniziali al caricamento della pagina
loadImages("mountains");