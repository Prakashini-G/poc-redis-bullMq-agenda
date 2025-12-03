import Agenda from "agenda";

// === IMPORTANT ===
// Replace the MONGODB_URI below with your MongoDB Atlas connection string.
// Example:
// mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/job-system?retryWrites=true&w=majority
const MONGODB_URI =
  process.env.MONGODB_URI ||
  "mongodb+srv://prakashinigovindarajan_db_user:ef41dZBgNIDIfb8X@cluster0.tapmtos.mongodb.net/agendaJobs";

const agenda = new Agenda({
  db: {
    address: MONGODB_URI,
    collection: "agendaJobs",
  },
});

// Define a sample agenda job
agenda.define("print time", async (job) => {
  console.log("⏱ Agenda Job Running:", new Date().toLocaleString());
});

(async function () {
  try {
    await agenda.start();
    await agenda.every("10 seconds", "print time");
    console.log(
      "⏳ Agenda scheduler started. Using MongoDB Atlas (make sure MONGODB_URI is set)."
    );
  } catch (err) {
    console.error("Agenda error:", err);
    process.exit(1);
  }
})();
