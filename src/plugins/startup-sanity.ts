import type { FastifyInstance, FastifyPluginOptions } from 'fastify';
import type { debug } from "console";
import { run } from "jest";
import path from "path";
import { exec } from 'child_process';
import chalk from "chalk";
import { get } from "http";
import { Table } from "console-table-printer";

const startupSanity = async (app: FastifyInstance, options: FastifyPluginOptions) => {
app.addHook('onListen', async () => {
    exec('bun test', (error, stdout, stderr) => {
        const stream = stdout += stderr;
        console.log(`\nRunning start up sanity tests:${getCurrentTime()}\n`);
        formatTestResults(stream);
    });
});

const getCurrentTime = ():string => {
    const now = new Date();
    return now.toLocaleString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true, 
    });
  };
  
// Function to format the test results
function formatTestResults(testOutput: string) {
    const lines = testOutput.split('\n');
    const table = new Table({
        columns: [
            { name: "File", alignment: "left" },
            { name: "Status", alignment: "left" },
            { name: "Details", alignment: "left" },
        ],
    });

    lines.forEach(line => {
        if (line.includes('(pass)') || line.includes('(fail)')) {
            const [file, ...details] = line.split(' ');
            const status = line.includes('(pass)') ? chalk.green('OK') : chalk.red('FAIL');
            table.addRow({ File: file, Status: status, Details: details.join(' ') });
        }
    });

    const summary = lines.filter(line => line.includes('Ran') || line.includes('expect() calls'));
    console.log(table.render());
    console.log(chalk.yellow(summary.join('\n')));
    console.log('\n');
}
};

export default startupSanity;