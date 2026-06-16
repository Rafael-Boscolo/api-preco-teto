import express from 'express';
import ticker from './ticker'
import { error } from 'node:console';
import { readFile, writeFile } from 'node:fs/promises';

const router = express.Router();

router.use('/ticker', ticker);

export default router;