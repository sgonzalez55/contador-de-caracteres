const cajaTexto = document.getElementById('textarea')
cajaTexto.addEventListener('input',(input)=>{
    const texto = input.target.value
    const contador  = document.querySelector('span')
    contador.textContent = `${texto.length}/50`

    if(texto.length >= 50){
        contador.style.color = 'red'
        cajaTexto.setAttribute('maxlength', '50')
    }else{
        contador.style.color = 'black'
    }
})
const contador  = document.querySelector('span')
