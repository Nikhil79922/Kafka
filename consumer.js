const {kafka} = require("./client")
const group= process.argv[2];

async function init(){
    const consumer = kafka.consumer({ groupId: group });
    await consumer.subscribe({ topics: ['Rider-updates'] , fromBeginning: true })

    await consumer.run({
        eachMessage: async ({ topic, partition, message, heartbeat, pause }) => {
            console.log(`group:${group}==> [${topic}]:: on this partition {${partition}}, the producer sends this message :`, message.value.toString())
        },
    })
}
init()