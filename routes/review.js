const express=require('express');
const router=express.Router({mergeParams:true});
const wrapAsync = require("../utils/Asyncwrap.js");
const ExpressError= require("../utils/ExpressError.js");
const Review = require('../models/review.js');
const Listing = require('../models/listing.js');
const cookieParser = require('cookie-parser');
const {validateReview, isLoggedIn, isreviewAuthor}= require("../middleware.js");

const reviewController=require('../controllers/reviews.js');

//POST route for adding a review to a listing
router.post("/",isLoggedIn, validateReview,wrapAsync(reviewController.createReview));

//Delete route for deleting a review from a listing
router.delete("/:reviewId",
    isLoggedIn,
    isreviewAuthor,
    wrapAsync(reviewController.destroyReview));

module.exports=router;