const fs = require("fs");
const path = require("path");
const Pg = require("../models/Pg");

const jsonPath = path.join(__dirname, "../constants/pgList.json");

async function syncPGs() {
  try {
    const data = fs.readFileSync(jsonPath, "utf-8");
    const pgList = JSON.parse(data);

    for (let pg of pgList) {
      await Pg.findOneAndUpdate({ name: pg.name }, pg, { upsert: true });
    }

    console.log("PG data synced successfully from JSON to DB");
  } catch (err) {
    console.error("Error syncing PGs:", err);
  }
}

// ✅ Sync DB → JSON
async function syncToJson() {
  try {
    const allPGs = await Pg.find({});
    fs.writeFileSync(jsonPath, JSON.stringify(allPGs, null, 2), "utf-8");
    console.log("✅ PG data synced successfully from DB → JSON");
  } catch (err) {
    console.error("❌ Error syncing DB to JSON:", err);
  }
}

module.exports = { syncPGs,syncToJson, jsonPath };
