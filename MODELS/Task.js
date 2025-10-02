const {mongoose} = require('../db');

const {Schema} = mongoose; // <-- Capital S

const taskSchema = new Schema({
    title: String,
    status: {type: String, enum: ["todo", "inprogress", "done"], default: "todo"},
    owner: String
}, {timestamps: true});

const Task = mongoose.model('Task', taskSchema);
module.exports = { Task };