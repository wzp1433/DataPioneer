type LogLevel = 'DEBUG' | 'INFO' | 'WARN' | 'ERROR';

const LEVEL_ORDER: Record<LogLevel, number> = {
  DEBUG: 0,
  INFO: 1,
  WARN: 2,
  ERROR: 3,
};

const COLORS: Record<LogLevel, string> = {
  DEBUG: '#7f8c8d',
  INFO: '#2980b9',
  WARN: '#f39c12',
  ERROR: '#e74c3c',
};

class Logger {
  private currentLevel: LogLevel;
  private moduleFilter: string | null;

  constructor() {
    this.currentLevel = (import.meta.env.VITE_LOG_LEVEL as LogLevel) || 'INFO';
    this.moduleFilter = import.meta.env.VITE_LOG_MODULE || null;
  }

  setLevel(level: LogLevel) {
    this.currentLevel = level;
  }

  setModuleFilter(module: string | null) {
    this.moduleFilter = module;
  }

  private shouldLog(level: LogLevel, module: string): boolean {
    if (LEVEL_ORDER[level] < LEVEL_ORDER[this.currentLevel]) return false;
    if (this.moduleFilter && !module.includes(this.moduleFilter)) return false;
    return true;
  }

  private log(level: LogLevel, module: string, message: string, data?: unknown) {
    if (!this.shouldLog(level, module)) return;
    const ts = new Date().toISOString().slice(11, 23);
    const style = `color: ${COLORS[level]}; font-weight: bold`;
    const prefix = `[${ts}][${level}][${module}]`;
    if (data !== undefined) {
      console.log(`%c${prefix} ${message}`, style, data);
    } else {
      console.log(`%c${prefix} ${message}`, style);
    }
  }

  debug(module: string, message: string, data?: unknown) { this.log('DEBUG', module, message, data); }
  info(module: string, message: string, data?: unknown) { this.log('INFO', module, message, data); }
  warn(module: string, message: string, data?: unknown) { this.log('WARN', module, message, data); }
  error(module: string, message: string, data?: unknown) { this.log('ERROR', module, message, data); }
}

export const logger = new Logger();
