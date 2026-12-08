import { generateSkdBatch, type GenerateBatchBody } from '../../lib/generateBatch.ts';

interface ServerlessReq {
  method?: string;
  body?: unknown;
}

interface ServerlessRes {
  status: (code: number) => ServerlessRes;
  json: (payload: unknown) => void;
}

export default async function handler(req: ServerlessReq, res: ServerlessRes) {
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }

  try {
    let body: GenerateBatchBody = {};
    if (typeof req.body === 'string') {
      body = (JSON.parse(req.body || '{}') || {}) as GenerateBatchBody;
    } else if (req.body && typeof req.body === 'object') {
      body = req.body as GenerateBatchBody;
    }

    const questions = await generateSkdBatch(body);
    res.status(200).json({ questions });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : 'Gagal membuat soal melalui layanan AI.';
    console.error('Error /api/questions/generate-batch:', err);
    res.status(500).json({ error: message });
  }
}
