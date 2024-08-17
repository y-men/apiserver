import type { FastifyPluginCallback, FastifyError, FastifyInstance } from 'fastify';
import figlet from "figlet";
import { config } from "dotenv";

const env = config();
const prompt = process.env.PROMPT || "serv";

/**
 * Root and different healt check custom routes 
 * @param app 
 * @param options 
 * @param done 
 */
const root: FastifyPluginCallback = (app:FastifyInstance, options, done) => {
    app.get("/", async (request, reply) => {
        //  return { hello: "world" };
        let displayText: string = "";
        figlet.text(prompt, "Small", (err: Error | null, data: any) => displayText = data);
        return displayText;
    });

    app.post("/echo", async (request, reply) => {
        //app.log.info(request);
        app.log.info(request.body);
        return request.body;
    });
    done();
};

export default root;