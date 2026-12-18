import { Router, Request, Response } from 'express';
import { playerStore } from '../store/playerStore';

export const playersRouter = Router();

playersRouter.get('/', (_req: Request, res: Response) => {
  res.json(playerStore.getAll());
});

playersRouter.post('/', (req: Request, res: Response) => {
  const { userId, username } = req.body;

  if (!userId || !username) {
    return res.status(400).json({ error: 'userId y username son obligatorios' });
  }

  const player = playerStore.add(Number(userId), String(username));
  res.status(201).json(player);
});

playersRouter.delete('/:userId', (req: Request, res: Response) => {
  const userId = Number(req.params.userId);
  const removed = playerStore.remove(userId);

  if (!removed) {
    return res.status(404).json({ error: 'Jugador no encontrado' });
  }

  res.status(204).send();
});
