// const mongoose = require("mongoose");
// const initData = require("./data.js");
// const Listing = require("../models/listing.js");

// const MONGO_URL = "mongodb://127.0.0.1:27017/Nestify";

// main()
//  .then(()=>{
//      console.log("connected to DB");
//  })
//  .catch((err)=>{
//     console.log(err);
//  });
//  async function main(){
//     await mongoose.connect(MONGO_URL);
// }

// const initDB = async() =>{
//     await Listing.deleteMany({});
//     initData.data.map((obj)=>({...obj, owner: "68321506c7613c3769e2abe8"}));
//     await Listing.insertMany(initData.data);
//     console.log("data was initialized");
// };
// initDB();


const mongoose = require("mongoose");
const Listing = require("../models/listing.js");
const User = require("../models/users.js");
const initData = require("./data.js");

const MONGO_URL = "mongodb://127.0.0.1:27017/Nestify";

// Connect and seed
main()
  .then(() => {
    console.log("✅ Connected to DB");
    return initDB();
  })
  .catch((err) => {
    console.error("❌ DB connection error:", err);
  });

async function main() {
  await mongoose.connect(MONGO_URL);
}

const initDB = async () => {
  try {
    await Listing.deleteMany({});
    console.log("Listings cleared");

    // Check if user exists
    let user = await User.findOne({ username: "demoUser" });

    if (!user) {
      user = new User({ username: "demoUser", email: "demo@example.com" });
      await User.register(user, "123456"); // Password hashing handled
      console.log("👤 User registered");
    } else {
      console.log("👤 User already exists");
    }

    // Assign owner to listings
    const updatedListings = initData.data.map((obj) => ({
      ...obj,
      owner: user._id,
    }));

    await Listing.insertMany(updatedListings);
    console.log("✅ Listings inserted successfully");
  } catch (err) {
    console.error("❌ Error during DB init:", err);
  } finally {
    mongoose.connection.close();
  }
};
 initDB();