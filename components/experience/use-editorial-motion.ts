'use client';
import {useEffect} from 'react';
import {gsap} from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';

export function useEditorialMotion(){
 useEffect(()=>{
  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.config({ignoreMobileResize:true});
  const root=document.querySelector<HTMLElement>('.aventra-experience');
  if(!root)return;
  let disposed=false;
  const media=gsap.matchMedia();
  media.add({desktop:'(min-width:768px)',reduce:'(prefers-reduced-motion:reduce)'},context=>{
   const {desktop,reduce}=context.conditions!;
   if(reduce)return;
   const scope=gsap.context(()=>{
    gsap.utils.toArray<HTMLElement>('.reveal',root).forEach(element=>{
     const words=element.querySelectorAll('.motion-word');
     if(words.length){
      gsap.from(words,{yPercent:110,duration:.85,stagger:.045,ease:'power3.out',scrollTrigger:{trigger:element,start:'top 92%',once:true}});
     }else{
      gsap.from(element,{y:desktop?28:16,opacity:.25,duration:.8,ease:'power2.out',scrollTrigger:{trigger:element,start:'top 94%',once:true}});
     }
    });
    const atlas=root.querySelector<HTMLElement>('.route-atlas');
    const stage=atlas?.querySelector<HTMLElement>('.atlas-stage');
    if(atlas&&stage){
     const timeline=gsap.timeline({scrollTrigger:{id:'route-atlas',trigger:atlas,start:'top top',end:()=>`+=${Math.max(1,atlas.offsetHeight-stage.offsetHeight)}`,scrub:.45,invalidateOnRefresh:true}});
     timeline.fromTo('.atlas-print',{scale:.88,rotation:desktop?-7:-3,y:desktop?65:20},{scale:1,rotation:0,y:0,ease:'none',duration:1},0)
      .fromTo('.postcard-city',{x:desktop?-80:-20,y:100,rotation:-16},{x:0,y:0,rotation:-7,ease:'none',duration:1},0)
      .fromTo('.postcard-road',{x:desktop?90:20,y:160,rotation:16},{x:0,y:0,rotation:8,ease:'none',duration:1},0)
      .fromTo('.atlas-copy',{y:28},{y:0,ease:'none',duration:.8},0);
    }
    const memory=root.querySelector<HTMLElement>('.journey-illustration');
    if(memory){
     gsap.fromTo(memory,{scale:desktop ? .94 : .98,rotation:desktop?-1.5:0},{scale:1,rotation:0,ease:'none',scrollTrigger:{trigger:memory,start:'top 95%',end:'center 48%',scrub:.45}});
    }
    gsap.fromTo('.care-statement-line',{opacity:.24,y:12},{opacity:1,y:0,stagger:.25,ease:'none',scrollTrigger:{trigger:'.care-statement',start:'top 85%',end:'bottom 60%',scrub:.3}});
    if(desktop){
     gsap.from('.principles-band span',{y:30,opacity:.25,stagger:.1,duration:.7,ease:'power2.out',scrollTrigger:{trigger:'.principles-band',start:'top 92%',once:true}});
    }
   },root);
   return()=>scope.revert();
  });
  const initialHash=window.location.hash.slice(1);
  document.fonts.ready.then(()=>{
   if(disposed)return;
   ScrollTrigger.refresh();
   if(initialHash)document.getElementById(initialHash)?.scrollIntoView({behavior:'instant'});
  });
  return()=>{disposed=true;media.revert();};
 },[]);
}
