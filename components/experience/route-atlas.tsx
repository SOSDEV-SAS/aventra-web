import {ArrowDown,Route} from 'lucide-react';

/** Real ride stills and commissioned conceptual art share one editorial spread. */
export function RouteAtlas(){
 return <section className="route-atlas" id="rodadas-detalles" aria-labelledby="atlas-title">
  <div className="atlas-stage">
   <div className="atlas-copy">
    <p className="chapter-label"><span>02 / 01</span><i/>EL ARTE DE ENCONTRARNOS</p>
    <h2 id="atlas-title">Distintas motos.<br/>Un mismo <em>camino.</em></h2>
    <p>No hace falta ir lejos.<br/>Hace falta un buen plan y con quién compartirlo.</p>
    <a href="#plan-de-rodada" className="inline-link">Así empieza una rodada<ArrowDown size={18}/></a>
   </div>
   <div className="atlas-art">
    <figure className="atlas-print"><img src="/illustrations/atlas-compartido-v1.webp" srcSet="/illustrations/atlas-compartido-v1-768.webp 768w, /illustrations/atlas-compartido-v1.webp 1536w" sizes="(max-width:767px) 80vw, 50vw" width="1536" height="1024" alt="Ilustración conceptual de una carretera que conecta montañas andinas y dos motociclistas" loading="lazy" decoding="async"/><figcaption><Route size={14}/>ATLAS AVENTRA / EL CAMINO COMPARTIDO</figcaption></figure>
    <figure className="ride-postcard postcard-city"><img src="/posters/horse.jpg" alt="Una escena de la ciudad en el recorrido de Aventra" width="480" height="270" loading="lazy"/><figcaption>01 / La ciudad</figcaption></figure>
    <figure className="ride-postcard postcard-road"><img src="/posters/valley.jpg" alt="La carretera entre montañas, vista desde una moto" width="480" height="270" loading="lazy"/><figcaption>02 / La carretera</figcaption></figure>
   </div>
   <div className="atlas-foot"><span>UN PLAN. VARIAS HISTORIAS.</span><span>DESLIZA PARA ENCONTRAR EL CAMINO<ArrowDown size={13}/></span></div>
  </div>
 </section>;
}
