var crsr = document.querySelector("#cursor")
var blur = document.querySelector("#cursor-blur")

document.addEventListener("mousemove", function (dets) {
    crsr.style.left = dets.x + "px"
    crsr.style.top = dets.y + "px"
    blur.style.left = dets.x - 247 + "px"
    blur.style.top = dets.y - 245 + "px"
})
var h4all = document.querySelectorAll("#nav h4,#nav button")
h4all.forEach(function (elem) {
    elem.addEventListener("mouseenter", function () {
        crsr.style.scale = 3
        crsr.style.border = "0.2px solid #fff"
        crsr.style.backgroundColor = "transparent"
    })
    elem.addEventListener("mouseleave", function () {
        crsr.style.scale = 1
        crsr.style.border = "0px solid #95C11E"
        crsr.style.backgroundColor = "#95C11E"
    })
})

var cards = document.querySelectorAll(".card");
cards.forEach(function (elem) {
    elem.addEventListener("mouseenter", function () {
        crsr.style.scale = 3;
        crsr.style.border = "0.2px solid #fff";
        crsr.style.backgroundColor = "transparent";
    });

    elem.addEventListener("mouseleave", function () {
        crsr.style.scale = 1;
        crsr.style.border = "0px solid #95C11E";
        crsr.style.backgroundColor = "#95C11E";
    });
});
var img = document.querySelector("#slider-img");
var dots = document.querySelectorAll(".dots span");

var images = [
    "IMAGES/FOOD1.webp",
    "IMAGES/FOOD2.webp",
    "IMAGES/FOOD3.jpg"
];

var current = 0;
setInterval(function () {

    current = (current + 1) % images.length;

    img.src = images[current];

    dots.forEach(function (dot) {
        dot.classList.remove("active");
    });
    dots[current].classList.add("active");
}, 5000);

var elements = document.querySelectorAll(".elem");
elements.forEach(function (elem) {
    elem.addEventListener("mouseenter", function () {
        crsr.style.scale = 3;
        crsr.style.border = "0.2px solid #fff";
        crsr.style.backgroundColor = "transparent";
    });

    elem.addEventListener("mouseleave", function () {
        crsr.style.scale = 1;
        crsr.style.border = "0px solid #95C11E";
        crsr.style.backgroundColor = "#95C11E";
    });
});
var linkedin = document.querySelectorAll("#linkedin");
linkedin.forEach(function (elem) {
    elem.addEventListener("mouseenter", function () {
        crsr.style.scale = 3;
        crsr.style.border = "0.2px solid #fff";
        crsr.style.backgroundColor = "transparent";
    });

    elem.addEventListener("mouseleave", function () {
        crsr.style.scale = 1;
        crsr.style.border = "0px solid #95C11E";
        crsr.style.backgroundColor = "#95C11E";
    });
});


var footerItems = document.querySelectorAll("#f1,#f2,#f3,#footer h3,#policy");
footerItems.forEach(function (elem) {
    elem.addEventListener("mouseenter", function () {
        crsr.style.scale = 3;
        crsr.style.border = "0.2px solid #fff";
        crsr.style.backgroundColor = "transparent";
    });

    elem.addEventListener("mouseleave", function () {
        crsr.style.scale = 1;
        crsr.style.border = "0px solid #95C11E";
        crsr.style.backgroundColor = "#95C11E";
    });
});

gsap.registerPlugin(ScrollTrigger);

gsap.to("#nav", {
    backgroundColor: "#000",
    height: "110px",
    scrollTrigger: {
        trigger: "#nav",
        scroller: "body",
        start: "top -10%",
        end: "top -11%",
        scrub: 1
    }
})

gsap.to("#main", {
    backgroundColor: "#000",
    scrollTrigger: {
        trigger: "#main",
        scroller: "body",
        start: "top top",
        end: "top -80%",
        scrub: 1
    }
})

gsap.from("#about-us img, #about-us-in", {
    y: 90,
    opacity: 0,
    duration: 0.5,
    stagger: 0.4,
    scrollTrigger: {
        trigger: "#about-us",
        scroller: "body",
        start: "top 80%",
        end: "top 55%",
        scrub: 2
    }
})
gsap.from("#left", {
    y: -70,
    x: -70,
    scrollTrigger: {
        trigger: "#left",
        scroller: "body",
        start: "top 80%",
        end: "top 60%",
        scrub: 3
    }
})
gsap.from("#right", {
    y: 70,
    x: 70,
    scrollTrigger: {
        trigger: "#right",
        scroller: "body",
        start: "top 99%",
        end: "top 99%",
        scrub: 3
    }
})
gsap.from("#page4 h1", {
    y: 50,
    scrollTrigger: {
        trigger: "#page4 h1",
        scroller: "body",
        start: "top 85%",
        end: "top 75%",
        scrub: 2
    }
})
document.addEventListener("click", function () {

    gsap.to("#popup", {
        scale: 0,
        opacity: 0,
        duration: 0.8,
        onComplete: function () {
            document.querySelector("#popup-overlay").style.display = "none";
        }
    });

});