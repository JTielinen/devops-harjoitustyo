import express, { Request, Response } from 'express';

const app = express();
const port = process.env.PORT || 3000;

export function laskeYhteen(a: number, b: number): number {
  return a + b;
}

app.get('/', (req: Request, res: Response) => {
  res.send('DevOps harjoitustyo toimii!');
});

app.get('/health', (req: Request, res: Response) => {
  res.status(200).send('OK');
});

if (require.main === module) {
  app.listen(port, () => {
    console.log(`Palvelin kaynnissa portissa ${port}`);
  });
}
