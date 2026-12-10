'use client';
import {useEffect,useState} from 'react';
import {ArrowUpRight,Menu,Moon,Sun,X} from 'lucide-react';

export const chapters=[['inicio','El comienzo'],['moto','Tu moto'],['tranquilidad','Prepararse'],['rodadas','El camino'],['comunidad','Encuentro'],['esencia','La historia']] as const;
export function ExperienceNavigation({night,onNight}:{night:boolean;onNight:()=>void}){
  const [open,setOpen]=useState(false),[overHero,setOverHero]=useState(true),[active,setActive]=useState('inicio');
  useEffect(()=>{
    let frame=0;
    const update=()=>{
      cancelAnimationFrame(frame);frame=requestAnimationFrame(()=>{
        const journey=document.querySelector('.continuous-journey')?.getBoundingClientRect();setOverHero(!!journey&&journey.top<90&&journey.bottom>90);
        let id='inicio';
        for(const [chapter] of chapters){const element=document.getElementById(chapter);if(element&&element.getBoundingClientRect().top<window.innerHeight*.35)id=chapter;}
        if((document.getElementById('descarga')?.getBoundingClientRect().top??Infinity)<window.innerHeight*.35)id='descarga';
        setActive(id);
      });
    };update();window.addEventListener('scroll',update,{passive:true});window.addEventListener('resize',update);
    return()=>{cancelAnimationFrame(frame);window.removeEventListener('scroll',update);window.removeEventListener('resize',update);};
  },[]);
  useEffect(()=>{if(!open)return;const key=(e:KeyboardEvent)=>{if(e.key==='Escape')setOpen(false);};window.addEventListener('keydown',key);return()=>window.removeEventListener('keydown',key);},[open]);
  return <header className={`site-header ${overHero&&!open?'on-film':''} ${open?'menu-open':''}`}>
    <a className="wordmark" href="#inicio" onClick={()=>setOpen(false)} aria-label="Aventra, el comienzo"><img src="/aventra-logo.png" alt="" width="32" height="32"/><span>Aventra</span></a>
    <nav className="desktop-nav" aria-label="Capítulos">{chapters.map(([id,label])=><a key={id} href={`#${id}`} aria-current={active===id?'location':undefined}>{label}</a>)}</nav>
    <div className="header-actions"><button className="header-icon" onClick={onNight} role="switch" aria-label="Modo nocturno" aria-checked={night}>{night?<Sun size={18}/>:<Moon size={18}/>}</button><a href="#descarga" className="nav-cta">Conoce la app<ArrowUpRight size={16}/></a><button className="header-icon menu-toggle" onClick={()=>setOpen(!open)} aria-expanded={open} aria-controls="chapter-menu" aria-label={open?'Cerrar menú':'Abrir menú'}>{open?<X/>:<Menu/>}</button></div>
    {open&&<nav id="chapter-menu" className="mobile-nav" aria-label="Todos los capítulos">{[...chapters,['descarga','Lleva Aventra contigo']].map(([id,label],i)=><a key={id} href={`#${id}`} onClick={()=>setOpen(false)}><span>0{i+1}</span>{label}<ArrowUpRight size={17}/></a>)}</nav>}
  </header>;
}
