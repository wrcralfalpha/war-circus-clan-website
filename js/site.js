document.addEventListener("DOMContentLoaded",()=>{
  const toggle=document.querySelector(".mobile-toggle");
  const nav=document.querySelector("nav");
  if(toggle&&nav){
    if(!nav.id) nav.id="site-navigation";
    toggle.setAttribute("aria-controls",nav.id);
    toggle.setAttribute("aria-expanded","false");
    toggle.addEventListener("click",()=>{
      const open=nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded",String(open));
    });
  }

  // Store the language explicitly selected by the visitor.
  document.querySelectorAll(".lang a").forEach(link=>{
    link.addEventListener("click",()=>{
      try {
        const label=(link.textContent||"").trim().toUpperCase();
        if(label==="DE") localStorage.setItem("wc-language","de");
        if(label==="EN") localStorage.setItem("wc-language","en");
      } catch(error) {}
    });
  });

  const box=document.querySelector(".lightbox");
  if(box){
    const target=box.querySelector("img");
    const closeButton=box.querySelector("button");
    let lastTrigger=null;
    const close=()=>{
      box.classList.remove("open");
      target.src="";
      document.body.style.overflow="";
      if(lastTrigger) lastTrigger.focus();
    };
    document.querySelectorAll("[data-lightbox]").forEach(link=>{
      link.addEventListener("click",e=>{
        e.preventDefault();
        lastTrigger=link;
        target.src=link.dataset.full||link.href;
        box.classList.add("open");
        document.body.style.overflow="hidden";
        closeButton.focus();
      });
    });
    closeButton.addEventListener("click",close);
    box.addEventListener("click",e=>{if(e.target===box)close();});
    box.addEventListener("keydown",e=>{
      if(e.key==="Tab"){e.preventDefault();closeButton.focus();}
    });
    document.addEventListener("keydown",e=>{if(e.key==="Escape"&&box.classList.contains("open"))close();});
  }
});
