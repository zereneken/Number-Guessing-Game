let baslatbuton = document.getElementById("baslat");
let bitirbuton = document.getElementById("bitir");
let game = document.getElementById("game");
let baslik = document.getElementById("baslik");
let sonuc = document.getElementById("sonuc");
let dogruYazi = document.getElementById("dogru");
let yanlisYazi = document.getElementById("yanlis");
let basariYazi = document.getElementById("basari");
let tekraroyna =document.getElementById("tekrar");
let sayilar = [];
bitirbuton.style.display="none";
let kutular=[];

function baslat() {

    baslik.style.display="none";
    baslatbuton.style.display="none";
    

while (sayilar.length < 20) {
    let rastgeleSayi = Math.floor(Math.random() * 51);

    if (!sayilar.includes(rastgeleSayi)) {
        sayilar.push(rastgeleSayi);
    }
}


    for (let i = 0; i < 20; i++) {
        let kutu = document.createElement("div");
        kutular.push(kutu);
        kutu.classList.add("kutu");
        kutu.textContent = sayilar[i];
        game.appendChild(kutu);
    }
    setTimeout(() => {
        for(let j=0; j<20; j++){
            kutular[j].textContent="";
            let input = document.createElement("input");
            kutular[j].appendChild(input);
            bitirbuton.style.display="block";
        }
    }, 5000);

}

function bitir(){
    dogru=0;
    yanlis=0;
    for(let k=0; k< 20; k++){

        let input = kutular[k].querySelector("input");
        let tahmin = Number(input.value);
        if(tahmin==sayilar[k]){
            dogru++;
        }
        else{
            yanlis++;
        }
    }
    game.innerHTML="";
    let basari = Math.round((dogru / 20) * 100);
    bitirbuton.style.display="none";

    sonuc.style.display="block";
    dogruYazi.textContent = "Doğru: " + dogru;
yanlisYazi.textContent = "Yanlış: " + yanlis;
basariYazi.textContent = "Başarı: %" + basari;

    }

    function tekrar(){
        location.reload();
    }

baslatbuton.addEventListener("click",baslat);
bitirbuton.addEventListener("click",bitir);
tekraroyna.addEventListener("click",tekrar);