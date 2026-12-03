if (process.env.NODE_ENV !== "production") {
  require("dotenv").config({ path: "../.env" });
}

const dns = require("dns");
dns.setServers(["8.8.8.8", "1.1.1.1"]);

const mongoose = require("mongoose");
const sampledata = require("./sample.js");
const Listing = require("../models/listing.js");
const Mongo_Atlas_Url = process.env.MONGO_ATLAS;

main()
  .then(() => {
    console.log("Connected to DB");
  })
  .catch((err) => {
    console.log(err);
  });
async function main() {
  await mongoose.connect(Mongo_Atlas_Url);
}

const initDB = async () => {
  await Listing.deleteMany({});
  sampledata.data = sampledata.data.map((obj) => ({
    ...obj,
    owner: "6b0bf7f4704ee3bd7c70835a",
  }));
  await Listing.insertMany(sampledata.data);
  console.log("Data is initialized");
};

initDB();
