import { readFile, writeFile } from "fs/promises";

const dataSource = './data/list-ticker.txt';

export const getTicker = async () => {
    let list: string [] = [];
    
        try {
            const data = await readFile(dataSource, { encoding: 'utf-8' });
            list = data.split('\n');
        } catch(err){ }

    return list;
};

export const createTicker = async (ticker: string) => {
    let list = await getTicker();
    list.push(ticker);
    await writeFile(dataSource, list.join('\n'));
};

export const deleteTicker = async (ticker: string) => {
    let list = await getTicker();
    list = list.filter(item => item.toLowerCase() !== ticker.toLowerCase());
    await writeFile(dataSource, list.join('\n'));
};