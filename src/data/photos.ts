import type { ImageMetadata } from 'astro';

const files = import.meta.glob<{ default: ImageMetadata }>('../assets/photos/*/*.jpg', { eager: true });

export interface Photo {
  src: ImageMetadata;
  alt: string;
  caption?: string;
}

export function photo(folder: string, n: number, alt: string, caption?: string): Photo {
  const key = `../assets/photos/${folder}/${folder}-${String(n).padStart(2, '0')}.jpg`;
  const file = files[key];
  if (!file) throw new Error(`Photo not found: ${key}`);
  return { src: file.default, alt, caption };
}

export const carousel: Photo[] = [
  photo('kaiwi-mauka', 8, 'Hikers on a dry, shrub-covered ridge on Kaiwi Mauka with Koko Head and the ocean beyond', 'Kaiwi Mauka, from the mountain lands to the sea'),
  photo('sandy-beach', 1, 'Footprints in golden sand at sunrise on Sandy Beach', 'Sunrise at Awāwamalu (Sandy Beach)'),
  photo('makapuu', 2, 'View from the Makapuʻu cliffs over a sandy bay and offshore islets', 'Makapuʻu Peninsula looking windward'),
  photo('scenics', 1, 'Waves breaking against black lava rock on the Kaiwi shoreline', 'Napaia (Alan Davis) Shoreline'),
  photo('peles-chair', 2, 'Pele’s Chair, a stack of lava rock rising from the coastline', 'Kapaliokamoa (Pele’s Chair)'),
  photo('kaiwi-mauka', 3, 'A volcanic cone rising above dry grassland on the Kaiwi mauka lands', 'Kohelepelepe (Kokocrater)'),
  photo('sandy-beach', 5, 'Sunrise light on the waves at Sandy Beach', 'Sunrise at Awāwamalu (Sandy Beach)'),
  photo('makapuu', 9, 'The red-roofed Makapuʻu lighthouse on a rocky point above the deep blue ocean', 'Makapuʻu Lighthouse'),
  photo('scenics', 3, 'A rocky tide pool with green hills in the distance', 'Kaʻiliʻili (Alan Davis) tidal pools'),
  photo('koko-head', 4, 'Sunset over the coast with Koko Head in the distance', 'Kuamoʻokane (Kokohead) sunrise above Hanauma Bay'),
  photo('peles-chair', 7, 'Turquoise water along the coast below a distant headland', 'Kahoʻohaihai (Alan Davis)'),
  photo('sandy-beach', 9, 'The sun setting behind a splashing wave', 'Wave splash at Awāwamalu (Sandy Beach) at sunrise'),
  photo('scenics', 4, 'Clear shallow water over golden sand with green hills beyond', 'Kahoʻohaihai (Alan Davis)'),
  photo('iwa-birds', 8, 'An ʻiwa (frigatebird) soaring against a blue sky', 'ʻIwa bird soaring'),
  photo('makapuu', 8, 'Coastal cliffs and an offshore islet seen from above', 'Makapuʻu Peninsula looking windward'),
  photo('koko-head', 8, 'A paved path through coastal grassland leading toward Koko Head', 'Kuamoʻokane (Kokohead) looking towards Kohelepelepe (Kokocrater)'),
  photo('peles-chair', 9, 'A calm sandy cove ringed by lava rock', 'Kahoʻohaihai (Alan Davis)'),
  photo('native-plants', 1, 'A carpet of native groundcover on lava rock with green hills behind', 'A carpet of blooming Hinahina kū kahakai at Napaia (Alan Davis)'),
  photo('sandy-beach', 10, 'A surfer riding a wave at Sandy Beach', 'Surfer in waves at Awāwamalu (Sandy Beach)'),
  photo('kaiwi-mauka', 6, 'A trail through dry shrubland on the Kaiwi mauka lands', 'Kaiwi Mauka in the kau wela (dry season)'),
  photo('scenics', 6, 'Yellow-green native groundcover with green hills behind', 'A carpet of Hinahina kū kahakai and pōhuehue at Napaia (Alan Davis)'),
  photo('makapuu', 1, 'Small islands off the coast seen from high above the ocean', 'Mānana (Rabbit Island) and Popoiʻa (Flat Island) off of Kaupō Beach near Makapuʻu'),
  photo('peles-chair', 1, 'Green headlands and deep blue water along the coast', 'Kapaliokamoa (Pele’s Chair)'),
  photo('koko-head', 5, 'A paved path through grassland at sunset', 'Sunrise at Kuamoʻokane (Kokohead) with Kohelepelepe (Kokocrater) in the distance'),
];

export const storyPhotos = {
  mauka: photo('kaiwi-mauka', 8, 'Hikers on a ridge in the Kaiwi mauka lands with the coast below'),
  community: photo('makapuu', 6, 'A bronze plaque at Makapuʻu honoring the residents who protected the Kaiwi Coast'),
  living: photo('native-plants', 3, 'Native plant with silvery-green leaves and small white and yellow flowers'),
};

export const volunteerHero = photo('native-plants', 1, 'Native coastal plants growing along the Kaiwi Coast');
export const historyHero = photo('makapuu', 12, '');

export const nativePlants: Photo[] = [
  photo('native-plants', 3, 'Native plant with rosettes of silvery-green leaves and small white and yellow flowers'),
  photo('native-plants', 9, 'A bright yellow flower among silvery, fern-like leaves'),
  photo('native-plants', 12, 'The white, spidery flower of a native coastal shrub'),
  photo('native-plants', 23, 'Small white flowers on a native shrub with thick green leaves'),
  photo('native-plants', 28, 'Clusters of pink-red papery fruits on a native shrub'),
  photo('native-plants', 6, 'An orange-red flower bud among small blue-green leaves'),
];

export const plaque = photo(
  'makapuu', 7,
  'Bronze plaque dated 2018 recognizing the many residents from all parts of Oʻahu who, over four decades, opposed urban development along the Kaiwi Coast from Hanauma to Makapuʻu, mauka to makai',
);
export const communityEvent = photo('save-sandy-beach-event', 1, 'A crowd gathered indoors for a community event about protecting Sandy Beach');
export const communityPanel = photo('save-sandy-beach-event', 2, 'Event speakers wearing flower lei, standing together after the program');


export const explorationsPhotos: Photo[] = [
  photo('kaiwi-explorations', 1, 'Kaiwi Coast volunteers gather together outdoors after a stewardship activity'),
  photo('kaiwi-explorations', 2, 'A guide shares information with a small group during a coastal hike'),
];

export const monkSeals: Photo[] = [
  photo('monk-seals', 1, 'Hawaiian monk seal photographed along the Kaiwi Coast'),
  photo('monk-seals', 2, 'Hawaiian monk seal resting on the shoreline'),
  photo('monk-seals', 3, 'Hawaiian monk seal along the coast'),
  photo('monk-seals', 4, 'Hawaiian monk seal resting near the water'),
  photo('monk-seals', 5, 'Hawaiian monk seal on a coastal beach'),
];

export const redTailedTropicBirds: Photo[] = [
  photo('red-tailed-tropic-birds', 1, 'Red-tailed tropicbird in flight'),
  photo('red-tailed-tropic-birds', 2, 'Red-tailed tropicbird soaring above the coast'),
  photo('red-tailed-tropic-birds', 3, 'Red-tailed tropicbird photographed in its coastal habitat'),
  photo('red-tailed-tropic-birds', 4, 'Red-tailed tropicbird with its long red tail streamers'),
  photo('red-tailed-tropic-birds', 5, 'Red-tailed tropicbird in the sky'),
  photo('red-tailed-tropic-birds', 6, 'Red-tailed tropicbird over the Kaiwi Coast'),
];

export const koleaBirds: Photo[] = [
  photo('kolea-birds', 1, 'Kolea, or Pacific golden plover, along the coast'),
  photo('kolea-birds', 2, 'Kolea standing on coastal groundcover'),
  photo('kolea-birds', 3, 'Kolea photographed in its coastal habitat'),
  photo('kolea-birds', 4, 'Kolea foraging along the shoreline'),
];

export const iwaBirds: Photo[] = [
  photo('iwa-birds-hawkins', 1, 'An ʻiwa, or great frigatebird, soaring above the coast'),
  photo('iwa-birds-hawkins', 2, 'ʻIwa in flight'),
  photo('iwa-birds-hawkins', 3, 'ʻIwa photographed over the Kaiwi Coast'),
  photo('iwa-birds-hawkins', 4, 'Great frigatebird gliding above the shoreline'),
  photo('iwa-birds-hawkins', 5, 'ʻIwa soaring in the sky'),
  photo('iwa-birds-hawkins', 6, 'ʻIwa in flight above coastal habitat'),
  photo('iwa-birds-hawkins', 7, 'Great frigatebird flying over the coast'),
  photo('iwa-birds-hawkins', 8, 'ʻIwa photographed in flight'),
  photo('iwa-birds-hawkins', 9, 'Great frigatebird against the sky'),
  photo('iwa-birds-hawkins', 10, 'ʻIwa soaring above the Kaiwi Coast'),
  photo('iwa-birds-hawkins', 11, 'Great frigatebird in flight'),
];
