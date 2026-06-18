const https = require('https');
https.get('https://www.myinstants.com/media/sounds/car-starting.mp3', (res) => {
  console.log('Status 1:', res.statusCode);
});
https.get('https://www.myinstants.com/media/sounds/v8-engine.mp3', (res) => {
  console.log('Status 2:', res.statusCode);
});
https.get('https://cdn.pixabay.com/audio/2022/03/24/audio_9dafb7f8eb.mp3', (res) => {
    console.log('Status 3:', res.statusCode);
});
https.get('https://free-sound-effects.net/mp3/03/free-sound-167812.mp3', (res) => {
    console.log('Status 4:', res.statusCode);
});
