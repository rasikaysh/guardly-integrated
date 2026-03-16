/**
 * Image Crop Utility
 * This file helps extract specific parts from the collage image
 */

import image1 from "../assets/images/image1.png";
import image2 from "../assets/images/image2.png";
import image3 from "../assets/images/image3.png";
import bgImage from "../assets/images/bg.png";

/* ------------------------------------------------ */
/* HERO SECTION CROPS */
/* ------------------------------------------------ */

export const imageCrops = {

  aiHead: {
    src: bgImage,
    crop: "0px 0px 450px 450px",
    backgroundSize: "cover",
    backgroundPosition: "0% 0%"
  },

  shield: {
    src: bgImage,
    crop: "450px 0px 200px 240px",
    backgroundSize: "cover",
    backgroundPosition: "0% 0%"
  },

  uiElement: {
    src: bgImage,
    crop: "0px 450px 120px 100px",
    backgroundSize: "cover",
    backgroundPosition: "0% 0%"
  }

};


/* ------------------------------------------------ */
/* SERVICES SECTION IMAGES */
/* (THIS WILL REPLACE ROBOT IMAGES) */
/* ------------------------------------------------ */

export const images = {

  securityScan: {
    src: image1,
    backgroundSize: "cover",
    backgroundPosition: "center"
  },

  threatDefense: {
    src:image2,
    backgroundSize: "cover",
    backgroundPosition: "center"
  },

  privacyCompliance: {
    src: image3,
    backgroundSize: "cover",
    backgroundPosition: "center"
  },

  background: {
    src: bgImage,
    backgroundSize: "cover",
    backgroundPosition: "center"
  }

};


/* ------------------------------------------------ */
/* HELPER FUNCTION */
/* ------------------------------------------------ */

export const getCroppedImageStyle = (config) => {

  return {
    backgroundImage: `url(${config.src})`,
    backgroundSize: config.backgroundSize || "cover",
    backgroundPosition: config.backgroundPosition || "center",
    backgroundRepeat: "no-repeat"
  };

};