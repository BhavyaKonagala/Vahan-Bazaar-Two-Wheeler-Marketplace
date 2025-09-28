import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

async function testConnection() {
  try {
    console.log('🔗 Testing MongoDB Atlas connection...');
    
    if (!process.env.MONGODB_URI) {
      console.log('❌ MONGODB_URI not found in .env file');
      return;
    }

    if (process.env.MONGODB_URI.includes('<db_password>')) {
      console.log('❌ Please replace <db_password> with your actual MongoDB Atlas password in .env file');
      return;
    }

    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Successfully connected to MongoDB Atlas!');
    
    // Test creating a collection
    const testCollection = mongoose.connection.db.collection('connection_test');
    await testCollection.insertOne({ test: true, timestamp: new Date() });
    console.log('✅ Test document inserted successfully!');
    
    await mongoose.disconnect();
    console.log('✅ Connection test completed successfully!');
    
  } catch (error) {
    console.error('❌ MongoDB connection failed:', error.message);
    console.log('\n📋 Troubleshooting tips:');
    console.log('1. Check your password is correct in .env file');
    console.log('2. Ensure your IP is whitelisted in MongoDB Atlas');
    console.log('3. Verify the cluster is running');
    console.log('4. Check network connectivity');
  }
}

testConnection();