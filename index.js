var close_btn = document.getElementById("offer-close")
var offer_bar = document.querySelector(".offer-bar") 

close_btn.addEventListener("click",function(){

    console.log("hello")
    offer_bar.style.display="none"


})


var sideNavMenu=document.querySelector(".navbar-menu-toggle")
var sidenavbar = document.querySelector(".side-navbar")
sideNavMenu.addEventListener("click",function(){
   
    sidenavbar.style.marginLeft="0px"
})

document.getElementById("side-navbar-close").addEventListener("click",()=>{
    document.querySelector(".side-navbar").style.marginLeft = "-60%"
})

var sliderleftbutton = document.getElementById("slider-left-activate")
var sliderrightbutton =document.getElementById("slider-right-activate")
var sliderimage= document.querySelector(".slider-image-container")
var slidermargin=0

// console.log(sliderleftbutton)       

sliderrightbutton.addEventListener("click",function(){
    slidermargin=slidermargin+100

    if(slidermargin>200)
    {
        slidermargin=0
        sliderimage.style.marginLeft="0px";
    }
    else{
        sliderimage.style.marginLeft="-"+slidermargin+"vw";
    }
    
}
)

sliderleftbutton.addEventListener("click",function(){

    if(slidermargin==0)
    {
       
        slidermargin=200
        sliderimage.style.marginLeft="-"+slidermargin+"vw";
    }
    else{

        slidermargin=slidermargin-100
    sliderimage.style.marginLeft="-"+slidermargin+"vw";
    }
    
    
}
)


var likebuttons=document.querySelectorAll(".like-button")

likebuttons.forEach((btn)=>{
    btn.addEventListener("click",function(e){
        
        
        if(e.target.src.indexOf("blackheart")>0)
        {
            console.log("jkjk");
            e.target.src="./images/redheart.png"
        }
        else{
            e.target.src="./images/blackheart.png"
        }
    })
})


 const reveals = document.querySelectorAll(".initial-scroll-animate");

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");
        // optional: unobserve so animation runs only once
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 }); // 20% visible

  reveals.forEach(el => observer.observe(el));


