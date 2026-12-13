import { connectRabbitMQ } from '../config/rabbitmq.js';
const QUEUE='application_notifications';
const publishApplicationCreated = async (applicationId) => {
  const channel=await connectRabbitMQ();
  await channel.assertQueue(QUEUE,{durable:true});
  channel.sendToQueue(QUEUE,Buffer.from(JSON.stringify({application_id:applicationId})),{persistent:true});
};
export {publishApplicationCreated,QUEUE};
