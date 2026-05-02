import express from 'express';
import Url from '../models/Url.js';
const router = express.Router();
router.get('/:urlId', async (req, res) => {
 const url = await Url.findOne({ urlId: req.params.urlId });
 if (url) {
   url.clicks++;
   await url.save();
   return res.redirect(url.origUrl);
 }
 res.status(404).json('Not found');
});
export default router;