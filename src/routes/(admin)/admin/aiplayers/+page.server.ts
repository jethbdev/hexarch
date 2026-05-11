import { getAIPlayers, createAIPlayer, updateAIPlayer, toggleAIPlayer } from '$lib/server/queries/aiPlayers';
import { fail, type Actions, type ServerLoadEvent } from '@sveltejs/kit';

export const load = async (_event: ServerLoadEvent) => {
  const aiPlayers = await getAIPlayers();
  return { aiPlayers };
};

export const actions: Actions = {
  create: async ({ request }) => {
    const formData = await request.formData();
    const data = {
      name: formData.get('name') as string,
      emoji: (formData.get('emoji') as string) || '🤖',
      model: formData.get('model') as string,
      playstyle: formData.get('playstyle') as string,
      personality: formData.get('personality') as string,
      temperature: parseFloat(formData.get('temperature') as string) || 0.7,
      maxTokens: parseInt(formData.get('maxTokens') as string) || 512,
      traitAggression: parseInt(formData.get('traitAggression') as string) || 50,
      traitCreativity: parseInt(formData.get('traitCreativity') as string) || 50,
      traitPatience: parseInt(formData.get('traitPatience') as string) || 50,
      traitRiskTolerance: parseInt(formData.get('traitRiskTolerance') as string) || 50,
      traitAdaptability: parseInt(formData.get('traitAdaptability') as string) || 50,
    };

    if (!data.name) return fail(400, { error: 'Name is required' });

    await createAIPlayer(data);
    return { success: true };
  },
  update: async ({ request }) => {
    const formData = await request.formData();
    const id = formData.get('id') as string;
    if (!id) return fail(400, { error: 'Missing id' });

    const data = {
      name: (formData.get('name') as string) || undefined,
      emoji: (formData.get('emoji') as string) || undefined,
      model: (formData.get('model') as string) || undefined,
      playstyle: (formData.get('playstyle') as string) || undefined,
      personality: (formData.get('personality') as string) || undefined,
      temperature: formData.has('temperature') ? parseFloat(formData.get('temperature') as string) : undefined,
      maxTokens: formData.has('maxTokens') ? parseInt(formData.get('maxTokens') as string) : undefined,
      traitAggression: formData.has('traitAggression') ? parseInt(formData.get('traitAggression') as string) : undefined,
      traitCreativity: formData.has('traitCreativity') ? parseInt(formData.get('traitCreativity') as string) : undefined,
      traitPatience: formData.has('traitPatience') ? parseInt(formData.get('traitPatience') as string) : undefined,
      traitRiskTolerance: formData.has('traitRiskTolerance') ? parseInt(formData.get('traitRiskTolerance') as string) : undefined,
      traitAdaptability: formData.has('traitAdaptability') ? parseInt(formData.get('traitAdaptability') as string) : undefined,
    };

    await updateAIPlayer(id, data);
    return { success: true };
  },
  toggle: async ({ request }) => {
    const formData = await request.formData();
    const id = formData.get('id') as string;
    if (!id) return fail(400, { error: 'Missing id' });

    await toggleAIPlayer(id);
    return { success: true };
  },
};
