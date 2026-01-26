// Creamos una funcion llamada menu
let menu = function () {
    // Ejercicio 2
    let div1 = document.createElement("div");
    div1.className = "div-padre";
    
    let div2 = document.createElement("div");
    div2.className = "div-hijo-1";
    
    let div3 = document.createElement("div");
    div3.className = "div-hijo-2";    
    
    div1.appendChild(div2);
    div1.appendChild(div3);

    return div1;
}

export { menu };