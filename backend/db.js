const mongoose = require('mongoose');

const connectDB = async () => {
  if (!process.env.MONGO_URI) {
    console.error('MONGO_URI is not defined in .env file');
    process.exit(1);
  }

  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB connected successfully');
  } catch (error) {
    const code = error.cause?.code || error.code;
    console.error('\n=== MongoDB Connection Failed ===');

    if (!process.env.MONGO_URI) {
      console.error('MONGO_URI is not set. Please check your .env file.');
    }

    if (code === 'ESERVFAIL' || code === 'ENOTFOUND' ||
        error.message.includes('querySrv') ||
        error.message.includes('ECONNREFUSED')) {
      console.error('\n[DNS/SRV Resolution Error]');
      console.error('The mongodb+srv:// connection string requires DNS SRV record resolution.');
      console.error('This is a network/DNS issue, not a code problem.\n');
      console.error('Possible causes:');
      console.error('  1. DNS server cannot resolve the SRV record');
      console.error('  2. Firewall or network policy blocks DNS port 53 or 853');
      console.error('  3. Corporate proxy is interfering with DNS queries');
      console.error('  4. The Atlas cluster hostname is incorrect\n');
      console.error('Solutions:');
      console.error('  1. Try using a standard connection string instead of SRV:');
      console.error('     Replace "mongodb+srv://" with "mongodb://server1:port,server2:port/"');
      console.error('     Get the standard connection string from MongoDB Atlas UI');
      console.error('  2. Verify your Atlas IP whitelist includes your current IP');
      console.error('  3. Check that your DNS can resolve the hostname:');
      console.error('     nslookup <your-hostname>');
      console.error('  4. Try using a local MongoDB instance instead');
      console.error('  5. Ensure your MONGO_URI credentials are correct\n');
    } else {
      console.error('Error details:', error.message);
    }

    process.exit(1);
  }
};

module.exports = connectDB;
