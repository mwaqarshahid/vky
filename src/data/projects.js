import plarem from "../assets/images/plarem.png";
import desiMarla from "../assets/images/desi-marla.png";
import ninja from "../assets/images/ninja.jpeg";
import telus from "../assets/images/telus.jpg";
import staples from "../assets/images/staples-2.jpg";
import kfh from "../assets/images/kfh-1.jpg";
import digbiHealth from "../assets/images/digbi-health-1.png";
import jonnyOnIt from "../assets/images/jonny-on-it-2.jpg";

export const projectsList = [
  {
    name: "Plarem",
    featured: true,
    link: "https://play.google.com/store/apps/details?id=com.plarem",
    image: plarem,
    imageFit: "contain",
    backgroundColor: "#A2A4A7",
    description:
      "A location-based reminder app that notifies you when you arrive at a place. Live on Google Play.",
  },
  {
    name: "Desi Marla Calculator",
    featured: true,
    link: "https://desimarlacalculator.pk/",
    image: desiMarla,
    backgroundColor: "#1E293B",
    description:
      "A land-area calculator for Standard, Lahori and Multani marla, square feet and square yards.",
  },
  {
    name: "Ninja",
    link: "https://ananinja.com/sa/en",
    image: ninja,
    backgroundColor: "#320E4E",
    description: "An online grocery store based in MENA region.",
  },
  {
    name: "Telus",
    link: "https://www.telus.com/",
    image: telus,
    backgroundColor: "#320E4E",
    description:
      "A multinational telecom company providing services and products.",
  },
  {
    name: "Staples",
    link: "https://www.staples.ca/",
    image: staples,
    backgroundColor: "#FF0000",
    description: "An online e-commerce store based in America and Canada.",
  },
  {
    name: "KFH",
    link: "https://www.kfh.com/",
    image: kfh,
    backgroundColor: "#FFFFFF",
    description: "A pioneer Islamic bank based in Kuwait.",
  },
  {
    name: "Digbi Health",
    link: "https://digbihealth.com/",
    image: digbiHealth,
    backgroundColor: "#0000FF",
    description: `A digital therapeutics solution powered with AI for Polychronic
      Illnesses.`,
  },
  {
    name: "Jonny On It",
    link: "https://www.hypepotamus.com/jonny-on-it/",
    image: jonnyOnIt,
    backgroundColor: "#0000FF",
    imagePosition: "center bottom",
    description:
      "A mobile app that connects homeowners and realtors with local service providers.",
  },
];
