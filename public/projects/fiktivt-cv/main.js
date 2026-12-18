const { animate } = anime;
const links = document.querySelectorAll("header a");
const titles = document.querySelectorAll(".page-title img");
const mainTitle = document.querySelector("h1");


// Original Effekt på h1 från https://text-effects.colorion.co/ men har översatts till anime.js
mainTitle.addEventListener("mouseenter", () => {

    animate(mainTitle, {
       
        backgroundPosition: ["100% 50%", "0% 50%"],
        duration: 1200,
        ease: "inOutSine"
    });

});

mainTitle.addEventListener("mousemove", (e) => {

    const rect = mainTitle.getBoundingClientRect();

    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    const rotateY = (x - 0.5) * 18;
    const rotateX = (0.5 - y) * 18;


    animate(mainTitle, {
        rotateX: rotateX,
        rotateY: rotateY,

      
        duration: 250,
        ease: "outQuad"
    });

});

mainTitle.addEventListener("mouseleave", () => {

    animate(mainTitle, {
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        duration: 800,
        ease: "outElastic(1, .5)"
    });

});
links.forEach(link => {



    link.addEventListener("mouseenter", () =>{
        const star = document.createElement("img");
        console.log("Yess")
        star.src = "src/star.svg";
        star.style.position = "absolute";
        star.style.width = "10px";
        star.style.height = "10px";
        star.style.bottom = "-12px";
        star.style.left = "50%";
        star.style.transform = "translateX(-50%)";


        link.appendChild(star);

        animate(star,{
            opacity: [0, 1],
            scale: [0, 1],
            rotate: ["-90deg", "0deg"],
            duration: 1200,
            ease: "outElastic(1, .6)"
        });

        link.addEventListener("mouseleave",() =>{
            animate(star, {
                opacity: 0,
                scale: 0,
                rotate: "90deg",
                duration: 250,
                ease: "inQuad",
                onComplete:() => star.remove()
            });
        }, { once: true });

    });

});

titles.forEach(star => {
    star.addEventListener("mouseenter", ()=>{

        animate(star,{
            scale:[1, 1.3],
            rotate: ["0deg", "180deg"],
            duration: 2000,
            ease: "outElastic(1, .6)"
        });
    });

    star.addEventListener("mouseleave", ()=>{
    

        animate(star,{
         
            scale:[1.3, 1],
            rotate: ["180deg", "90deg"],
            duration: 2000,
            ease: "outElastic(1, .6)"
        });
    });
    

    
});



// List items
const bird = document.querySelector(".mail-bird");
const phone = document.querySelector(".number-phone");
const pin = document.querySelector(".location-pin");


bird.addEventListener("mouseenter", async ()=>{
    console.log("yesssss")
    await animate(bird, {
        scale: [1, 0],
        opacity: [1,0],
        translateX: [0, 50],
        translateY: [0, -50],
        rotate: [
            { to: -20 },
            { to: 20 },
            { to: -20 },
            { to: 20 },
            { to: 0 },
            { to: -20 },
            { to: 20 },
            { to: -20 },
            { to: 20 },
            { to: 0 }
        ],
        duration: 2000,
        ease: "outQuad"
    });
    animate(bird, {
        translateX: 0,
        translateY: 0,
        rotate: 0,
        scale: 1,
        opacity: 1,
        duration: 800,
        ease: "outElastic(1, .6)"
    });
});


phone.addEventListener("mouseenter", async ()=>{
    
    await animate(phone, {
        scale: [
            {to: 1.2},
            {to: 1},
            {to: 1.2},
            {to: 1},
            {to: 1.2},
            {to: 1},
            {to: 1.2},
            {to: 1},
            {to: 1.2},
            {to: 1},

        ],
        
        rotate: [
            { to: -20 },
            { to: 20 },
            { to: -20 },
            { to: 20 },
            { to: 0 },
            { to: -20 },
            { to: 20 },
            { to: -20 },
            { to: 20 },
            { to: 0 }
        ],
        duration: 1500,
        ease: "outQuad"
    });
   
});

pin.addEventListener("mouseenter", async ()=>{
    
    await animate(pin, {
        
        translateY: [
            {to: -20},
            {to: 0}
        ],
        rotate: [0, 360],
        duration: 1500,
        ease: "outElastic(.3, .8)",
    });
   
});


document.documentElement.classList.add("has-js");
const items = document.querySelectorAll(".reveal");
if (
	"IntersectionObserver" in window &&
	!window.matchMedia("(prefers-reduced-motion: reduce)").matches
) {
	const observer = new IntersectionObserver(
		(entries) => {
			entries.forEach((entry) => {
				if (entry.isIntersecting) {
					entry.target.classList.add("visible");
					observer.unobserve(entry.target);
				}
			});
		},
		{ threshold: 0.12 },
	);
	items.forEach((item) => observer.observe(item));
} else {
	items.forEach((item) => item.classList.add("visible"));
}
