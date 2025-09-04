// mongoose Load from library
const mongoose = require('mongoose');
// Lets connect the mongoDB
mongoose.connect("mongodb://localhost:27017/testdb")

.then( async () => {
    const student = mongoose.model("person",{name: String, age: Number,city: String}, "person");
//2
    await student.create({name:"Manoj", age:22,city: "Coimbatore"});
    await student.create({name:"Rahul", age:25,city:"Chennai"});
    await student.create({name:"Priya", age:19,city:"Coimbatore"});
    await student.create({name:"Karthik",age:28,city:"Banglore"});
     await student.create({name:"Divya", age:21,city:"Coimbatore"});
    await student.create({name:"Sneha", age: 18,city:"Chennai"});

    console.log("students inserted");
//3
    const allpeople = await student.find();
    console.log("All people:q3",allpeople);
//4
   const cbeStudents = await student.find({ city: "Coimbatore" });
  console.log("Coimbatore Students:q4", cbeStudents);
 //5
  const students21 = await student.find({ age: { $gte: 21 } });
  console.log("Students with age >= 21:q5",students21);

  //6
  
  const sortedStudents = await student.find().sort({ age: 1 });
  console.log("Students sorted by age (ascending):q6",sortedStudents);
  //7
    await student.updateOne({ name: "Karthik" },{ $set: { city: "Hyderabad" } } );
    const updated = await student.findOne({ name: "Karthik" });
    console.log("Updated Karthik record:q7", updated);
 //8
    await student.updateOne({name:"Divya"},{age:23});
    console.log("Divya age updated to 23");
//9
   await student.deleteMany({ age: { $lt: 20 } });

  const students = await student.find();
  console.log("Remaining Students:q9", students);
    
})
.catch(err => console.error(err));