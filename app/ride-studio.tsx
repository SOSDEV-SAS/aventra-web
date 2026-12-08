'use client';
import {useState} from 'react';
import {ArrowUpRight} from 'lucide-react';
import {defaultConfig} from '@/lib/ride';
import {ExperienceNavigation} from '@/components/experience/navigation';
import {ImmersiveHero} from '@/components/experience/hero';
import {EditorialChapters} from '@/components/experience/chapters';
import {DownloadSection} from '@/components/experience/download';
import {useEditorialMotion} from '@/components/experience/use-editorial-motion';

export default function RideStudio(){
 const [night,setNight]=useState(false);
 const config=defaultConfig;
 useEditorialMotion();
 return <div className={`aventra-experience ${night?'theme-night':''}`}>
  <a className="skip-link" href="#rodadas">Saltar al contenido de Aventra</a>
  <ExperienceNavigation night={night} onNight={()=>setNight(value=>!value)}/>
  <main>
   <ImmersiveHero config={config} night={night}/>
   <EditorialChapters content={config.content}/>
   <DownloadSection title={config.content.downloadTitle} intro={config.content.downloadIntro}/>
  </main>
  <footer className="site-footer">
   <a className="wordmark" href="#inicio"><img src="/brand.svg" width="30" height="30" alt=""/><span>Aventra</span></a>
   <p className="footer-outro">{config.outroTitle}<span>{config.outroText}</span></p>
   <div><a href="#inicio">Volver al comienzo<ArrowUpRight size={14}/></a><a href="#descarga">Lleva Aventra contigo<ArrowUpRight size={14}/></a></div>
   <small>Ilustraciones conceptuales creadas para Aventra.</small><small>Aventra está en versión preliminar para Android.</small>
  </footer>
 </div>;
}
