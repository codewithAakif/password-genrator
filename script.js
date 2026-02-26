let input = document.getElementById("passbox")
let inputslider = document.getElementById("inputslider")
let slidervalue = document.getElementById("slidervalue")
let uppercase = document.getElementById("uppercase")
let lowercase = document.getElementById("lowercase")
let numbers = document.getElementById("numbers")
let symbols = document.getElementById("symbols")
let btn = document.getElementById("btn")
let copyicon = document.getElementById("copyicon")

//For showing the input value of password lengtgh.
slidervalue.textContent = inputslider.value;
inputslider.addEventListener("input", () => {
    slidervalue.textContent = inputslider.value;
})

// On button Click

btn.addEventListener("click", () => {
    input.value = passwordgenerate();
})

let upperchar = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
let lowerchar = "abcdefghijklmnopqrstuvwxyz"
let allnumbers = "0123456789"
let allsymbols = "!@#$%^&*"

function passwordgenerate() {
    let genpass = ""
     let allchar = ""

    allchar += lowercase.checked ? lowerchar : "";
    allchar += uppercase.checked ? upperchar : "";
    allchar += numbers.checked ? allnumbers : "";
    allchar += symbols.checked ? allsymbols : "";
    i=1;
    while(i<=inputslider.value){
        genpass +=allchar.charAt(Math.floor(Math.random()*allchar.length))
        i++
    }
    return genpass;
}
  copyicon.addEventListener("click",()=>{
         if(input.value!==""||input.value.length>=1){
        navigator.clipboard.writeText(input.value)
        copyicon.title="Password copied";
        copyicon.innerText="check"

        setTimeout(() => {
            copyicon.innerText="content_copy";
            copyicon.title=""
        }, 2000);
    }
    })
