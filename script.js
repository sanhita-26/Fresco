var tl = gsap.timeline({scrollTrigger:{
    trigger: ".two",
    start: "0% 95%",
    end: "70% 50%",
    scrub: true,
    // markers: true,
}})

tl.to("#latte",{
    top: "120%",
    left: "0%"
}, 'beans')
tl.to("#orange-cut",{
    top:"160%",
    left: "23%"
}, 'beans')
tl.to("#beans",{
    width: "15%",
    top:"160%",
    right: "10%"
}, 'beans')
tl.to("#leaf",{
    top:"110%",
    rotate: "130deg",
    left: "70%"
}, 'beans')
tl.to("#leaf2",{
    top:"110%",
    rotate: "130deg",
    left: "0%"
}, 'beans')


var tl2 = gsap.timeline({scrollTrigger:{
    trigger: ".three",
    start: "0% 95%",
    end: "20% 50%",
    scrub: true,
    // markers: true,
}})

tl2.from(".bean1",{
    rotate: "-90deg",
    left: "-100%",
    top: "110%"
}, 'ca')
tl2.from("#mocha",{
    rotate: "-90deg",
    top: "110%",
    left: "-100%",
}, 'ca')


tl2.from(".bean2",{
    rotate: "90deg",
    left: "100%",
    top: "110%"
}, 'ca')
tl2.from("#capucino",{
    rotate: "90deg",
    top: "110%",
    left: "100%",
}, 'ca')

tl2.to("#orange-cut",{
    width:"18%",
    left: "42%",
    top: "204%"
}, 'ca')
tl2.to("#latte",{
    width:"35%",
    top: "210%",
    left: "33%",
}, 'ca')
gsap.registerPlugin(ScrollTrigger);

// TEXT → from LEFT
gsap.from(".ambience-text", {
  x: -100,
  opacity: 0,
  duration: 1,
  ease: "power3.out",
  scrollTrigger: {
    trigger: ".ambience",
    start: "top 70%",
    toggleActions: "play none none none"
  }
});

// IMAGE → from RIGHT
gsap.from(".ambience-img", {
  x: 100,
  opacity: 0,
  duration: 1,
  ease: "power3.out",
  scrollTrigger: {
    trigger: ".ambience",
    start: "top 70%",
    toggleActions: "play none none none"
  }
});