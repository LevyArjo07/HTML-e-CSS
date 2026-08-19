const imgs = document.querySelectorAll(".image");
const prevButton = document.querySelector("#prev-button");
const nextButton = document.querySelector("#next-button");

let posiçaoSlide = 0;
//Posição que vai sinalizar que ele estar em destaque.

imgs.forEach((el) =>{
    el.addEventListener("animationend", () =>{
            el.classList.add('show');

    }, { once: true });
});

function esconderSlide(){
    imgs.forEach(item => item.classList.remove('on'));
}

function showSlide(){
    imgs[posiçaoSlide].classList.add('on');
    //O slider que estiver na posição 0 / currentSlide = 0;
    //Adiciona a classList "on"
}

function proximoSlide(){
    esconderSlide();
    if(posiçaoSlide === imgs.length -1){
        posiçaoSlide = 0;
    }else{
        posiçaoSlide++
    }
    showSlide();
}

function anteriorSlide(){
    esconderSlide();
    if(posiçaoSlide === 0){
        posiçaoSlide = imgs.length -1;
    }else{
        posiçaoSlide--
    }
    showSlide();
}

prevButton.addEventListener('click', anteriorSlide);
nextButton.addEventListener('click', proximoSlide);