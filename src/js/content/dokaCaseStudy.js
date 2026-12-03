const gallery = [
  { src: "img/doka/pic01.jpg", alt: "A wide touchscreen and yellow worktable inside the Doka exhibition pavilion." },
  { src: "img/doka/pic02.jpg", alt: "The bright pavilion interior with its long yellow table and wall displays." },
  { src: "img/doka/pic03.jpg", alt: "Visitors examine a map on the exhibition screen." },
  { src: "img/doka/pic04.jpg", alt: "An information window overlays a globe on the exhibit interface." },
  { src: "img/doka/pic05.jpg", alt: "The yellow Doka pavilion illuminated at dusk." },
  { src: "img/doka/pic06.jpg", alt: "An elevated view of the yellow pavilion and exhibition crowds." },
  { src: "img/doka/pic07.jpg", alt: "The pedestrian approach between yellow exhibition structures." },
];

/** Project copy and credits, kept separate from the shared page layout. */
const dokaCaseStudy = {
  "path": "/doka",
  "title": "Doka at BAUMA",
  "category": "Interactive data walls",
  "introduction": "A global network of construction projects, explored through touch.",
  "highlights": [
    "explored through touch",
    "interactive Reference Walls",
    "GeoStage",
    "georeferenced data"
  ],
  "credits": [
    {
      "label": "Client",
      "value": "Doka Group"
    },
    {
      "label": "Developed at",
      "value": "Ars Electronica Solutions"
    },
    {
      "label": "My role",
      "value": "GeoStage software development"
    }
  ],
  "context": "For Doka Group’s booth at BAUMA, the international construction and mining machinery fair, Ars Electronica Solutions created two interactive Reference Walls to present the company’s worldwide network through georeferenced data.",
  "approach": "Each wall combined 12 monitors with animated effects to attract visitors. A globe formed the main interface: visitors could rotate it, zoom in and select locations to explore videos, photographs, text and statistics. I contributed to the GeoStage software behind the installation.",
  "impact": "The walls became entrance points to Doka’s exhibition, making its international references explorable and supporting conversations between visitors and the sales team.",
  "contribution": "I contributed to the GeoStage software as part of the Ars Electronica engineering team. The software connected the touch-controlled globe with the photographs, videos and project information presented across the Reference Walls.",
  "technologies": [
    "C#",
    "Unity 3D",
    "TUIO",
    "QGIS",
    "Global Mapper"
  ],
  "hero": {
    "src": "img/doka/pic01.jpg",
    "alt": "A wide touchscreen and yellow worktable inside the Doka exhibition pavilion.",
    "width": 1920,
    "height": 1217,
    "caption": "Doka Group · Interactive Reference Walls at BAUMA"
  },
  gallery,
};

export default dokaCaseStudy;
