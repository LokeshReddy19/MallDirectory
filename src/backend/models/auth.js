const mongoose = require('mongoose');

const LogSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true
    },
    password: {
        type: String,
        required: true
    }
});

const Auth = mongoose.model('Auth', LogSchema);

module.exports = Auth;
