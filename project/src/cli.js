#!/usr/bin/env node

import { parseArgs } from 'node:util';
import { logger } from './logger.js';

const commands = {
  help: {
    description: 'Show this help message',
    run: showHelp,
  },
};

function showHelp() {
  logger.info('DevTool - A developer utility CLI\n');
  logger.info('Usage: devtool <command> [options]\n');
  logger.info('Commands:');
  for (const [name, cmd] of Object.entries(commands)) {
    logger.info(`  ${name.padEnd(15)} ${cmd.description}`);
  }
}

function main() {
  const args = process.argv.slice(2);
  const commandName = args[0];

  if (!commandName || commandName === 'help' || commandName === '--help') {
    showHelp();
    return;
  }

  const command = commands[commandName];
  if (!command) {
    logger.error(`Unknown command: ${commandName}`);
    logger.info('Run "devtool help" to see available commands.');
    process.exit(1);
  }

  command.run(args.slice(1));
}

main();
