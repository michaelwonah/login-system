const mongoose = require('mongoose');

mongoose.connect("mongodb://michaelwonah38_db_user:6yp0TDkPufLWcSvR@ac-qmehqqu-shard-00-00.aophklm.mongodb.net:27017,ac-qmehqqu-shard-00-01.aophklm.mongodb.net:27017,ac-qmehqqu-shard-00-02.aophklm.mongodb.net:27017/?ssl=true&replicaSet=atlas-11477s-shard-0&authSource=admin&appName=Cluster0").then(()=>{
    console.log('Database is connected');
}).catch((error)=>{
    console.log('Unable to connect to database', error.message);
})