import fastify from "fastify";
import figlet from "figlet";
import { Table } from "console-table-printer";
import { config } from "dotenv";
import kinesisWriterPlugin from "./plugins/kensis-stream";
import root from "./routes/root";
import mobile from "./routes/mobile";
import type { debug } from "console";
import { run } from "jest";
import path from "path";
import { exec } from 'child_process';
import chalk from "chalk";
import { get } from "http";
import startupSanity from "./plugins/startup-sanity";


//todo Add a route for health check + call w/ REST client
// Create a Fastify instance
// todo Check logger performance in production
const app = fastify({
    logger: {
        transport: {
            levels: { info: 30 },
            target: "pino-pretty",
            options: {
                translateTime: "HH:MM:ss Z",
                singleLine: true, // Enable single line output
                colorize: true,   // Optional: Colorize the output for better readability        
                ignore: "pid,hostname",
            },
        },
    },
});

const env = config();
const prompt = process.env.PROMPT || "serv";
const p = new Table({
    columns: [
        { name: "name", alignment: "left" },
        { name: "value", alignment: "left" },
    ],
});
let ready: boolean = false;

//app.register(require("fastify-formbody"));
app.register(root);
app.register(kinesisWriterPlugin);
app.register(mobile)
// In case sanity need to be run
app.register( startupSanity)

app.addHook('onSend', async (request, reply, payload) => {
    app.log.info(`onSend: ${payload}`);
    return payload
})

app.listen({ port: 3000 }, (err, address) => {
    if (err) {
        console.error(err);
        process.exit(1); 
    }
    figlet.text(prompt, "Small", async (err: Error | null, data: any) => {

        // Display server propmt and attributes
        console.log(data)
        const variables = Object.entries(process.env).map((e: [string, string | undefined]) => ({
            name: e[0],
            value: e[1]?.substring(0, 60),
        }));
        p.addRows(variables.slice(0, 10));
        p.printTable();
    });
    app.log.info(`Routes:\n\n${app.printRoutes()}`);
    app.log.info(`Plugins:\n\n${app.printPlugins()}`);

});


