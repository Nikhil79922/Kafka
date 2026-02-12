const {kafka}= require("./client")

async function init(){
    const admin = kafka.admin();
    console.log("Admin connecting...")
    await admin.connect();
    console.log("Admin Connection success")


    console.log("Creating Topics []")
    await admin.createTopics({
        topics:[{
            topic:'Rider-updates',
            numPartitions:2,     //Index based

        }]
    })
    console.log("Topics Created Success [Rider-updates]")

    console.log("Admin Disconnecting...")
    await admin.disconnect();

}
init();