import fs from 'fs';
import path from 'path';

// Ensure logs directory exists
const logsDir = 'logs';
if (!fs.existsSync(logsDir)) {
  fs.mkdirSync(logsDir, { recursive: true });
}

interface LogEntry {
  timestamp: Date;
  level: 'info' | 'warn' | 'error' | 'debug';
  message: string;
  data?: any;
  userId?: string;
  ip?: string;
  userAgent?: string;
}

class Logger {
  private static instance: Logger;
  
  private constructor() {}
  
  static getInstance(): Logger {
    if (!Logger.instance) {
      Logger.instance = new Logger();
    }
    return Logger.instance;
  }
  
  private writeLog(entry: LogEntry) {
    const logFile = path.join(logsDir, `${new Date().toISOString().split('T')[0]}.log`);
    const logLine = JSON.stringify(entry) + '\n';
    
    fs.appendFile(logFile, logLine, (err) => {
      if (err) console.error('Failed to write log:', err);
    });
  }
  
  info(message: string, data?: any, meta?: { userId?: string; ip?: string; userAgent?: string }) {
    console.log(`[INFO] ${message}`, data || '');
    this.writeLog({
      timestamp: new Date(),
      level: 'info',
      message,
      data,
      ...meta
    });
  }
  
  warn(message: string, data?: any, meta?: { userId?: string; ip?: string; userAgent?: string }) {
    console.warn(`[WARN] ${message}`, data || '');
    this.writeLog({
      timestamp: new Date(),
      level: 'warn',
      message,
      data,
      ...meta
    });
  }
  
  error(message: string, error?: any, meta?: { userId?: string; ip?: string; userAgent?: string }) {
    console.error(`[ERROR] ${message}`, error || '');
    this.writeLog({
      timestamp: new Date(),
      level: 'error',
      message,
      data: error instanceof Error ? {
        name: error.name,
        message: error.message,
        stack: error.stack
      } : error,
      ...meta
    });
  }
  
  debug(message: string, data?: any, meta?: { userId?: string; ip?: string; userAgent?: string }) {
    if (process.env.NODE_ENV === 'development') {
      console.debug(`[DEBUG] ${message}`, data || '');
      this.writeLog({
        timestamp: new Date(),
        level: 'debug',
        message,
        data,
        ...meta
      });
    }
  }
}

export const logger = Logger.getInstance();

// Middleware to log requests
export const requestLogger = (req: any, res: any, next: any) => {
  const startTime = Date.now();
  
  res.on('finish', () => {
    const duration = Date.now() - startTime;
    const logData = {
      method: req.method,
      url: req.originalUrl,
      statusCode: res.statusCode,
      duration: `${duration}ms`,
      ip: req.ip,
      userAgent: req.get('User-Agent')
    };
    
    if (res.statusCode >= 400) {
      logger.warn(`${req.method} ${req.originalUrl} - ${res.statusCode}`, logData);
    } else {
      logger.info(`${req.method} ${req.originalUrl} - ${res.statusCode}`, logData);
    }
  });
  
  next();
};