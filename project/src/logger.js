const LEVELS = {
  debug: 0,
  info: 1,
  warn: 2,
  error: 3,
};

const currentLevel = LEVELS[process.env.LOG_LEVEL] ?? LEVELS.info;

export const logger = {
  debug: (...args) => {
    if (currentLevel <= LEVELS.debug) {
      process.stdout.write(`[DEBUG] ${args.join(' ')}\n`);
    }
  },
  info: (...args) => {
    if (currentLevel <= LEVELS.info) {
      process.stdout.write(`${args.join(' ')}\n`);
    }
  },
  warn: (...args) => {
    if (currentLevel <= LEVELS.warn) {
      process.stderr.write(`[WARN] ${args.join(' ')}\n`);
    }
  },
  error: (...args) => {
    if (currentLevel <= LEVELS.error) {
      process.stderr.write(`[ERROR] ${args.join(' ')}\n`);
    }
  },
};
