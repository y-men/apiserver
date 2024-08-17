import type { FastifyPluginCallback, FastifyError, FastifyInstance } from 'fastify';
import { FirehoseClient, PutRecordCommand } from "@aws-sdk/client-firehose";

//todo add namespace for Kinesis Firehose plugin
const kinesisWriterPlugin: FastifyPluginCallback = (fastify: FastifyInstance, options, done) => {

    // Configure AWS SDK to use LocalStack
    const fh =
    //todo Create configurable client for Kinesis Firehose
        new FirehoseClient({
            endpoint: 'http://127.0.0.1:4566', 
            region: 'us-east-1',
            credentials: {
                accessKeyId: 'test',
                secretAccessKey: 'test',
            },
        });
    //fastify.log.info(`Kinesis Writer Plugin Loaded ${fh}`);

    fastify.post('/stream', async (request, reply) => {
        try {
            // Create a new Kinesis Client
            const data = JSON.stringify(request.body);
            const params = {
                DeliveryStreamName: 'my-test-stream',
                Record: {
                  Data: Buffer.from(data) // Data should be in Buffer format
                }
              };
          
              try {
                const command = new PutRecordCommand(params);
                await fh.send(command);
              } catch (error) {
                fastify.log.error(`Error sending data to Firehose: ${error}`);
                throw error
              }
            reply.code(200).send({ message: 'Success' });

        } catch (error) {
            fastify.log.error(`Internal Server Error ${error}`);
            reply.code(500).send({ error: `Internal Server Error ${error}` });
        }
    });



    done();
};

export default kinesisWriterPlugin;
