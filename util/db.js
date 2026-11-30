require('dotenv').config();
const mongodb = require('mongodb');
const MongoClient = mongodb.MongoClient;


const mongoconnect = (cb) => {
  MongoClient.connect(process.env.MONGODB_URI)
    .then(
      result => {
        console.log('Connected to MongoDB');
        cb(result);
      }
    ).catch(
      err => {
        console.log(err);
      }
    )
}

module.exports = mongoconnect;