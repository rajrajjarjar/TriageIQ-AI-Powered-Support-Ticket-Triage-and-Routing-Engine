/**
 * Simple console logger with timestamps.
 * Replace with winston / pino when you need structured logging.
 */

function info(msg, ...args) {
  console.log(`[${new Date().toISOString()}] [INFO]`, msg, ...args);
}

function warn(msg, ...args) {
  console.warn(`[${new Date().toISOString()}] [WARN]`, msg, ...args);
}

function error(msg, ...args) {
  console.error(`[${new Date().toISOString()}] [ERROR]`, msg, ...args);
}

module.exports = { info, warn, error };
