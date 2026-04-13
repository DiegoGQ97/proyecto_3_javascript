const pintar = function (elemento, color = "green") {

    elemento.style.backgroundColor = color;
}

const ele1 = document.getElementById("ele1");

pintar(ele1);


ele1.addEventListener("click", function () {
    pintar(ele1, "yellow");
});