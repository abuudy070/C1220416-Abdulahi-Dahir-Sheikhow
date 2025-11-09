const {MongoClient} = require('mongodb');
const client = new MongoClient('mongodb+srv://abdallaanime111_db_user:1234@cluster0.oyqbejk.mongodb.net/?appName=Cluster0');

async function run() {
  try {
    await client.connect();
    console.log('Connected to MongoDB');

    const db = client.db('university1');
    const Students1 = db.collection('Students1');``

    // // ---------insert one document---------
    // const result = await Students1.insertOne({ 
    //   name: 'Abdulahi dahir', 
    //   age: 20, 
    //   department: 'IT' });
    //   console.log('Inserted document with _id:',
    //   result.insertedId);


       // ---------- insert many documents----------
    // const insertManyResult = await Students1.insertMany([
    //   { name: 'ahmed', age: 19, department: 'BA' },
    //   { name: 'ali', age: 24, department: 'multimadia' },
    //   { name: 'abdi', age: 22, department: 'Software Engineering' },
    //   { name: 'farhia', age: 21, department: 'BA' },
    //   { name: 'muuse', age: 27, department: 'multimadia' }
    // ]);
    // console.log('Inserted many Students1IDs:', insertManyResult.insertedIds);

  
  


    // ---------- update one----------
    // const updateOneResult = await Students1.updateOne(
    //   { name: 'mohamed' }, // filter
    //   { $set: { age: 25 } } // update
    // );
    // console.log('Updated one document:', updateOneResult.modifiedCount);


    // // ---------- update many----------
    // const updateManyResult = await Students1.updateMany(
    //   { department: 'BA' },
    //   { $set: { department: 'Computer Engineering' } }
    // );
    // console.log('Updated many documents:', updateManyResult.modifiedCount);


    // // // // ---------- delete one----------
    // const deleteOneResult = await Students1.deleteOne({ name: 'farhia' });
    // console.log('Deleted one document:', deleteOneResult.deletedCount);

    

    // // // // ---------- delete many ----------
    //     const delmany = await Students1.deleteMany({ 
    //     department: 'Computer Engineering' },);
    //     console.log(delmany.deletedCount, 'documents deleted.');


    // // // ---------- find all Students1----------
    // const allStudents1 = await Students1.find().toArray();
    // console.log('All Students1:', allStudents1);


    // // // ---------- find with filter----------
    // const filteredStudents1 = await Students1.find({ age: { $gte: 25 } }).toArray();
    // console.log('Students1 age >=25:', filteredStudents1);


    // // ---------- find with projection----------
    // const projectedStudents1 = await Students1.find({}, { projection: { name: 1, department: 1, _id: 0 } }).toArray();
    // console.log('Projected Students1 (name & departments):', projectedStudents1);


  } catch (err) {
    console.error('Failed to connect to MongoDB', err);
  } finally {
    await client.close();
  }
}
run();