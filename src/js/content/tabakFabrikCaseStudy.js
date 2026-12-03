const gallery = [
  { src: "img/tabakfabrik/pic01.png", alt: "A visitor faces a projection of a luminous figure at Tabak Fabrik." },
  { src: "img/tabakfabrik/pic02.png", alt: "Figures crouch beneath a projection of radiating white lines." },
  { src: "img/tabakfabrik/pic03.png", alt: "Visitors face a dense black-and-white particle projection." },
  { src: "img/tabakfabrik/pic04.png", alt: "A silhouette stands beside a branching stream of light." },
  { src: "img/tabakfabrik/pic05.png", alt: "Bright clusters of dots stretch across the projection wall." },
  { src: "img/tabakfabrik/pic06.png", alt: "A tall column of white particles fills the centre of the projection." },
  { src: "img/tabakfabrik/pic07.png", alt: "White lines fan outward across the projection surface." },
];

/** Project copy and credits, kept separate from the shared page layout. */
const tabakFabrikCaseStudy = {
  "path": "/tabakFabrik",
  "title": "Tabak Fabrik",
  searchTitle: "Tabak Fabrik – Generative art installation",
  "category": "Generative art",
  "introduction": "Personal memories translated into a generative visual narrative.",
  "highlights": [
    "generative visual narrative",
    "photogrammetry",
    "3D models",
    "binary code",
    "animation framework"
  ],
  "credits": [
    {
      "label": "Project",
      "value": "Personal generative artwork"
    },
    {
      "label": "Place",
      "value": "Tabak Fabrik, Linz, Austria"
    },
    {
      "label": "My role",
      "value": "Concept, 3D reconstruction & development"
    }
  ],
  "context": "Tabak Fabrik is a 12-minute visual piece created from memories of my two years working at Ars Electronica Solutions. The former tobacco factory in Linz became a creative hub and a setting for the places, people and events explored in the work.",
  "approach": "Using photogrammetry, I recreated buildings, spaces, statues and objects as 3D models. I then developed an animation framework driven by data from meaningful moments: emails, web traffic, images and sounds converted into binary code.",
  "impact": "The result is an abstract narrative about experiences that remain, turning traces of everyday life into moving visual forms. For privacy reasons, the underlying data is not shown; the gallery presents stills from the visual work.",
  "contribution": "I developed the artwork from the initial concept through to its visual realisation. I used photogrammetry to reconstruct places and objects as 3D models, processed the source data and wrote the shaders and animation framework that turned those traces into a generative narrative.",
  "technologies": [
    "Three.js",
    "Wireshark",
    "GLSL",
    "Agisoft PhotoScan"
  ],
  "hero": {
    "src": "img/tabakfabrik/pic01.png",
    "alt": "A visitor faces a projection of a luminous figure at Tabak Fabrik.",
    "width": 1920,
    "height": 1280,
    "caption": "Tabak Fabrik · Stills from a 12-minute generative visual piece"
  },
  gallery,
};

export default tabakFabrikCaseStudy;
