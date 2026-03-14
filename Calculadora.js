let pantalla = document.getElementById("pantalla")
let botones = document.querySelectorAll("button")

botones.forEach(boton => {

boton.addEventListener("click", function(){

let valor = boton.textContent

console.log("click:", valor) // console.log agregado

if(valor === "C"){
pantalla.value = ""
}

else if(valor === "="){
try{
pantalla.value = eval(pantalla.value)
}
catch{
pantalla.value = "Error"
}
}

else{
pantalla.value += valor
}

})

})


// ESTILOS DESDE JAVASCRIPT

let titulo = document.getElementById("titulo")

titulo.style.textAlign = "center"
titulo.style.color = "#333"
titulo.style.fontSize = "35px"

document.body.style.background = "linear-gradient(120deg,#f6f9fc,#e9eff5)"
document.body.style.textAlign = "center"
document.body.style.fontFamily = "Arial"

pantalla.style.width = "220px"
pantalla.style.height = "45px"
pantalla.style.fontSize = "22px"
pantalla.style.textAlign = "right"
pantalla.style.borderRadius = "8px"
pantalla.style.border = "2px solid #555"

botones.forEach(boton => {

boton.style.width = "50px"
boton.style.height = "40px"
boton.style.margin = "5px"
boton.style.borderRadius = "8px"
boton.style.border = "none"
boton.style.background = "#ff7f50"
boton.style.color = "white"
boton.style.fontSize = "16px"
boton.style.cursor = "pointer"

// EVENTO CUANDO PASA EL MOUSE
boton.addEventListener("mouseover", () => {
console.log("mouseover:", boton.textContent) // agregado
boton.style.background = "#ff5722"
})

// EVENTO CUANDO SALE EL MOUSE
boton.addEventListener("mouseout", () => {
console.log("mouseout:", boton.textContent) // agregado
boton.style.background = "#ff7f50"
})

// EVENTO CUANDO PRESIONA
boton.addEventListener("mousedown", () => {
console.log("mousedown:", boton.textContent) // agregado
boton.style.transform = "scale(0.9)"
})

// EVENTO CUANDO SUELTA
boton.addEventListener("mouseup", () => {
console.log("mouseup:", boton.textContent) // agregado
boton.style.transform = "scale(1)"
})

})