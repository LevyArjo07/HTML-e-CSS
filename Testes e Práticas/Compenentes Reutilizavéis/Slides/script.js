const slider = document.querySelectorAll('.slider');
const prevBtn = document.querySelector('#prev-button');
const nextBtn = document.querySelector('#next-button');

let currentSlide = 0; 
//Posição que vai sinalizar que ele estar na frente.

function hidenSlider() {
    slider.forEach(item => item.classList.remove('on'));
}

function showSlider() {
    slider[currentSlide].classList.add('on');
    //O slider que estiver na posição 0 / currentSlide = 0;
    //Adiciona a classList "on"
}

function nextSlider() {
    hidenSlider()
    if(currentSlide === slider.length -1){
        currentSlide = 0
    }else{
        currentSlide++
    }
    showSlider()
}

function prevSlider() {
    hidenSlider()
    if(currentSlide === 0){
        currentSlide = slider.length -1;
    }else{
        currentSlide--
    }
    showSlider()
}

prevBtn.addEventListener('click', prevSlider)
nextBtn.addEventListener('click', nextSlider)

console.log(slider)