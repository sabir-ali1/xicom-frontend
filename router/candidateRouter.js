import express from 'express'
const router = express.Router();
import createCandidate from '../controller/candidateController.js'
import upload from '../middelware/multer.js';


router.route("/create").post(upload.array('documents'), createCandidate);



export default router;