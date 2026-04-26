import express, { Request, Response } from 'express';
import cors from 'cors';
import signatureRoutes from './routes/signature';
import hashRoutes from './routes/hash';
import hmacRoutes from './routes/hmac';

const app = express();
const PORT: number = 5000;

app.use(cors({
    origin: ['http://localhost:5173', 'https://your-frontend-url.onrender.com'],
    credentials: true
}));

app.use(cors());
app.use(express.json());

app.get('/', (req: Request, res: Response) => {
    res.send('Cryptography API is running');
});

app.use('/api/signature', signatureRoutes);
app.use('/api/hash', hashRoutes);
app.use('/api/hmac', hmacRoutes);

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});