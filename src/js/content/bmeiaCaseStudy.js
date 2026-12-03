const gallery = [
  { src: "img/bmeia/enhanced/pic01.jpg", alt: "A panoramic cityscape spans the BMEIA touchwall." },
  { src: "img/bmeia/enhanced/pic02.jpg", alt: "Visitors gather around a map on the touchwall." },
  { src: "img/bmeia/enhanced/pic03.jpg", alt: "A visitor points to a location on the illuminated map." },
  { src: "img/bmeia/enhanced/pic04.jpg", alt: "Maps, photographs and text panels share the wide display." },
];

/** Project copy and credits, kept separate from the shared page layout. */
const bmeiaCaseStudy = {
  "path": "/bmeia",
  "title": "BMEIA Touchwall",
  "category": "Geospatial visualisation",
  "introduction": "Austria’s international activities on a shared interactive media wall.",
  "highlights": [
    "interactive media wall",
    "GeoPulse",
    "gigapixel imagery",
    "three people"
  ],
  "credits": [
    {
      "label": "Client",
      "value": "Austrian Federal Ministry for Europe, Integration and Foreign Affairs"
    },
    {
      "label": "Developed at",
      "value": "Ars Electronica Solutions"
    },
    {
      "label": "My role",
      "value": "Interactive media-wall implementation"
    }
  ],
  "context": "In December 2015, Ars Electronica Solutions created an interactive media wall for the Austrian Federal Ministry for Europe, Integration and Foreign Affairs. It used data visualisation to help visitors explore Austria’s international activities and compare information across countries.",
  "approach": "Three landscape screens formed a wall powered by a customised GeoPulse application, with content managed through a CMS. Features included gigapixel imagery and geospatial visualisation. Active mode supported up to three people at once, while presentation mode used the full display.",
  "impact": "The same installation supported shared exploration and full-screen presentations, bringing Austria’s international activities into a visual, navigable format.",
  "contribution": "As part of Ars Electronica Solutions, I implemented the media wall and its customised GeoPulse application. My work helped bring geospatial information and gigapixel imagery into a display designed for both shared exploration and presentations.",
  "technologies": [
    "C++",
    "JUCE",
    "OpenGL",
    "TUIO",
    "PostgreSQL"
  ],
  "hero": {
    "src": "img/bmeia/enhanced/pic01.jpg",
    "alt": "A panoramic cityscape spans the BMEIA touchwall.",
    "width": 3840,
    "height": 2160,
    "caption": "BMEIA Touchwall · Geospatial data and gigapixel imagery"
  },
  gallery,
};

export default bmeiaCaseStudy;
