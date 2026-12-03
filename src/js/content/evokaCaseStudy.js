const evokaCaseStudy = {
  path: "/evoka",
  title: "Èvokâ II",
  searchTitle: "Èvokâ II – Interactive installation at BCU Fribourg",
  category: "Interactive installations",
  introduction: "A memory of Fribourg becomes a way into its archives.",
  highlights: ["A memory of Fribourg", "nearly 70,000 images", "led frontend development in Unity", "indexing and searching the archive"],
  credits: [
    { label: "Format", value: "Permanent installation · 2026" },
    { label: "Location", value: "Cantonal and University Library, Fribourg" },
    { label: "My role", value: "Lead frontend developer & interaction design contributor" },
  ],
  context: "How do you invite someone into an archive when they have nothing in particular to look for? EPFL+ECAL Lab, BCU Fribourg and the Swiss Data Science Center spent four years exploring how personal memories could open up the library’s digital collections.",
  approach: "Visitors step into a booth, pick up a handset and share a memory of Fribourg. An AI-guided conversation surfaces related material from the library’s collections, which hold nearly 70,000 images alongside sound recordings, films and newspapers.",
  impact: "Unveiled at the 2026 European Heritage Days, Èvokâ II is now a permanent installation at BCU Fribourg. A visitor’s own story can lead them to a piece of local history they might never have thought to look for.",
  contribution: "I led frontend development in Unity and worked with the team in Figma to design the touchscreen interface and shape how visitors move through the experience. On the backend, I helped integrate a large language model (LLM) for indexing and searching the archive.",
  technologies: ["Unity", "Figma", "Large language models"],
  hero: {
    src: "img/evoka/evoka.jpg",
    alt: "A visitor sits at the touchscreen inside the wood and green fabric Èvokâ II booth.",
    width: 1920,
    height: 1280,
    caption: "Èvokâ II at BCU Fribourg. Photography © EPFL+ECAL Lab / Daniela & Tonatiuh.",
  },
  videos: [
    {
      type: "embed",
      src: "https://player.vimeo.com/video/1244713574?h=ea16958c5c&dnt=1",
      title: "Èvokâ II project film",
      caption: "The Èvokâ II experience in use.",
    },
  ],
  gallery: [
    { src: "img/evoka/pic04.jpg", alt: "A visitor holds the green handset while viewing archival material on the touchscreen." },
    { src: "img/evoka/pic05.jpg", alt: "A visitor selects an archival image on the touchscreen." },
    { src: "img/evoka/pic06.jpg", alt: "A close-up of the interface showing green dots around a selection of on-screen cards." },
    { src: "img/evoka/pic03.jpg", alt: "A visitor holding the handset, framed by the booth’s wooden sign and green curtain." },
    { src: "img/evoka/pic07.jpg", alt: "A hand holds the green handset in front of the curtain." },
    { src: "img/evoka/pic02.jpg", alt: "The booth and touchscreen in the library, with the green curtain partly drawn." },
  ],
};

export default evokaCaseStudy;
