require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');
const Task = require('./models/Task');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/auth-dashboard';

async function seed() {
  await mongoose.connect(MONGODB_URI);
  await User.deleteMany({});
  await Task.deleteMany({});

  const demo = await User.create({
    email: 'demo@example.com',
    password: 'demo123',
    name: 'Demo User',
  });
  const alex = await User.create({
    email: 'alex@example.com',
    password: 'alex123',
    name: 'Alex Patel',
  });
  const maria = await User.create({
    email: 'maria@example.com',
    password: 'maria123',
    name: 'Maria Singh',
  });

  await Task.insertMany([
    { title: 'Complete assignment', description: 'Frontend + Backend task', status: 'in_progress', userId: demo._id },
    { title: 'Review README', description: 'Check setup steps', status: 'todo', userId: demo._id },
    { title: 'Test APIs', description: 'Postman/Swagger', status: 'done', userId: demo._id },
    { title: 'Prepare demo', description: 'Record walkthrough', status: 'todo', userId: alex._id },
    { title: 'Fix styling', description: 'Refine UI spacing', status: 'in_progress', userId: maria._id },
  ]);

  console.log('Seed done. Demo users:');
  console.log('- demo@example.com / demo123');
  console.log('- alex@example.com / alex123');
  console.log('- maria@example.com / maria123');
  process.exit(0);
}

seed().catch((e) => {
  console.error(e);
  process.exit(1);
});
