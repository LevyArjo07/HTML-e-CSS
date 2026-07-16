   let nvimgSawmp = document.querySelectorAll('.img-front') //Atribui os elementos de classe .img-front a váriavel nvimgSwamp.

   nvimgSawmp.forEach((ele) => { //Para cada elemento com a váriavel nvimgSwamp, cria uma váriavel 'ele'...
   ele.addEventListener ('click', () =>{ //Adiciona um evento de clique para cada um..

   let focus = ele.nextElementSibling; //Logo após clicar, passa para a váriavel focus.
   focus.style.opacity = '1';
   focus.style.transform = 'translate(-50%, -50%) scale(1.3)';
   focus.style.zIndex = '999999';
   focus.style.background = 'none';
   focus.style.border = 'none';
   focus.style.boxShadow = 'none';
   //CENTRALIZA A IMAGEM DE FOCO NO MEIO DO SITE.

    let overl = document.querySelector('.overlay-click');
    overl.style.position = 'fixed';
    overl.style.top = '0';
    overl.style.left = '0';
    overl.style.width = '100%';
    overl.style.height = '100%';
    overl.style.background = 'rgba(0, 0, 0, 0.8)';
    overl.style.zIndex = '1';
    overl.style.display = 'block';
    //ESCURECE O FUNDO APÓS A IMAGEM ESTIVER EM MODO DE FOCO.

    overl.addEventListener('click', sairImgS); //Evento de clique ao clicar no fundo.
    function sairImgS(){
        overl.style.display = 'none';

        focus.style.bottom = '';
        focus.style.left = '';
        focus.style.position = '';
        focus.style.display = '';
        focus.style.transform = '';
        focus.style.top = '';
        focus.style.opacity = '';
        //O SITE VOLTA AO ESTADO NORMAL.
    }
    })
    })
//INFORMAÇÕES SOBRE TORRENT
let infoTorrent = document.querySelector('#icone');
infoTorrent.addEventListener('click', clicarInfo)
function clicarInfo(){
    let DeleDados = document.querySelectorAll('.removeDados');
    let divDados = document.querySelector('#container-dados');
    DeleDados.forEach((el) =>{
        el.remove();
    })
    
    divDados.style.background = '#1c2425';
    let h1Torrent = document.querySelector('#tiTorr');
    h1Torrent.style.display = 'block';
    let fecharAba = document.querySelector('#torrFechar')
    fecharAba.style.display = 'block';
    let infoTorrent = document.querySelector("#Des-Torrent");
    infoTorrent.style.display = 'block';

    fecharAba.addEventListener('click', clicarFechar);
    function clicarFechar(){
        h1Torrent.style.display = 'none';
        fecharAba.style.display = 'none';
        infoTorrent.style.display = 'none';
        divDados.style.background = '#087CA7';
        DeleDados.forEach((ele) =>{
            divDados.appendChild(ele);
        })
    }
}