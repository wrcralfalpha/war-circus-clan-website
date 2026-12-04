
document.addEventListener("DOMContentLoaded",()=>{
  const toggle=document.querySelector(".mobile-toggle");
  const nav=document.querySelector("nav");
  if(toggle&&nav) toggle.addEventListener("click",()=>nav.classList.toggle("open"));
  const box=document.querySelector(".lightbox");
  if(box){
    const target=box.querySelector("img");
    const close=()=>{box.classList.remove("open");target.src="";};
    document.querySelectorAll("[data-lightbox]").forEach(link=>{
      link.addEventListener("click",e=>{e.preventDefault();target.src=link.dataset.full||link.href;box.classList.add("open");});
    });
    box.querySelector("button").addEventListener("click",close);
    box.addEventListener("click",e=>{if(e.target===box)close();});
    document.addEventListener("keydown",e=>{if(e.key==="Escape")close();});
  }
});
