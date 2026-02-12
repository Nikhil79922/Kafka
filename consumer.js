const {kafka} = require("./client")

async function init(){
    const consumer = kafka.consumer({ groupId: 'user-1' });
    await consumer.subscribe({ topics: ['Rider-updates'] , fromBeginning: true })

    await consumer.run({
        eachMessage: async ({ topic, partition, message, heartbeat, pause }) => {
            console.log(` [${topic}]:: on this partition {${partition}}, the producer sends this message :`, message.value.toString())
        },
    })
}
init()