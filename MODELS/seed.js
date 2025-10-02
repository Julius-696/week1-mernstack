const {connectDB, mongoose} = require('../db');
const {User} = require('./users');
const {Task} = require('./Task');

async function main() {
    await connectDB();

    await User.deleteMany({});
    await Task.deleteMany({});

    await User.insertMany([
        {name: "alice kariuki", email: "alice@example.com", role: "admin"},
        {name: "bob john", email: "bob@example.com", role: "user"},
        {name: "charlie smith", email: "charlie@example.com", role: "user"},
        {name: "david lee", email: "david@example.com", role: "admin"}
    ]);
    await Task.insertMany([
        {title: "task 1", status: "todo", owner: "alice kariuki"},
        {title: "task 2", status: "inprogress", owner: "bob john"},
        {title: "task 3", status: "done", owner: "charlie smith"},
        {title: "task 4", status: "todo", owner: "david lee"}
    ]);

    console.log("data populated successfully");
    await mongoose.disconnect();
}

main();