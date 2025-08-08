import express from 'express';
import {sayHello} from '../controller/dummycontroller.js';

const router = express.Router();

router.get('/hello', sayHello);

export default router;
