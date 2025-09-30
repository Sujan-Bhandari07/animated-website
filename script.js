gsap.to("nav", {
    backgroundColor: "black",
    height: 120,
    duration: .2,
    scrollTrigger: {
        trigger: "nav",
        scroller: "body",
// markers:true,
        start: "top -50px",
        end: "top -10px",
        scrub: 2,
    }

})
window.addEventListener("mousemove", function (e) {

    gsap.from(".cursor", {
        x: e.x,
        y: e.y

    })
    gsap.from(".cursorblur", {
        x: e.x - 40,
        y: e.y - 40

    })


})
gsap.to(".main", {
    backgroundColor: "rgba(1, 1, 1, 0.93)",
    ease: "none",
    zIndex: -1,
    scrollTrigger: {
        trigger: ".main",
        scroller: "body",

        start: "top -25%",
        end: "top -45%",
        scrub: 1,

    }
})
gsap.to(".scroller  ", {

    x: "-100%",
    duration: 20,
    ease: "none",
    repeat: -1,



})

gsap.from(".leftcolon", {

    x: -100,
    y: -100,
    duration: .4,
    scrollTrigger: {
        trigger: ".main",
        scroller: "body",
        // markers: "true",
        start: "top -120%",
        end: "top -140%",
        scrub: 2,


    }
})
gsap.from(".rightcolon", {

    x: 130,
    y: 130,
    duration: .4,
    scrollTrigger: {
        trigger: ".main",
        scroller: "body",
        // markers: "true",
        start: "top -140%",
        end: "top -160%",
        scrub: 2,


    }
})