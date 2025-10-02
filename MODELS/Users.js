const {mongoose} = require('../db');
const {Schema} = mongoose;

const userSchema = new Schema({
    name: String,
    email: String,
    role: {type: String, enum: ["admin", "user"], default: "user"}
}, {timestamps: true});

const User = mongoose.model('User', userSchema);
module.exports = { User };