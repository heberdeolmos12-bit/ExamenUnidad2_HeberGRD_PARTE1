let tX = 0;

let escala = 1;

let rotacion = 0;

let skewX = 0;


// TRASLACIÓN
function mover() {
    tX += 80;
    document.getElementById("t").style.transform =
        `translateX(${tX}px)`;
}


// ESCALA
function escalar() {
    escala += 0.2;
    document.getElementById("e").style.transform =
        `scale(${escala})`;
}


// ROTACIÓN
function rotar() {
    rotacion += 90;
    document.getElementById("r").style.transform =
        `rotate(${rotacion}deg)`;
}


// SESGADO
function sesgar() {
    skewX += 15;
    document.getElementById("s").style.transform =
        `skewX(${skewX}deg)`;
}