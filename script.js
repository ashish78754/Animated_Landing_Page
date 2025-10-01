function page1animation() {
    let tl1 = gsap.timeline()
tl1.from("nav .logo,nav button,nav h4",{
    y:-30,
    duration:0.6,
    delay:0.5,
    opacity:0,
    stagger:0.15
})

tl1.from(".center-part1 h1,.center-part1 p,.center-part1 button",{
    x:-400,
    opacity:0,
    duration:0.7,
    stagger:0.2
})

tl1.from(".center-part2 img",{
    opacity:0,
    x:150,
    duration:0.5
},"-=0.7")

tl1.from(".section1-buttom img",{
    y:30,
    opacity:0,
    duration:0.4,
    stagger:0.15
})

}

page1animation()

function page2animation(){
    let tl2=gsap.timeline({
        scrollTrigger:{
            trigger:".section2",
            scrooller:"body",
            // toggleActions:"restart none reverse none",
            start:"top 50%",
            end:"top 0",
            // markers:true,
            scrub:2,
        }
    })
    
    tl2.from(".services",{
        x:-300,
        opacity:0,
        duration:0.6
    })
    
    tl2.from(".line1.left",{
        x:-300,
        opacity:0,
        duration:0.5
    },"anim1")
    
    tl2.from(".line1.right",{
        x:300,
        opacity:0,
        duration:0.5
    },"anim1")
    
    tl2.from(".line2.left",{
        x:-300,
        opacity:0,
        duration:0.5
    },"anim2")
    
    tl2.from(".line2.right",{
        x:300,
        opacity:0,
        duration:0.5
    },"anim2")
}

page2animation()
// gsap.from(".services h3",{
//     x:-200,
//     opacity:0,
//     duration:0.7,
//     scrollTrigger:{
//         trigger:".services h3",
//         scroller:"body",
//         start:"top 50%"
//     }
// })

// gsap.from(".services p",{
//     x:200,
//     opacity:0,
//     duration:0.7,
//     scrollTrigger:{
//         trigger:".services p",
//         scroller:"body",
//         start:"top 50%"
//     }
// })
