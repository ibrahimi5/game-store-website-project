import express from 'express';
const router = express.Router();
import bcrypt from 'bcrypt';

import User from '../models/user.js';
import isSignedIn from '../middleware/is-signed-in.js';

router.get('/sign-up', (req, res) => {
  res.render('auth/sign-up.ejs');
});

router.get('/sign-in', (req, res) => {
  res.render('auth/sign-in.ejs');
});

router.get('/sign-out', (req, res) => {
  req.session.destroy();
  res.redirect('/');
});


router.post('/sign-up', async (req, res) => {
  try {
    // Check if the username is already taken
    const user = await User.findOne({ username: req.body.username });
    if (user) {
      return res.send('Username already taken.');
    }
  
    // Username is not taken already!
    // Check if the password and confirm password match
    if (req.body.password !== req.body.confirmPassword) {
      return res.send('Password and Confirm Password must match');
    }
  
    // Must hash the password before sending to the database
    const encryptedPassword = bcrypt.hashSync(req.body.password, 10);
    req.body.password = encryptedPassword;
  
    // All ready to create the new user!
    await User.create(req.body);
  
    res.redirect('/auth/sign-in');
  } catch (error) {
    console.log(error);
    res.redirect('/');
  }
});

router.post('/sign-in', async (req, res) => {
  try {
    const user = await User.findOne({ username: req.body.username });
    if (!user) {
      return res.send('Login failed. Please try again.');
    }
  
    const correctPassword = bcrypt.compareSync(
      req.body.password,
      user.password
    );
    if (!correctPassword) {
      return res.send('Login failed. Please try again.');
    }
  
    req.session.user = {
      username: user.username,
      email: user.email,
      _id: user._id
    };
  
    res.redirect('/');
  } catch (error) {
    console.log(error);
    res.redirect('/');
  }
});

export default router

