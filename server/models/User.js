const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  password: { type: String, required: true, minlength: 6 },
  role: { type: String, enum: ['student', 'owner', 'admin'], default: 'student' },
  avatarUrl: {type: String},
  collegeID: { type: String, unique: true, sparse: true  },
  city: { type: String },
  bio: { type: String, maxlength: 500 },
  college: { type: String },
  course:{ type: String },
  yearOfStudy: { type: String },
  preferedPG:{ type: String,enum:['Boys PG','Girls PG','Co-ed PG'], default:'Co-ed PG'},
  budget: { type: Number },
  phone: { type: String, required: true },
  profilePhotoUrl: { type: String },
  coverPhotoUrl: { type: String },
  isVerified: { type: Boolean, default: false },
  isPhoneVerified: { type: Boolean, default: false }
}, { timestamps: true });

userSchema.pre('save', async function(next) {
    if(!this.isModified('password')) return next();
    try {
        const salt = await bcrypt.genSalt(10);
        this.password = await bcrypt.hash(this.password, salt);
        next();
    } catch (error) {
        next(error);
    }
})

userSchema.methods.matchPassword = async function(entered){
  return bcrypt.compare(entered, this.password);
};

module.exports = mongoose.model('User', userSchema);