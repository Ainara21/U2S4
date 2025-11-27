/* const personajes= document.getElementById("character-list") */

let paginaActual = 1;

let nextBtn = document.getElementById("next-page")
let prevBtn=document.getElementById("prev-page")



function load() {
    fetch(`https://rickandmortyapi.com/api/character?page=${paginaActual}`)
        .then(res => res.json())
        .then(data => {
            console.log(data);
            const lista = document.getElementById("character-list");

            lista.innerHTML = "";

            data.results.forEach(personaje => {
                const card = document.createElement("div");
                card.className = "card";

                card.innerHTML = `
    <img src="${personaje.image}">
    <h4>${personaje.name}</h4>
    <h4>${personaje.species}</h4>
  `;

                lista.appendChild(card);
            });
        })
        .catch(err => console.error("Error al obtener los datos:", err));



}
load()

nextBtn.addEventListener("click", () => {
    console.log("has hecho click")
    paginaActual += 1
    console.log(paginaActual)
    load()

})
prevBtn.addEventListener("click", () => {
    console.log("has hecho click")
    if (paginaActual>1){
         paginaActual -= 1

    }
    else
   
    console.log(paginaActual)
    load()

})
