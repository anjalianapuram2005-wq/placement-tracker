import mongoose from 'mongoose';

/**
 * Connects the Express application to MongoDB using Mongoose.
 * Expects MONGO_URI to be configured in server/.env.
 */
const connectDB = async () => {
  const mongoUri = process.env.MONGO_URI;

  if (!mongoUri) {
    throw new Error('MONGO_URI is not defined in environment variables.');
  }

  try {
    const conn = await mongoose.connect(mongoUri, {
      serverSelectionTimeoutMS: 10000,
    });

    console.log(`MongoDB connected: ${conn.connection.host} (db: ${conn.connection.name})`);

    mongoose.connection.on('error', (err) => {
      console.error(`MongoDB runtime connection error: ${err.message}`);
    });

    mongoose.connection.on('disconnected', () => {
      console.warn('MongoDB disconnected.');
    });

    return conn;
  } catch (error) {
    const sanitize = (text) =>
      String(text || '').replace(/mongodb(\+srv)?:\/\/[^\s]+/gi, '[REDACTED_URI]');

    console.error('MongoDB initial connection failed:');
    console.error(`  Name: ${error.name}`);
    if (error.code) console.error(`  Code: ${error.code}`);
    if (error.syscall) console.error(`  Syscall: ${error.syscall}`);
    if (error.hostname) console.error(`  Hostname: ${error.hostname}`);
    console.error(`  Message: ${sanitize(error.message)}`);

    if (error.cause) {
      console.error(
        `  Cause: ${error.cause.name || 'Error'}${error.cause.code ? ` (${error.cause.code})` : ''} - ${sanitize(error.cause.message)}`
      );
    }

    if (error.reason) {
      console.error(`  Topology Type: ${error.reason.type || 'unknown'}`);
      if (error.reason.servers instanceof Map) {
        for (const [host, desc] of error.reason.servers.entries()) {
          const serverErr = desc?.error
            ? `${desc.error.name || 'Error'}${desc.error.code ? ` (${desc.error.code})` : ''}: ${sanitize(desc.error.message)}`
            : 'No server error details';
          console.error(`  Server [${host}] (${desc?.type || 'Unknown'}): ${serverErr}`);
        }
      }
    }

    throw error;
  }
};

export default connectDB;
