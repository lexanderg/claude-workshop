import { describe, it } from 'node:test';
import assert from 'node:assert';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const CLI_PATH = join(__dirname, '..', 'src', 'cli.js');

function runCLI(args = []) {
  return execFileSync('node', [CLI_PATH, ...args], {
    encoding: 'utf-8',
    timeout: 5000,
  });
}

describe('devtool CLI', () => {
  it('should show help when run with no arguments', () => {
    const output = runCLI();
    assert.match(output, /DevTool/);
    assert.match(output, /Usage:/);
  });

  it('should show help when run with "help" command', () => {
    const output = runCLI(['help']);
    assert.match(output, /Commands:/);
  });

  it('should show help when run with --help flag', () => {
    const output = runCLI(['--help']);
    assert.match(output, /Usage:/);
  });

  it('should exit with error for unknown commands', () => {
    assert.throws(
      () => runCLI(['nonexistent']),
      (err) => err.status === 1
    );
  });
});
