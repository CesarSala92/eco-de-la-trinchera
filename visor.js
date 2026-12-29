/* Visor de fotos: al tocar una foto (.foto img) se abre ampliada. En el móvil se desliza de lado para recorrerla. Lo usan index.html y brigada.html. */
{
const css=document.createElement("style");css.textContent=`.foto .marco{cursor:zoom-in}
#visor{border:0;padding:0;margin:0;width:100%;height:100%;max-width:none;max-height:none;background:#12100e;color:#e8e2d2}
#visor[open]{display:grid;grid-template-rows:auto minmax(0,1fr) auto}#visor::backdrop{background:#12100e}
#visor button{justify-self:end;background:none;border:0;color:inherit;font:700 17px Texto,Georgia,serif;padding:14px 18px;min-height:48px;cursor:pointer;text-decoration:underline;text-underline-offset:3px}
#visor div{overflow:auto;display:flex;overscroll-behavior:contain}#visor img{margin:auto;display:block;filter:sepia(.18);flex:none;height:100%;width:auto}
@media(min-width:721px){#visor img{height:auto;max-width:100%;max-height:100%;width:min(100%,1400px);object-fit:contain}}
#visor p{margin:0;text-align:center;font-style:italic;font-size:16px;padding:12px 16px max(16px,env(safe-area-inset-bottom))}`;document.head.append(css);
const d=document.createElement("dialog");d.id="visor";d.setAttribute("aria-label","Foto ampliada");d.innerHTML='<button type="button">Cerrar</button><div tabindex="0"><img alt=""></div><p></p>';document.body.append(d);
const caja=d.querySelector("div"),im=d.querySelector("img");let foco;
const abre=m=>{const o=m.querySelector("img");foco=m;im.src=o.src;im.alt=o.alt;d.querySelector("p").textContent=m.closest("figure")?.dataset.pie||m.nextElementSibling?.textContent||"";d.showModal();const c=()=>caja.scrollLeft=(caja.scrollWidth-caja.clientWidth)/2;im.complete?c():im.onload=c};
d.querySelector("button").onclick=()=>d.close();caja.onclick=e=>{if(e.target===caja)d.close()};d.onclose=()=>foco?.focus();
document.addEventListener("click",e=>{const m=e.target.closest(".foto .marco");if(m)abre(m)});
document.addEventListener("keydown",e=>{const m=e.target.closest?.(".foto .marco");if(m&&(e.key==="Enter"||e.key===" ")){e.preventDefault();abre(m)}});
const pon=()=>document.querySelectorAll(".foto .marco:not([role])").forEach(m=>{m.setAttribute("role","button");m.tabIndex=0;m.setAttribute("aria-label","Ampliar la foto")});
const ob=new MutationObserver(pon);ob.observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:["class"]});pon();
}
