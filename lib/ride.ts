import { approvedContent, type EditorialContent } from './aventra-content.ts';

export type Scene = {
  id: string; name: string; day: string; night: string;
  caption: string; enabled: boolean; original: boolean;
};
export type RideConfig = {
  schemaVersion: 2;
  title: string; subtitle: string; welcome: string; enterLabel: string;
  outroTitle: string; outroText: string; scenes: Scene[];
  content: EditorialContent;
};
const originalCatalog = Object.freeze([
  ['helmet', 'El comienzo', 'banner', 'Toda buena historia empieza con un viaje.'],
  ['horse', 'La ciudad', 'ciudad', 'Sin prisa. Solo tú y el camino.'],
  ['valley', 'La carretera', 'carretera', 'La rutina queda atrás. El camino continúa.'],
  ['bandipur', 'El pueblo', 'pueblo', 'Cada parada también cuenta una historia.'],
  ['snow', 'El encuentro', 'encuentro', 'El camino también se comparte.'],
].map(([id, name, file, caption]) => Object.freeze({
  id, name, day: `/videos/${file}.mp4`, night: `/videos/${file}.mp4`,
  caption, enabled: true, original: true,
})));

const aventraDefaults = Object.freeze({
  title: 'Cada kilómetro cuenta una historia.',
  subtitle: 'Que lo único pendiente sea el próximo destino.',
  welcome: 'Tu moto. Tu historia. Tu camino.',
  enterLabel: 'Empieza el recorrido',
  outroTitle: 'Confianza para seguir avanzando.',
  outroText: 'Tu moto es mucho más que un medio de transporte. Aventra reúne su historia, sus cuidados y las personas con quienes compartes el camino para acompañarte antes, durante y después de cada recorrido.',
});
export const defaultConfig: RideConfig = {
  schemaVersion: 2,
  ...aventraDefaults,
  content: { ...approvedContent },
  scenes: originalCatalog.map(scene => ({ ...scene })),
};

export function mobileSource(source: string, small: boolean) {
  return small && /^\/videos\/(banner|ciudad|carretera|pueblo|encuentro)\.mp4$/.test(source) ? source.replace('/videos/', '/videos/mobile/') : source;
}
