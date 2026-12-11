import express, { Request, Response } from 'express';

const app = express();
const port = process.env.PORT || 3000;

app.get('/', (req: Request, res: Response) => {
  res.json({ status: 'OK', message: 'DevOps CI/CD harjoitustyo toimii!' });
});

app.get('/health', (req: Request, res: Response) => {
  res.status(200).send('Healthy');
});

if (require.main === module) {
  app.listen(port, () => {
    console.log(`Server running on port ${port}`);
  });
}

export default app;
