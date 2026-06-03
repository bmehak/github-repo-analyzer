require('dotenv').config();
const mongoose = require('mongoose');

const run = async () => {
  await mongoose.connect(process.env.MONGODB_URI);
  const result = await mongoose.connection.collection('repoanalyses').deleteMany({});
  console.log(`Deleted ${result.deletedCount} cached analyses`);
  await mongoose.disconnect();
};

run().catch(console.error);