export default async function handler(req, res) {
  // POSTリクエストのみ許可
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { formData } = req.body;

  // 環境変数からAPIキーを取得
  const apiKey = process.env.ANTHROPIC_API_KEY;
  
  if (!apiKey) {
    return res.status(500).json({ error: 'API key not configured' });
  }

  const prompt = `以下は、ある人が自己分析ワークシートに記入した内容です。この人の個性を捉えた、ユニークで愛嬌があり、クスッと笑えるキャッチフレーズを5つ提案してください。

【記入内容】
Q1. 人から褒められること: ${formData.q1}
Q2. 人からツッコまれること・イジられること: ${formData.q2}
Q3. つい夢中になること: ${formData.q3}
Q4. やめられない癖・ついやっちゃうこと: ${formData.q4}
Q5. 大事にしていること: ${formData.q5}
Q6. 短所だけど実は長所: ${formData.q6}

【キャッチフレーズの条件】
- 長所も短所も含めて、その人らしさが伝わるもの
- ユニークで、愛嬌があり、クスッと笑えるもの
- 「欠点=愛される点」という視点を活かす
- 10〜20文字程度
- 例：「火傷知らずの陽気なウエスタン」「好奇心で国境を越える質問魔」「完璧を求めて迷子になる職人」

【出力形式】
必ず以下のJSON形式で出力してください：
{
  "catchphrases": [
    {"phrase": "キャッチフレーズ1", "reason": "このフレーズを選んだ理由（1〜2行）"},
    {"phrase": "キャッチフレーズ2", "reason": "このフレーズを選んだ理由（1〜2行）"},
    {"phrase": "キャッチフレーズ3", "reason": "このフレーズを選んだ理由（1〜2行）"},
    {"phrase": "キャッチフレーズ4", "reason": "このフレーズを選んだ理由（1〜2行）"},
    {"phrase": "キャッチフレーズ5", "reason": "このフレーズを選んだ理由（1〜2行）"}
  ]
}`;

  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01'
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 1000,
        messages: [
          { 
            role: 'user', 
            content: prompt
          }
        ],
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      console.error('Anthropic API Error:', data);
      return res.status(response.status).json({ error: 'Failed to generate catchphrases' });
    }

    const textContent = data.content
      .filter(item => item.type === 'text')
      .map(item => item.text)
      .join('\n');

    const jsonMatch = textContent.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      const parsed = JSON.parse(jsonMatch[0]);
      return res.status(200).json(parsed);
    } else {
      throw new Error('JSONが見つかりませんでした');
    }
  } catch (error) {
    console.error('Error:', error);
    return res.status(500).json({ error: 'Internal server error' });
  }
}
