
const { kafka } = require('./client')
const readline = require('readline');

const rl = readline.createInterface({
    input:process.stdin,
    output:process.stdout,
})

async function init() {
    const producer = kafka.producer();

    console.log('Connecting Producer...');
    await producer.connect();
    console.log('Producer connected successfully');

    rl.setPrompt('> ');
    rl.prompt();

    rl.on('line', async function(line){
const [riderName, location]=line.split(' ')
await producer.send({
    topic: 'Rider-updates',
    messages: [
        { 
            partition:location.toLowerCase() === 'north'?0:1,
            key: 'location-update',
            value: JSON.stringify({ name: riderName, loc: location })
        },
    ],
})
    }).on('close' , async ()=>{
    console.log("Producer Disconnecting...")
    await producer.disconnect();
    })
}

init();