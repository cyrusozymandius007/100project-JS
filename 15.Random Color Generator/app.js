const button=document.getElementById("btn");
//console.log(button)
const colorName=document.getElementById("color-name")
//console.log(colorName)

function randomcolor(){
    let color='#';
    const coloString="0123456789ABCDEF"

    for(let i=0;i<6;i++){
        color+=coloString[Math.floor(Math.random()*16)]
    }
    return color;
}

button.addEventListener('click', ()=>{
     document.body.style.backgroundColor=randomcolor();
     colorName.innerHTML=randomcolor();

})

