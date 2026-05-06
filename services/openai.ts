import * as FileSystem from 'expo-file-system';

const API_KEY = process.env.EXPO_PUBLIC_OPENAI_API_KEY ?? '';

async function toBase64(uri: string): Promise<string> {
  return FileSystem.readAsStringAsync(uri, { encoding: 'base64' });
}

async function callVision(base64: string, prompt: string): Promise<string> {
  if (!API_KEY) throw new Error('NO_API_KEY');

  const res = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: { 'Authorization': `Bearer ${API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      model: 'gpt-4o',
      messages: [{
        role: 'user',
        content: [
          { type: 'text', text: prompt },
          { type: 'image_url', image_url: { url: `data:image/jpeg;base64,${base64}`, detail: 'low' } },
        ],
      }],
      max_tokens: 300,
    }),
  });

  if (!res.ok) throw new Error(`API_ERROR_${res.status}`);
  const data = await res.json();
  return data.choices?.[0]?.message?.content ?? '';
}

function parseJSON(raw: string): any {
  const match = raw.match(/\{[\s\S]*\}/);
  if (!match) throw new Error('NO_JSON');
  return JSON.parse(match[0]);
}

export type PersonalColorAIResult = {
  season: 'springWarm' | 'summerCool' | 'autumnWarm' | 'winterCool';
  skinType: 'oily' | 'dry' | 'combination' | 'normal' | 'sensitive';
  reasoning: string;
};

export async function analyzePersonalColor(imageUri: string): Promise<PersonalColorAIResult> {
  const base64 = await toBase64(imageUri);
  const prompt = `당신은 10년 경력의 전문 퍼스널컬러 분석가입니다. 이 얼굴 사진을 분석하여 퍼스널컬러 시즌과 피부 타입을 판단해주세요.

반드시 아래 JSON 형식으로만 응답하세요 (다른 텍스트 없이):
{
  "season": "springWarm" | "summerCool" | "autumnWarm" | "winterCool",
  "skinType": "oily" | "dry" | "combination" | "normal" | "sensitive",
  "reasoning": "분석 근거 (한국어 2-3문장, 피부톤/언더톤/혈색 등 구체적 근거 포함)"
}

시즌 판단 기준:
- springWarm: 노란 기운의 밝고 생기있는 피부, 골든/피치 언더톤, 눈동자가 밝은 갈색
- summerCool: 분홍 기운의 밝고 부드러운 피부, 로즈/핑크 언더톤, 눈동자가 부드러운 갈색
- autumnWarm: 황금빛의 깊고 풍부한 피부, 골든/어스 언더톤, 눈동자가 짙은 갈색
- winterCool: 청백한 또는 선명한 피부, 블루/쿨 언더톤, 눈동자가 검정에 가까움`;

  const raw = await callVision(base64, prompt);
  const result = parseJSON(raw);

  const validSeasons = ['springWarm', 'summerCool', 'autumnWarm', 'winterCool'];
  const validSkinTypes = ['oily', 'dry', 'combination', 'normal', 'sensitive'];

  if (!validSeasons.includes(result.season) || !validSkinTypes.includes(result.skinType)) {
    throw new Error('INVALID_RESULT');
  }

  return result;
}

export type BodyTypeAIResult = {
  bodyShape: 'hourglass' | 'invertedTriangle' | 'rectangle' | 'apple' | 'pear' | 'oval';
  reasoning: string;
};

export async function analyzeBodyType(imageUri: string): Promise<BodyTypeAIResult> {
  const base64 = await toBase64(imageUri);
  const prompt = `당신은 10년 경력의 전문 체형 분석가입니다. 이 전신 사진을 분석하여 체형을 판단해주세요.

반드시 아래 JSON 형식으로만 응답하세요 (다른 텍스트 없이):
{
  "bodyShape": "hourglass" | "invertedTriangle" | "rectangle" | "apple" | "pear" | "oval",
  "reasoning": "분석 근거 (한국어 2-3문장, 어깨/허리/힙 비율 등 구체적 근거 포함)"
}

체형 판단 기준:
- hourglass: 어깨와 힙이 비슷한 너비, 허리가 뚜렷하게 잘록 (이상적 비율)
- invertedTriangle: 어깨가 힙보다 확연히 넓음, 상체 발달형
- rectangle: 어깨/허리/힙 너비가 거의 동일한 일자형
- apple: 복부/허리가 넓고 상체 중심, 다리가 상대적으로 날씬
- pear: 힙이 어깨보다 넓음, 하체 발달형
- oval: 전체적으로 둥근 실루엣, 복부가 가장 넓은 부분`;

  const raw = await callVision(base64, prompt);
  const result = parseJSON(raw);

  const validShapes = ['hourglass', 'invertedTriangle', 'rectangle', 'apple', 'pear', 'oval'];
  if (!validShapes.includes(result.bodyShape)) throw new Error('INVALID_RESULT');

  return result;
}
