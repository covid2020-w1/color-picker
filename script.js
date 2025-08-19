const colorPicker = document.getElementById("color-picker")
const submitBtn = document.getElementById("submit-btn")
const form = document.getElementById("form")
const paletteArea = document.getElementById("palette-area")

form.addEventListener("submit", (e)=>{
    e.preventDefault()
    const selectedColor = colorPicker.value.slice(1)
    const scheme = document.getElementById("select-scheme-input").value
    console.log(scheme)

    fetch(`https://www.thecolorapi.com/scheme?hex=${selectedColor}&mode=${scheme}`)
    .then(res => res.json())
    .then(function (colorScheme){
        paletteArea.innerHTML = colorScheme.colors.map(color => 
         `<div class="color-band" style="background-color: ${color.hex.value}">
            <span class="color-text">${color.hex.value}</span>
         </div>
        `).join("") 
        
        // colorScheme.colors.forEach(color => console.log(color.hex.value))

        // const colorBand = document.createElement("div")
        // colorBand.classList.add("color-band")
        // colorBand.style.backgroundColor = color.hex.value
        // colorBand.style.textShadow = "0px 0px 10px white"
        // colorBand.textContent = color.hex.value
        // console.log(color)
        // paletteArea.appendChild(colorBand)
    })
})

//we want to return an array where, for each item in the colors array property of the color palette object, we create an item generating a div with a style attribute of background-color set to the hex value of that item in the array.