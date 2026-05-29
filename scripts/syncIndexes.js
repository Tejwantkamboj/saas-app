import mongoose from 'mongoose';
import { connectDatabase, disconnectDatabase } from '../src/config/database.js';
import '../src/modules/users/user.model.js';
import { logger } from '../src/utils/logger.js';

await connectDatabase();
await Promise.all(Object.values(mongoose.models).map((model) => model.syncIndexes()));
logger.info('Indexes synchronized');
await disconnectDatabase();

