import 'dotenv/config';
import amqp from 'amqplib';

let connection;
let channel;

const connectRabbitMQ = async () => {
  if (channel) {
    return channel;
  }

  const {
    RABBITMQ_HOST,
    RABBITMQ_PORT,
    RABBITMQ_USER,
    RABBITMQ_PASSWORD,
  } = process.env;

  const credentials =
    `${encodeURIComponent(RABBITMQ_USER)}:` +
    `${encodeURIComponent(RABBITMQ_PASSWORD)}`;

  const url =
    `amqp://${credentials}@${RABBITMQ_HOST}:${RABBITMQ_PORT}`;

  connection = await amqp.connect(url);

  connection.on('error', (error) => {
    console.error('[RabbitMQ] Connection error:', error);
  });

  connection.on('close', () => {
    connection = null;
    channel = null;
    console.log('[RabbitMQ] Connection closed');
  });

  channel = await connection.createChannel();

  return channel;
};

const closeRabbitMQ = async () => {
  if (channel) {
    await channel.close();
    channel = null;
  }

  if (connection) {
    await connection.close();
    connection = null;
  }
};

export { connectRabbitMQ, closeRabbitMQ };
