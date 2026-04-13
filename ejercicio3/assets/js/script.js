/* funcion volverNegro */

const volverNegro = (event) => {
  event.target.style.backgroundColor = "black";
};

document.getElementById("div1").addEventListener("click", volverNegro);
document.getElementById("div2").addEventListener("click", volverNegro);
document.getElementById("div3").addEventListener("click", volverNegro);
document.getElementById("div4").addEventListener("click", volverNegro);

/* funcion cambio color con teclado */

const keyDiv = document.getElementById("key");

let colorSeleccionado; 

document.addEventListener("keydown", (event) => {
  if (event.key === "a") {
    colorSeleccionado = "pink";
    keyDiv.style.backgroundColor = colorSeleccionado;
  } else if (event.key === "s") {
    colorSeleccionado = "orange";
    keyDiv.style.backgroundColor = colorSeleccionado;
  } else if (event.key === "d") {
    colorSeleccionado = "skyblue";
    keyDiv.style.backgroundColor = colorSeleccionado;
  } 
  
  /* div magico */
  else if (event.key === "q") {
    divMagico("purple");
  } else if (event.key === "w") {
    divMagico("gray");
  } else if (event.key === "e") {
    divMagico("brown");
  }
});

/* div magico */

function divMagico(color) {
  const nuevoDiv = document.createElement("div");

  nuevoDiv.style.width = "200px";
  nuevoDiv.style.height = "200px";
  nuevoDiv.style.backgroundColor = color;
  nuevoDiv.style.border = "2px solid black";
  nuevoDiv.style.margin = "10px";
  nuevoDiv.style.display = "inline-block";

  document.body.appendChild(nuevoDiv);
}
