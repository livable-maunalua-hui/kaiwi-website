import type { ImageMetadata } from 'astro';
import { plaque } from './photos';
import img1972 from '../assets/timeline/1972.jpg';
import img1983 from '../assets/timeline/1983.jpg';
import img1988 from '../assets/timeline/1988.jpg';
import img2004 from '../assets/timeline/2004.jpg';
import img2006 from '../assets/timeline/2006a.jpg';
import img2010 from '../assets/timeline/2010.jpg';
import img2015 from '../assets/timeline/2015.jpg';

export interface TimelineImage {
  src: ImageMetadata;
  alt: string;
}

export interface TimelineEvent {
  year: number;
  title: string;
  text: string;
  images?: TimelineImage[];
}

export const events: TimelineEvent[] = [
  {
    year: 1972,
    title: 'The community organizes against a 7,756-room resort',
    text: 'Residents organize to oppose a proposed 7,756-room resort at Awāwamalu, beginning the long effort to protect the Kaiwi Coast.',
    images: [{ src: img1972, alt: 'A 1972 flyer reading “We can stop this Makapuʻu madness” inviting people to a rally' }],
  },
  {
    year: 1983,
    title: 'The City rezones Awāwamalu',
    text: 'After ten years of community effort to stop the proposed resort, Awāwamalu is rezoned from urban to conservation, protecting the area from urban development.',
    images: [{ src: img1983, alt: 'A rocky shoreline and calm water with green hills in the distance' }],
  },
  {
    year: 1987,
    title: 'The coastal view is recognized',
    text: 'The City’s Coastal View Study notes that the Koko Head viewshed, from Hanauma Bay to Makapuʻu, has long been recognized for its unique visual and environmental qualities. It describes the view as the high point of a continuous visual sequence seen from Maunalua or Waimānalo.',
  },
  {
    year: 1988,
    title: '40,000 signatures in 10 weeks',
    text: 'After collecting 40,000 signatures in 10 weeks, the Save Sandy Beach Initiative is placed on the ballot. Residents vote overwhelmingly to rezone land mauka of Sandy Beach Park from residential to preservation, preventing a luxury residential subdivision. The Legislature unanimously passes a resolution asking the Department of Land and Natural Resources (DLNR) to develop a park plan for the Kaiwi Coast.',
    images: [{ src: img1988, alt: 'Supporters holding a banner that reads “Thank you!” after the Save Sandy Beach vote' }],
  },
  {
    year: 1989,
    title: 'The ballot initiative is struck down, then the Council acts',
    text: 'The Hawaiʻi Supreme Court strikes down the Save Sandy Beach ballot initiative and removes all counties’ land-use initiative voting rights. Weeks later, the City Council votes unanimously to rezone the parcels mauka of Sandy Beach from residential to preservation.',
  },
  {
    year: 1995,
    title: 'A development deal is dropped',
    text: 'Landowners and developers work out a deal with the City that would have allowed development of 12 parcels in the Maunalua to Makapuʻu area. Community groups led by the Kaiwi Action Council organize to oppose the scheme, and it is eventually dropped. The State releases a draft environmental impact statement and Master Plan for the proposed Kaiwi State Park.',
  },
  {
    year: 1998,
    title: 'The State condemns land for a Kaiwi State Park',
    text: 'The State condemns 305 acres at Awāwamalu for the proposed Kaiwi State Park, while the City completes the purchase of land near Sandy Beach Park once targeted for development. The City also rezones Queen’s Beach in response to a ten-year community effort to stop major hotel development on the coast between Sandy Beach and Makapuʻu. After a long court fight, the Hawaiʻi Supreme Court affirms the rezoning in 1991.',
  },
  {
    year: 2002,
    title: 'The City buys land near Sandy Beach Park',
    text: 'The City purchases the land near Sandy Beach Park that had been targeted for development.',
  },
  {
    year: 2004,
    title: 'The Kaiwi Coalition is formed',
    text: 'Organizers from Save Sandy Beach mentor a new community grassroots nonprofit called Livable Hawaiʻi Kai Hui. Together they create the Kaiwi Coalition, a committee forever vigilant to keep the Kaiwi Coast, mauka to makai, in its wild and natural state.',
    images: [{ src: img2004, alt: 'A large group of Kaiwi Coalition supporters in matching white shirts, with Koko Head behind them' }],
  },
  {
    year: 2006,
    title: '“No Cabins on Kaiwi”',
    text: 'The community launches the “No Cabins on Kaiwi” campaign after plans are announced for 180 “resort cabins” on mauka land zoned for preservation. Responding to community opposition organized by the Kaiwi Coalition, the City of Honolulu tightens rules for developing preservation-zoned land.',
    images: [{ src: img2006, alt: 'A woman holding a megaphone beside a sign that reads “No cabins on Kaiwi!”' }],
  },
  {
    year: 2009,
    title: 'A new developer buys the mauka lands',
    text: 'A new developer purchases the 182-acre Kaiwi mauka lands for $9 million and announces plans to build a “golf academy” and visitor facilities.',
  },
  {
    year: 2010,
    title: 'The shoreline is reclassified to conservation',
    text: 'Urged by the Kaiwi Coalition and the community, the State Land Use Commission votes unanimously to reclassify the Kaiwi Scenic Shoreline from “urban” to “conservation.” The area covers about 215 acres of state-owned land between Awāwamalu (Queen’s Beach) and the Makapuʻu Lighthouse, and the change helps ensure the preservation of the makai region of the Kaiwi Coast.',
    images: [{ src: img2010, alt: 'Community members and officials standing together holding a map of the Kaiwi Coast' }],
  },
  {
    year: 2011,
    title: 'Efforts to buy the mauka lands begin',
    text: 'The Kaiwi Coalition, under the nonprofit Livable Hawaiʻi Kai Hui, starts discussions about purchasing the Kaiwi mauka lands and contacts The Trust for Public Land for help.',
  },
  {
    year: 2014,
    title: '$3.5 million toward the purchase',
    text: 'The City’s Clean Water and Natural Lands Program and the State’s Legacy Land Conservation Program award $3.5 million toward the purchase of the mauka parcels.',
  },
  {
    year: 2015,
    title: '$600,000 in three months',
    text: 'The community raises $600,000 in three months to cap off the funds needed for the mauka land acquisition and to start up stewardship.',
    images: [{ src: img2015, alt: 'Community members holding a large check and Save Kaiwi Mauka signs' }],
  },
  {
    year: 2018,
    title: 'The mauka lands are saved and the community is honored',
    text: 'Kaiwi Explorations 2018 opens Parcel 1 to the public with two days of guided hikes. New partners join the Kaiwi Coalition: Livable Hawaiʻi Kai Hui and The Trust for Public Land welcome Hui Nalu Canoe Club, Kamehameha Schools, and the Sierra Club of Hawaiʻi Oʻahu Group. Together, the community helped save the Kaiwi Coast mauka lands, completing a 40-year movement to protect the entire Kaiwi Coast. The Kaiwi Coalition and Livable Hawaiʻi Kai Hui, together with the DLNR Division of State Parks, dedicate a bronze plaque at the Makapuʻu Point Lighthouse Trail honoring the many residents who opposed urban development along the coast.',
    images: [{ src: plaque.src, alt: plaque.alt }],
  },
  
];
