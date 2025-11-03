const mongoose = require('mongoose')

const userSchema = mongoose.Schema({

    name: {
        type: String,
        required: [true, 'Enter Your Name'],
        trim: true //removes accidental spaces
    },

    email: {
        type: String,
        required: [true, 'Enter Your Email'],
        unique: true, // ensures unique email
        lowercase: true // stores email in lowercase
    },

    password: {
        type: String,
        required: [true, 'Enter Your Password'],
        minlength: 6 // simple validation
    },

    role: {
        type: String,
        enum: ['citizen', 'admin'], 
        default: 'citizen',
    },

    dateJoined: {
        type: Date,
        default: Date.now // auto-set when user is created
    },
},
{
    timestamps: true, // adds createdat and updatedat automatically
}
);

const User = mongoose.model('User', userSchema);

module.exports = User;