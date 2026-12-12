/**
 * IndexNow (Bing, Yandex, Seznam, Naver). The key is public by design: it must be served at
 * https://inspectmypc.com/<key>.txt (public/<key>.txt, containing exactly the key). The Worker in
 * workers/scheduler imports this file, and pings IndexNow when a guide goes live.
 */
export const INDEXNOW_KEY = "569fef1aea548d4a04a87ff46b8d3d39";
export const INDEXNOW_KEY_LOCATION = `https://inspectmypc.com/${INDEXNOW_KEY}.txt`;
