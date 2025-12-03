# Full Job Processing System (MongoDB Atlas)

This project includes Redis + BullMQ + Agenda (scheduler) and is preconfigured to use **MongoDB Atlas**.

## Before running
1. Replace the `MONGODB_URI` value in `src/agenda/agenda.js` with your Atlas connection string
   (example with placeholders was left in the file). Use your real username/password and cluster host.

   Example Atlas URI:
   `mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/job-system?retryWrites=true&w=majority`

2. Make sure Redis (compatible version 5/6/7) is running locally. On Windows use Memurai / Docker / WSL:

   Docker:
   ```bash
   docker run -p 6379:6379 redis:7
   ```

3. Install node dependencies:
   ```bash
   npm install
   ```

## Commands
- Test Redis: `npm run redis`
- Start BullMQ worker: `npm run worker`
- Add a job to the queue: `npm run producer`
- Start Agenda scheduler: `npm run agenda`
- Start (shows instructions): `npm start`

## Notes
- The agenda scheduler reads the `MONGODB_URI` inside `src/agenda/agenda.js`. Replace the placeholder with your Atlas URI.
- This is a minimal demo for learning purposes.
