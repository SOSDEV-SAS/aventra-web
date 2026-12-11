'use client';

import {useEffect, useRef, useState} from 'react';
import {ArrowDown, ArrowUpRight} from 'lucide-react';
import {gsap} from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';

const scenes = [
 {id:'inicio', image:'/posters/helmet.jpg', mobile:'/posters/helmet.jpg', eyebrow:'Tu moto. Tu historia. Tu camino.', title:<>Cada kilómetro cuenta una <em>historia.</em></>, text:'Y cada historia empieza mucho antes de salir.', link:'Empieza el recorrido'},
 {id:'moto', image:'/illustrations/moto-cinema-v2/frame-1-1920.webp', mobile:'/illustrations/moto-viaje-mobile.png', eyebrow:'Antes de salir', title:<>Todo empieza con <em>tu moto.</em></>, text:'Su identidad, sus kilómetros y sus cuidados, reunidos en un mismo lugar.', detail:'Conoce tu moto', content:<><p>Regístrala desde el catálogo o con sus datos manuales. Personaliza su perfil y conserva el historial de kilometraje y mantenimiento.</p><p>Registra cargas y gastos de combustible. El consumo se estima con suficientes registros entre tanques llenos. El acceso por NFC requiere Android con NFC habilitado y la app compilada instalada.</p></>},
 {id:'tranquilidad', image:'/illustrations/moto-cinema-v2/frame-4-1920.webp', mobile:'/illustrations/moto-cinema-v2/frame-4-mobile.webp', eyebrow:'Un momento para prepararte', title:<>La tranquilidad también viaja <em>contigo.</em></>, text:'Ten presentes tus fechas, tus cuidados y lo que necesitas antes de tomar el camino.', detail:'Qué puedes consultar', content:<><p>Conserva tus registros y consulta fuentes oficiales para tus obligaciones. Tus confirmaciones no equivalen a una verificación automática de las entidades.</p><p>Activa recordatorios locales de vencimientos y mantenimiento con una app compatible y permiso de notificaciones. Consulta las reglas de pico y placa disponibles para tu zona y confirma su vigencia y excepciones en la fuente oficial.</p></>},
 {id:'rodadas', image:'/posters/valley.jpg', mobile:'/posters/valley.jpg', eyebrow:'El camino se abre', title:<>Algunos caminos se disfrutan <em>en compañía.</em></>, text:'Descubre una salida, confirma tu lugar o crea el plan para encontrarse.', detail:'Así funciona una rodada', content:<><p>Define fecha, hora, municipio, dificultad y cupos. Añade el punto de encuentro, destino y paradas; comparte el plan con un enlace o código QR.</p><p>El punto exacto de encuentro es visible para el organizador y quienes tienen participación confirmada. El recorrido se abre en Google Maps; Aventra no ofrece navegación ni seguimiento en vivo.</p></>},
 {id:'comunidad', image:'/posters/snow.jpg', mobile:'/posters/snow.jpg', eyebrow:'En el camino nos encontramos', title:<>Lo que sabes puede ayudar a <em>alguien más.</em></>, text:'Comparte experiencias, haz preguntas y aprende de quienes también viven el camino.', detail:'Comunidad y conocimiento', content:<><p>Participa en el foro con preguntas, respuestas y votos; también puedes reportar contenido o bloquear usuarios.</p><p>Consulta el manual oficial disponible para tu moto o solicita que se incorpore. El asistente depende de un manual validado y de su disponibilidad para tu modelo; sus respuestas orientan y no sustituyen una revisión profesional.</p></>},
 {id:'esencia', image:'/illustrations/memoria-del-camino-v1.webp', mobile:'/illustrations/memoria-viaje-mobile.png', eyebrow:'Después de cada recorrido', title:<>El viaje termina. Su historia <em>continúa.</em></>, text:'Los kilómetros, las personas y los cuidados quedan contigo. Y siempre hay un próximo camino por descubrir.', link:'Conoce Aventra'},
];
const videos:Record<string,{desktop:string;mobile:string}> = {
 inicio:{desktop:'/videos/banner.mp4',mobile:'/videos/mobile/banner.mp4'},
 rodadas:{desktop:'/videos/ciudad.mp4',mobile:'/videos/mobile/ciudad.mp4'},
 comunidad:{desktop:'/videos/encuentro-loop.mp4',mobile:'/videos/mobile/encuentro-loop.mp4'},
};

export function ContinuousJourney(){
 const root=useRef<HTMLElement>(null);
 const [paused,setPaused]=useState(false);
 const [reduced,setReduced]=useState(false);
 useEffect(()=>{
  const preference=matchMedia('(prefers-reduced-motion: reduce)');
  const update=()=>setReduced(preference.matches);update();
  preference.addEventListener('change',update);
  return()=>preference.removeEventListener('change',update);
 },[]);
 useEffect(()=>{
  const rootElement=root.current;if(!rootElement)return;
  const elements=Array.from(rootElement.querySelectorAll<HTMLVideoElement>('video[data-scene]'));
  const visible=new Set<string>();
  const update=()=>elements.forEach(element=>{
   if(paused||reduced||!visible.has(element.dataset.scene||'')||document.hidden)element.pause();
   else void element.play().catch(()=>setPaused(true));
  });
  const observer=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting)visible.add(entry.target.id);else visible.delete(entry.target.id);});update();},{threshold:.1});
  elements.forEach(element=>{const panel=rootElement.querySelector(`#${element.dataset.scene}`);if(panel)observer.observe(panel);});
  document.addEventListener('visibilitychange',update);update();
  return()=>{observer.disconnect();document.removeEventListener('visibilitychange',update);elements.forEach(element=>element.pause());};
 },[paused,reduced]);
 useEffect(()=>{
  const element=root.current;if(!element)return;
  gsap.registerPlugin(ScrollTrigger);
  const media=gsap.matchMedia();
  media.add('(prefers-reduced-motion: no-preference)',()=>{
   const images=gsap.utils.toArray<HTMLElement>('.journey-image',element);
   const panels=gsap.utils.toArray<HTMLElement>('.journey-moment',element);
   const ctx=gsap.context(()=>{
    images.forEach((image,index)=>{
     if(index===0)return;
     // The small viewport height can be shorter than innerHeight on mobile browsers.
     // Keep the opening image opaque until the visitor has actually scrolled.
     const start=()=>Math.max(panels[index].getBoundingClientRect().top+window.scrollY-window.innerHeight*.75,element.getBoundingClientRect().top+window.scrollY+window.innerHeight*.15);
     gsap.fromTo(image,{opacity:0,scale:1.08},{opacity:1,scale:1,ease:'none',scrollTrigger:{trigger:panels[index],start,end:'top 35%',scrub:true,invalidateOnRefresh:true}});
    });
    panels.forEach(panel=>{
     const copy=panel.querySelector('.journey-copy');
     if(copy)gsap.fromTo(copy,{y:45},{y:0,ease:'none',scrollTrigger:{trigger:panel,start:'top bottom',end:'top 30%',scrub:true}});
    });
   },element);
   return()=>ctx.revert();
  });
  return()=>media.revert();
 },[]);
 return <section className="continuous-journey" ref={root} aria-label="Un viaje con Aventra">
  <div className="journey-canvas" aria-hidden="true">
   {scenes.map(scene=><div className="journey-image" key={scene.id}><picture>
    <source media="(max-width:767px)" srcSet={scene.mobile}/>
    <img src={scene.image} alt="" loading={scene.id==='inicio'?'eager':'lazy'} decoding="async"/>
    </picture>{videos[scene.id]&&<video data-scene={scene.id} muted playsInline loop preload="metadata" poster={scene.image} aria-hidden="true"><source src={videos[scene.id].mobile} media="(max-width:767px)"/><source src={videos[scene.id].desktop}/></video>}
   </div>)}
   <div className="journey-canvas-shade"/>
  </div>
  <div className="journey-moments">
   {scenes.map((scene,index)=><article className="journey-moment" id={scene.id} key={scene.id}>
    {scene.id==='rodadas'&&<><span id="rodadas-detalles" className="journey-anchor"/><span id="plan-de-rodada" className="journey-anchor"/></>}
    <div className="journey-copy">
     <p className="journey-eyebrow"><span>{String(index+1).padStart(2,'0')}</span>{scene.eyebrow}</p>
     {index===0?<h1>{scene.title}</h1>:<h2>{scene.title}</h2>}
     <p className="journey-lead">{scene.text}</p>
     {scene.detail&&<details className="journey-detail"><summary>{scene.detail}<span aria-hidden="true"/></summary><div>{scene.content}</div></details>}
     {scene.link&&<a className="journey-link" href={index===0?'#moto':'#descarga'}>{scene.link}{index===0?<ArrowDown size={18}/>:<ArrowUpRight size={18}/>}</a>}
     {videos[scene.id]&&!reduced&&<button className="journey-video-control" onClick={()=>setPaused(value=>!value)}>{paused?'Reproducir videos':'Pausar videos'}</button>}
    </div>
    <span className="journey-position" aria-hidden="true">{String(index+1).padStart(2,'0')} <i/> {String(scenes.length).padStart(2,'0')}</span>
   </article>)}
  </div>
 </section>;
}
