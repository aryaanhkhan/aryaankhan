const mongoose = require("mongoose");
const initdata =  require("./data.js");
const Listing = require("../models/listing.js");

const monogourl = "mongodb://127.0.0.1:27017/DATABASE1";
main()
.then(()=>{
    console.log("connect to database");
}).catch((err)=>{
  console.log(err)
})


async function main(){
    await mongoose.connect(monogourl)
}

const initDB =  async()=>{
    await Listing.deleteMany({});
    initdata.data = initdata.data.map((obj)=>({...obj,owner:"682f5a935c33b51e8c5e478d"}));
    await Listing.insertMany(initdata.data);
    console.log("Data has entered");
};

initDB();