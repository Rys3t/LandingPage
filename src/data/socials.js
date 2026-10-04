import camera from "../assets/social/camera.svg";
import twitter from "../assets/social/twitter.png";
import threads from "../assets/social/threads.png";
import instagram from "../assets/social/instagram.png";
import flickr from "../assets/social/Flickr.png";
import facebook from "../assets/social/facebook.png";
import youtube from "../assets/social/youtube.png";
import github from "../assets/social/github.png";
import steam from "../assets/social/steam.png";

// Keep the original landing page's card order and social destinations.
export const socialCards = [
  { title: "Photography", imageUrl: camera, website: "/gallery/", external: false, glassBackground: true },
  { title: "Twitter", imageUrl: twitter, website: "https://x.com/Rys3t_" },
  { title: "Threads", imageUrl: threads, website: "https://www.threads.net/@Rys3t_" },
  { title: "Instagram", imageUrl: instagram, website: "https://www.instagram.com/rys3t_/" },
  { title: "Flickr", imageUrl: flickr, website: "https://www.flickr.com/photos/195565798@N06/" },
  { title: "Facebook", imageUrl: facebook, website: "https://www.facebook.com/Rys3t/" },
  { title: "Youtube", imageUrl: youtube, website: "https://www.youtube.com/@Rys3t_" },
  { title: "Github", imageUrl: github, website: "https://github.com/Rys3t", whiteBackground: true },
  { title: "Steam", imageUrl: steam, website: "https://steamcommunity.com/id/Rys3t_/", whiteBackground: true },
];
