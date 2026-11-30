const mongodb = require('mongodb');
const MongoClient = mongodb.MongoClient;

const mongoconnect = (cb) => {
  MongoClient.connect('mongodb+srv://rinzler:rinzler%401234@cluster0.zpgsxap.mongodb.net/')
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