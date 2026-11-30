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
  { title: "Photography", imageUrl: camera, website: "/gallery/", external: false, featured: true, whiteBackground: true },
  { title: "Twitter", account: "@Rys3t_", imageUrl: twitter, website: "https://x.com/Rys3t_" },
  { title: "Threads", account: "@Rys3t_", imageUrl: threads, website: "https://www.threads.net/@Rys3t_" },
  { title: "Instagram", account: "@rys3t_", imageUrl: instagram, website: "https://www.instagram.com/rys3t_/" },
  { title: "Flickr", account: "195565798@N06", imageUrl: flickr, website: "https://www.flickr.com/photos/195565798@N06/" },
  { title: "Facebook", account: "Rys3t", imageUrl: facebook, website: "https://www.facebook.com/Rys3t/" },
  { title: "Youtube", account: "@Rys3t_", imageUrl: youtube, website: "https://www.youtube.com/@Rys3t_" },
  { title: "Github", account: "@Rys3t", imageUrl: github, website: "https://github.com/Rys3t", whiteBackground: true },
  { title: "Steam", account: "Rys3t_", imageUrl: steam, website: "https://steamcommunity.com/id/Rys3t_/", whiteBackground: true },
];
