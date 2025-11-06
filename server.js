import 'dotenv/config';
import express from 'express';
const app = express();
import mongoose from 'mongoose';
import methodOverride from 'method-override';
import morgan from 'morgan';
import session from 'express-session';
import MongoStore from 'connect-mongo';
import passUserToView from './middleware/pass-user-to-view.js';

import authController from './controllers/auth.js';
import gameRouter from './controllers/games.js';

const port = process.env.PORT ? process.env.PORT : '3000';

mongoose.connect(process.env.MONGODB_URI);

mongoose.connection.on('connected', () => {
  console.log(`Connected to MongoDB ${mongoose.connection.name}.`);
});

app.use(express.urlencoded({ extended: false }));
app.use(methodOverride('_method'));
app.use(morgan('dev'));
app.use(express.static('public'))
app.use(
  session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: true,
    store: MongoStore.create({ mongoUrl: process.env.MONGODB_URI })
  })
);

app.use(passUserToView);
app.use('/auth', authController);
app.use('/games',gameRouter );

// app.use((req, res, next) => {
//   if (req.session.message) {
//     res.locals.message = req.session.message;
//     req.session.message = null;
//   }
//   next();
// });


app.get('/', (req, res) => {
  res.render('home.ejs');
});

app.listen(port, () => {
  console.log(`The express app is ready on port ${port}!`);
});
