import type { FastifyPluginCallback, FastifyError, FastifyInstance } from 'fastify';

const mobile: FastifyPluginCallback = (app:FastifyInstance, options, done) => {
    app.post("/mobl", async (request, reply) => {
        //app.log.info(request);
        app.log.info(request.body);
        return {
            adserv_hello: "Hello, CHEQ!",
            adserv_version: "0.0.2"
        };
    })
    done();
}
export default mobile;

