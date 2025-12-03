console.log(`
🚀 FULL JOB SYSTEM (Atlas) - Quick Start

1) Test Redis:
   npm run redis

2) Start BullMQ Worker:
   npm run worker

3) Add job to queue:
   npm run producer

4) Start Agenda Scheduler:
   npm run agenda

Edit src/agenda/agenda.js and replace the placeholder MONGODB_URI with your Atlas connection string.
`);
