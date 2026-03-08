const canvas = document.getElementById("stars");
const ctx = canvas.getContext("2d");

let w = canvas.width = window.innerWidth;
let h = canvas.height = window.innerHeight;

const stars = [];
const numStars = 200;

for(let i=0;i<numStars;i++){
    stars.push({
        x: Math.random()*w,
        y: Math.random()*h,
        r: Math.random()*1.2,
        d: Math.random()*0.5
    });
}

function draw(){
    ctx.clearRect(0,0,w,h);
    for(let i=0;i<numStars;i++){
        let s = stars[i];
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI*2);
        ctx.fillStyle = rgba(255,255,255,${Math.random()});
        ctx.fill();
    }
}

function animate(){
    draw();
    requestAnimationFrame(animate);
}

animate();

window.addEventListener("resize", ()=>{
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
});