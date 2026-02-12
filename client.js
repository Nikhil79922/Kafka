const { Kafka } = require('kafkajs')

exports.kafka = new Kafka({     //Kafka Clients 
  clientId: 'my-app',
  brokers: ['localhost:9092']  // number of system 

})