import { db } from '$lib/server/db';

export async function getAIPlayers() {
  return db.aIPlayer.findMany({ orderBy: { name: 'asc' } });
}

export async function getAIPlayer(id: string) {
  return db.aIPlayer.findUnique({ where: { id } });
}

export async function createAIPlayer(data: {
  name: string;
  emoji: string;
  model: string;
  playstyle: string;
  personality: string;
  temperature: number;
  maxTokens: number;
  traitAggression: number;
  traitCreativity: number;
  traitPatience: number;
  traitRiskTolerance: number;
  traitAdaptability: number;
}) {
  return db.aIPlayer.create({ data });
}

export async function updateAIPlayer(id: string, data: {
  name?: string;
  emoji?: string;
  model?: string;
  playstyle?: string;
  personality?: string;
  temperature?: number;
  maxTokens?: number;
  traitAggression?: number;
  traitCreativity?: number;
  traitPatience?: number;
  traitRiskTolerance?: number;
  traitAdaptability?: number;
  enabled?: boolean;
}) {
  return db.aIPlayer.update({ where: { id }, data });
}

export async function toggleAIPlayer(id: string) {
  const ai = await db.aIPlayer.findUnique({ where: { id } });
  if (!ai) throw new Error('AI Player not found');
  return db.aIPlayer.update({
    where: { id },
    data: { enabled: !ai.enabled },
  });
}
