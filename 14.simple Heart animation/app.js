const greyHeart=document.querySelector(".grey-heart");
const redHeart=document.querySelector(".red-heart")


greyHeart.addEventListener('click', ()=>{
    redHeart.classList.add('animation')
    redHeart.classList.add('fill-color')
})

redHeart.addEventListener('click', ()=>{
    redHeart.classList.remove('animation')
    redHeart.classList.remove('fill-color')
})