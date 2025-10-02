const {connectDB, mongoose} = require('../db');
const {User} = require('./users');
const {Task} = require('./Task');

async function main() {
    await connectDB();

    // create
    const john = await User.create({name: "john doe", email: "john@example.com", role: "admin"});
    console.log("new user created:", john);

    // read
    const users = await User.find().select("name email");
    console.log("all users:", users);

    // update
    await User.updateOne({name: "john doe"}, {role: "user"});
    const updatedJohn = await User.findOne({name: "john doe"});
    console.log("updated user:", updatedJohn);

    // DELETE
    await User.deleteMany({
        name: { $in: ["john doe", "alice kariuki"] }
    });

    // aggregation
    const byStatus = await Task.aggregate([
        { $group: { _id: "$status", count: { $sum: 1 } } }
    ]);
    console.log("tasks by status:", byStatus);
    await mongoose.disconnect();
}

main();
