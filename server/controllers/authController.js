
const Joi = require('joi');
const User = require('../models/User')
const { setAuthCookie, clearAuthCookie } = require('../utils/auth');
const { asyncHandler } = require('../utils/asyncHandler');

const domainAllowed = (email) => {
  const allowed = process.env.ALLOWED_EMAIL_DOMAIN;
  if (!allowed) return true;
  return email.toLowerCase().endsWith('@' + allowed.toLowerCase());
};

const register = asyncHandler(async (req,res) => {
  const schema = Joi.object({
    name: Joi.string().min(2).max(60).required(),
    email: Joi.string().email().required(),
    password: Joi.string().min(6).required(),
    role: Joi.string().valid('student','owner','admin').default('student')
  });
  const { value, error } = schema.validate(req.body);
  if (error) return res.status(400).json({ message: error.message });
  if (!domainAllowed(value.email)) {
    return res.status(400).json({ message: 'Only college email allowed' });
  }
  const exists = await User.findOne({ email: value.email });
  if (exists) return res.status(409).json({ message: 'Email already registered' });
  const user = await User.create(value);
  setAuthCookie(res, user._id);
  res.status(201).json({ user: { id: user._id, name: user.name, email: user.email, role: user.role } });
});

const login = asyncHandler(async (req,res) => {
  const schema = Joi.object({
    email: Joi.string().email().required(),
    password: Joi.string().required()
  });
  const { value, error } = schema.validate(req.body);
  if (error) return res.status(400).json({ message: error.message });
  const user = await User.findOne({ email: value.email });
  if (!user || !(await user.matchPassword(value.password))) {
    return res.status(401).json({ message: 'Invalid credentials' });
  }
  setAuthCookie(res, user._id);
  res.json({ user: { id: user._id, name: user.name, email: user.email, role: user.role } });
});

const me = asyncHandler(async (req,res) => {
  res.json({ user: req.user });
});

const logout = asyncHandler(async (req,res) => {
  clearAuthCookie(res);
  res.json({ message: 'Logged out' });
});

const deleteAccount = asyncHandler(async (req,res) => {
  const userId = req.user._id;
  await User.deleteOne({ _id: userId });
  clearAuthCookie(res);
  res.json({ message: 'Account deleted' });
});

const updateAccount = asyncHandler(async (req, res) => {
  const { user } = req.body;
  if(!user) {
    return res.status(400).json({ message: 'No user data provided' });
  }
  try{
    const id=req.params.id;
    if(id!==req.user._id.toString()){
      return res.status(403).json({ message: 'Unauthorized to update this account' });
    }
    const updatedUser = await User.findByIdAndUpdate(id, user, { new: true, runValidators: true });
    if (!updatedUser) {
      return res.status(404).json({ message: 'User not found' });
    }
    else{
      res.json({message:"User Account updated successfully!", user: updatedUser });
    }
  }
  catch(error){
    res.status(400).json({ message:"Failed to update user account!",error: error.message });
  }
});

module.exports = { register, login, me, logout, deleteAccount, updateAccount };
