const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const movieContainer = document.getElementById('movieContainer');
const statusBox = document.getElementById('status');

// CLICK BUTTON
searchBtn.addEventListener('click', searchMovie);

// ENTER KEY
searchInput.addEventListener('keypress', (e) => {
    if(e.key === 'Enter'){
        searchMovie();
    }
});

// SUGGESTION BUTTONS
document.querySelectorAll('.suggestions button').forEach(btn=>{
    btn.addEventListener('click', ()=>{
        searchInput.value = btn.textContent;
        searchMovie();
    });
});

// MAIN FUNCTION
async function searchMovie(){

    const query = searchInput.value.trim();

    movieContainer.innerHTML = '';

    if(query === ''){
        statusBox.style.display = "block";
        statusBox.textContent = "Sila masukkan tajuk filem untuk memulakan carian.";
        return;
    }

    try{

        statusBox.style.display = "block";
        statusBox.textContent = "Sedang mencari...";

        const url = `https://api.tvmaze.com/search/shows?q=${query}`;

        const response = await fetch(url);

        if(!response.ok){
            throw new Error("API error");
        }

        const data = await response.json();

        if(data.length === 0){
            statusBox.textContent = "Tiada filem dijumpai.";
            return;
        }

        statusBox.style.display = "none";

        data.forEach(item => {

            const show = item.show;

            const image = show.image
                ? show.image.medium
                : "https://via.placeholder.com/300x400";

            const year = show.premiered
                ? show.premiered.split("-")[0]
                : "N/A";

            const card = document.createElement("div");
            card.classList.add("card");

            card.innerHTML = `
                <img src="${image}">
                <div class="card-body">
                    <h3>${show.name}</h3>
                    <p>${year}</p>
                </div>
            `;

            movieContainer.appendChild(card);

        });

    }
    catch(error){
        console.log(error);
        statusBox.textContent = "Ralat sambungan API";
    }
}