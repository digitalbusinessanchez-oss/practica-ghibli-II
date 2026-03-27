// Aqui agrego las constantes con mis nombres personalizados i originales
const patataUrl = "https://ghibliapi.vercel.app/films";
const fulanoContenedor = document.getElementById('fulanoContenedor'); 
const fulanoInput = document.getElementById('fulanoInput');           // El buscador
const patataBoton = document.getElementById('patataBoton');           // El botón


let patataRojaGlobal = []; 


fetch(patataUrl)
    .then(respuesta => {
        return respuesta.json(); // Aqui convierto a JSON
    })
    .then(datosRecibidos => {
        
        patataRojaGlobal = datosRecibidos;
        
        
        pintarPatatas(patataRojaGlobal);
    })
    .catch(error => console.log("Error:", error));



function pintarPatatas(listaDePeliculas) {
    
    fulanoContenedor.innerHTML = "";

    
    listaDePeliculas.forEach(pelicula => {
        
        fulanoContenedor.innerHTML += `
            <div class="col">
                <div class="movie-card">
                    <img src="${pelicula.image}" class="movie-image" alt="${pelicula.title}">
                    <div class="movie-body">
                        <h2 class="movie-title">${pelicula.title}</h2>
                        <p class="movie-info">Director: ${pelicula.director}</p>
                        <p class="movie-info">Año: ${pelicula.release_date}</p>
                        <p class="rating">Puntuación: ${pelicula.rt_score}</p>
                    </div>
                </div>
            </div>
        `;
    });
}


function buscarFulano() {
    
    const loQueBusco = fulanoInput.value.toLowerCase();
    
    
    fulanoContenedor.innerHTML = "";

    
    patataRojaGlobal.forEach(pelicula => {
        
        const tituloPeli = pelicula.title.toLowerCase();

        
        if (tituloPeli.includes(loQueBusco)) {
            
            fulanoContenedor.innerHTML += `
                <div class="col">
                    <div class="movie-card">
                        <img src="${pelicula.image}" class="movie-image" alt="${pelicula.title}">
                        <div class="movie-body">
                            <h2 class="movie-title">${pelicula.title}</h2>
                            <p class="movie-info">Director: ${pelicula.director}</p>
                            <p class="movie-info">Año: ${pelicula.release_date}</p>
                            <p class="rating">Puntuación: ${pelicula.rt_score}</p>
                        </div>
                    </div>
                </div>
            `;
        }
    });
}


patataBoton.addEventListener('click', buscarFulano);