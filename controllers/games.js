import express from 'express';
import Game from '../models/game.js';
import User from "../models/user.js";
import isSignedIn from '../middleware/is-signed-in.js';

const router = express.Router();

router.get('', async (req,res) => {
    try{
        const games = await Game.find()
        res.render('games/index.ejs', { games })
    }catch (error) {
        console.error(error);
        return res.status(500).send('Something went wrong. Please try again later.');
  }
})

router.get('/new', isSignedIn, (req,res) => {
    res.render("games/new.ejs")
})

router.get("/:gameId", isSignedIn, async (req,res) => {
    try {
        const gameId = req.params.gameId;
        const game = await Game.findById(gameId).populate('owner');
        res.render("games/show.ejs", {game});
  } catch (error) {
        console.error(error)
        return res.status(500).send('Something went wrong. Please try again later.')
  }
})

router.get("/:gameId/edit", isSignedIn, async (req,res) => {
    try {
        const gameId = req.params.gameId;
        const game = await Game.findById(gameId);
        if (!game.owner.equals(req.session.user._id)) {
            return res.status(403).send('You cannot update this game as it is not yours.')
        }
        res.render("games/edit.ejs", {game});
  } catch (error) {
        console.error(error)
        return res.status(500).send('Something went wrong. Please try again later.')
  }
})

router.post("", async (req,res) => {
    try {
        req.body.owner = req.session.user._id;
        await Game.create(req.body);
        //req.session.message = "Game successfully created.";
        res.redirect("/games");
  } catch (err) {
        //req.session.message = err.message;
        res.redirect("/games");
  }
})

router.put("/:gameId", isSignedIn, async (req,res) => {
    try {
        const gameId = req.params.gameId;
        const game = await Game.findById(gameId);
        if (!game.owner.equals(req.session.user._id)) {
            return res.status(403).send('You cannot update this game as it is not yours.')
        }
        await Game.findByIdAndUpdate(gameId, req.body);
        res.redirect(`/games/${gameId}`);
  } catch (error) {
        console.error(error);
        return res.status(500).send('Something went wrong. Please try again later.')
  }
})

router.delete("/:gameId", isSignedIn, async (req,res) => {
    try {
        const gameId = req.params.gameId;
        const game = await Game.findById(gameId);
        if (!game.owner.equals(req.session.user._id)) {
            return res.status(403).send('You cannot delete this game as it is not yours.')
        }
        await Game.findByIdAndDelete(gameId);
        res.redirect("/games");
  } catch (error) {
        console.error(error);
        return res.status(500).send('Something went wrong. Please try again later.')
  }
})



export default router