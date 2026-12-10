'use client';
import {useState} from 'react';
import {ArrowUpRight} from 'lucide-react';
import {defaultConfig} from '@/lib/ride';
import {ExperienceNavigation} from '@/components/experience/navigation';
import {ContinuousJourney} from '@/components/experience/continuous-journey';
import {DownloadSection} from '@/components/experience/download';

export default function RideStudio(){
 const [night,setNight]=useState(false);
 const config=defaultConfig;
 return <div className={`aventra-experience continuous-experience ${night?'theme-night':''}`}>
  <a className="skip-link" href="#moto">Saltar al contenido de Aventra</a>
  <ExperienceNavigation night={night} onNight={()=>setNight(value=>!value)}/>
  <main>
   <ContinuousJourney/>
   <DownloadSection title={config.content.downloadTitle} intro={config.content.downloadIntro}/>
  </main>
  <footer className="site-footer">
   <a className="wordmark" href="#inicio"><img src="/aventra-logo.png" width="30" height="30" alt=""/><span>Aventra</span></a>
   <p className="footer-outro">{config.outroTitle}<span>{config.outroText}</span></p>
   <div><a href="#inicio">Volver al comienzo<ArrowUpRight size={14}/></a><a href="#descarga">Lleva Aventra contigo<ArrowUpRight size={14}/></a></div>
   <small>Ilustraciones conceptuales creadas para Aventra.</small><small>Aventra está en versión preliminar para Android.</small>
  </footer>
 </div>;
}
