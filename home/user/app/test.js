import https from 'https';

https.get('https://cdn.pixabay.com/audio/2022/03/24/audio_9dafb7f8eb.mp3', (res) => {
    console.log('Status 1:', res.statusCode);
});

https.get('https://www.soundjay.com/transportation/sounds/car-engine-start-1.mp3', (res) => {
    console.log('Status 2:', res.statusCode);
});
