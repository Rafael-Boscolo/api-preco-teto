import express from 'express';
import { error } from 'node:console';
import { createTicker, deleteTicker, getTicker } from '../services/ticker';

const router = express.Router();

router.post('/', async (req, res) => {
    const { ticker } = req.body;

    if(!ticker || ticker.length < 5) {
        return res.json({ error: 'Ticker precisa ter 4 caracteres e 1 número. Preço não pode ser 0' });
    }

    await createTicker(ticker);

    res.status(201).json({ ticker: ticker});
});

router.get('/', async (req, res) => {
    let list = await getTicker();

    res.json({ ticker: list });
});

router.delete('/', async (req, res) => {
    const { ticker } = req.query;

    if(!ticker){
        return res.json({ error: 'Precisa enviar um nome para excluir'})
    }

    await deleteTicker(ticker as string);

    res.json({ ticker: ticker });
});

export default router;