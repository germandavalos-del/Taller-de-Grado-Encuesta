const btn = document.getElementById("openBtn");
const intro = document.getElementById("intro");
const content = document.getElementById("content");
const music = document.getElementById("bgMusic");

btn.addEventListener("click", () => {

    intro.style.display = "none";
    content.style.display = "block";

    music.play();

    lanzarConfeti();
});

function lanzarConfeti(){

    const duration = 6000;

    const end = Date.now() + duration;

    (function frame(){

        confetti({
            particleCount:4,
            angle:60,
            spread:80,
            origin:{x:0},
            colors:["#FFD700","#FF0000"]
        });

        confetti({
            particleCount:4,
            angle:120,
            spread:80,
            origin:{x:1},
            colors:["#FFD700","#FF0000"]
        });

        if(Date.now() < end){
            requestAnimationFrame(frame);
        }

    })();
}