import { useState } from 'react';
import { Sparkles, RefreshCw, Copy, Check } from 'lucide-react';

export default function Home() {
  const [step, setStep] = useState('form');
  const [formData, setFormData] = useState({
    q1: '', q2: '', q3: '', q4: '', q5: '', q6: ''
  });
  const [catchphrases, setCatchphrases] = useState([]);
  const [selected, setSelected] = useState(null);
  const [copied, setCopied] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);

  const questions = [
    { 
      id: 'q1', 
      q: '最近、人から褒められたことは?', 
      placeholder: '例：行動力がある、アイデアが面白い、話を聞くのが上手...'
    },
    { 
      id: 'q2', 
      q: 'よく人からツッコまれること・イジられることは?', 
      placeholder: '例：天然、話が長い、すぐ質問する、距離感が近い...'
    },
    { 
      id: 'q3', 
      q: 'つい夢中になってしまうことは?', 
      placeholder: '例：新しいお店探し、効率化を考えること、人の話を聞くこと...'
    },
    { 
      id: 'q4', 
      q: 'やめられない癖・ついやっちゃうことは?', 
      placeholder: '例：気になるとすぐ調べる、つい人の世話を焼く、完璧主義...'
    },
    { 
      id: 'q5', 
      q: '仕事や人間関係で大事にしていることは?', 
      placeholder: '例：相手の立場で考える、スピード重視、丁寧なコミュニケーション...'
    },
    { 
      id: 'q6', 
      q: '「短所だけど、実は長所」だと思うことは?', 
      placeholder: '例：おせっかい→面倒見がいい、心配性→リスク管理できる...'
    }
  ];

  const handleChange = (id, value) => {
    setFormData(prev => ({ ...prev, [id]: value }));
  };

  const generateCatchphrases = async () => {
    setIsGenerating(true);
    setStep('generating');

    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ formData }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to generate');
      }

      setCatchphrases(data.catchphrases || []);
      setStep('results');
    } catch (error) {
      console.error('Error:', error);
      alert('キャッチフレーズの生成に失敗しました。もう一度お試しください。');
      setStep('form');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSubmit = () => {
    const requiredFields = ['q1', 'q2', 'q3'];
    const isEmpty = requiredFields.some(field => !formData[field] || !formData[field].trim());
    
    if (isEmpty) {
      alert('少なくとも最初の3つの質問に答えてください');
      return;
    }
    
    generateCatchphrases();
  };

  const handleCopy = (text) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const filledCount = Object.values(formData).filter(v => v.trim()).length;

  if (step === 'generating') {
    return (
      <div style={{
        minHeight: '100vh',
        background: '#FFFBF0',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '20px',
        fontFamily: '"Hiragino Kaku Gothic ProN", "Yu Gothic", sans-serif'
      }}>
        <div style={{
          textAlign: 'center'
        }}>
          <div style={{
            display: 'inline-block',
            animation: 'float 2s ease-in-out infinite',
            marginBottom: '24px',
            color: '#FFB88C'
          }}>
            <Sparkles size={56} strokeWidth={1.5} />
          </div>
          <div style={{ 
            fontSize: '24px', 
            fontWeight: '600', 
            marginBottom: '8px',
            color: '#333'
          }}>
            あなたらしさを言葉に...
          </div>
          <div style={{ fontSize: '15px', color: '#999' }}>
            AIが考え中です
          </div>
        </div>
        <style jsx>{`
          @keyframes float {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-10px); }
          }
        `}</style>
      </div>
    );
  }

  if (step === 'results') {
    return (
      <div style={{
        minHeight: '100vh',
        background: '#FFFBF0',
        padding: '0',
        fontFamily: '"Hiragino Kaku Gothic ProN", "Yu Gothic", sans-serif'
      }}>
        <div style={{
          background: 'linear-gradient(135deg, #FFB88C 0%, #FFC954 50%, #FFE17B 100%)',
          padding: '60px 20px',
          marginBottom: '40px'
        }}>
          <div style={{
            maxWidth: '700px',
            margin: '0 auto',
            textAlign: 'center'
          }}>
            <div style={{
              fontSize: '32px',
              fontWeight: '600',
              color: 'white',
              marginBottom: '8px',
              letterSpacing: '0.5px',
              textShadow: '0 2px 8px rgba(0,0,0,0.1)'
            }}>
              あなたのキャッチフレーズ
            </div>
            <div style={{ 
              fontSize: '14px', 
              color: '#666',
              letterSpacing: '1px'
            }}>
              気に入ったものを選んでください
            </div>
          </div>
        </div>

        <div style={{
          maxWidth: '700px',
          margin: '0 auto',
          padding: '0 20px 60px'
        }}>
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '16px'
          }}>
            {catchphrases.map((item, index) => (
              <div
                key={index}
                onClick={() => setSelected(index)}
                style={{
                  background: 'white',
                  padding: '24px',
                  borderRadius: '16px',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                  border: selected === index ? '2px solid #FFB88C' : '2px solid #F0F0F0',
                  boxShadow: selected === index 
                    ? '0 4px 20px rgba(255,184,140,0.25)' 
                    : '0 2px 8px rgba(0,0,0,0.04)'
                }}
              >
                <div style={{
                  fontSize: '20px',
                  fontWeight: '600',
                  color: '#333',
                  marginBottom: '12px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '12px'
                }}>
                  <span style={{ flex: 1 }}>「{item.phrase}」</span>
                  {selected === index && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleCopy(item.phrase);
                      }}
                      style={{
                        background: '#FFB88C',
                        color: 'white',
                        border: 'none',
                        borderRadius: '8px',
                        padding: '8px 16px',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px',
                        fontSize: '13px',
                        fontWeight: '500',
                        whiteSpace: 'nowrap'
                      }}
                    >
                      {copied ? <><Check size={16} /> コピー完了</> : <><Copy size={16} /> コピー</>}
                    </button>
                  )}
                </div>
                <div style={{
                  fontSize: '14px',
                  color: '#666',
                  lineHeight: '1.7'
                }}>
                  {item.reason}
                </div>
              </div>
            ))}
          </div>

          <div style={{
            display: 'flex',
            gap: '12px',
            marginTop: '48px',
            justifyContent: 'center',
            flexWrap: 'wrap'
          }}>
            <button
              onClick={() => {
                setStep('form');
                setSelected(null);
              }}
              style={{
                background: 'white',
                color: '#666',
                border: '2px solid #E0E0E0',
                borderRadius: '12px',
                padding: '14px 28px',
                fontSize: '14px',
                fontWeight: '500',
                cursor: 'pointer',
                transition: 'all 0.2s ease'
              }}
            >
              最初からやり直す
            </button>
            <button
              onClick={generateCatchphrases}
              disabled={isGenerating}
              style={{
                background: isGenerating ? '#E0E0E0' : 'linear-gradient(135deg, #FFB88C 0%, #FFE17B 100%)',
                color: 'white',
                border: 'none',
                borderRadius: '12px',
                padding: '14px 28px',
                fontSize: '14px',
                fontWeight: '500',
                cursor: isGenerating ? 'not-allowed' : 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                transition: 'all 0.2s ease',
                boxShadow: isGenerating ? 'none' : '0 4px 15px rgba(255,184,140,0.3)'
              }}
            >
              <RefreshCw size={16} />
              {isGenerating ? '生成中...' : '別の案を見る'}
            </button>
          </div>
        </div>
        
        <div style={{
          textAlign: 'center',
          padding: '40px 20px 20px',
          fontSize: '12px',
          color: '#999'
        }}>
          Copyright © 2025 YUJI SOWA All rights reserved.
        </div>
      </div>
    );
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: '#FFFBF0',
      padding: '0',
      fontFamily: '"Hiragino Kaku Gothic ProN", "Yu Gothic", sans-serif'
    }}>
      <div style={{
        background: 'linear-gradient(135deg, #FFB88C 0%, #FFC954 50%, #FFE17B 100%)',
        padding: '60px 20px',
        marginBottom: '40px'
      }}>
        <div style={{
          maxWidth: '640px',
          margin: '0 auto',
          textAlign: 'center'
        }}>
          <div style={{
            fontSize: '32px',
            fontWeight: '600',
            color: 'white',
            marginBottom: '12px',
            lineHeight: '1.4',
            letterSpacing: '1px',
            textShadow: '0 2px 8px rgba(0,0,0,0.1)'
          }}>
            あなたを一言で表す<br />
            CATCH PHRASE MAKER
          </div>
          <div style={{
            fontSize: '14px',
            color: '#666',
            letterSpacing: '1px'
          }}>
            長所も短所も、すべてがあなた〝らしさ〟をつくる
          </div>
        </div>
      </div>
      
      <div style={{
        maxWidth: '640px',
        margin: '0 auto',
        padding: '0 20px 60px'
      }}>
        <div style={{
          marginBottom: '32px'
        }}>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '8px'
          }}>
            <span style={{ fontSize: '13px', color: '#999' }}>
              {filledCount} / {questions.length} 回答済み
            </span>
            <span style={{ fontSize: '13px', color: '#999' }}>
              {Math.round((filledCount / questions.length) * 100)}%
            </span>
          </div>
          <div style={{
            width: '100%',
            height: '4px',
            background: '#F0F0F0',
            borderRadius: '2px',
            overflow: 'hidden'
          }}>
            <div style={{
              width: `${(filledCount / questions.length) * 100}%`,
              height: '100%',
              background: 'linear-gradient(90deg, #FFB88C 0%, #FFE17B 100%)',
              transition: 'width 0.3s ease',
              borderRadius: '2px'
            }} />
          </div>
        </div>

        <div style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '24px',
          marginBottom: '40px'
        }}>
          {questions.map((item, idx) => (
            <div key={item.id}>
              <label style={{
                display: 'block',
                fontSize: '15px',
                color: '#333',
                marginBottom: '12px',
                fontWeight: '500',
                letterSpacing: '0.3px'
              }}>
                Q{idx + 1}. {item.q}
              </label>
              <input
                type="text"
                value={formData[item.id]}
                onChange={(e) => handleChange(item.id, e.target.value)}
                placeholder={item.placeholder}
                style={{
                  width: '100%',
                  padding: '16px',
                  fontSize: '14px',
                  border: '2px solid #F0F0F0',
                  borderRadius: '12px',
                  outline: 'none',
                  transition: 'all 0.2s ease',
                  fontFamily: 'inherit',
                  background: 'white'
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = '#FFB88C';
                  e.target.style.boxShadow = '0 0 0 3px rgba(255,184,140,0.15)';
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = '#F0F0F0';
                  e.target.style.boxShadow = 'none';
                }}
              />
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={handleSubmit}
          disabled={isGenerating || filledCount < 3}
          style={{
            width: '100%',
            background: (isGenerating || filledCount < 3) ? '#E0E0E0' : 'linear-gradient(135deg, #FFB88C 0%, #FFE17B 100%)',
            color: 'white',
            border: 'none',
            borderRadius: '12px',
            padding: '18px',
            fontSize: '16px',
            fontWeight: '600',
            cursor: (isGenerating || filledCount < 3) ? 'not-allowed' : 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
            transition: 'all 0.2s ease',
            letterSpacing: '0.5px',
            boxShadow: (isGenerating || filledCount < 3) ? 'none' : '0 4px 15px rgba(255,184,140,0.3)'
          }}
        >
          <Sparkles size={20} />
          {isGenerating ? '生成中...' : 'キャッチフレーズを作る'}
        </button>

        {filledCount < 3 && (
          <div style={{
            textAlign: 'center',
            marginTop: '12px',
            fontSize: '13px',
            color: '#999'
          }}>
            少なくとも最初の3つの質問に答えてください
          </div>
        )}
      </div>
      
      <div style={{
        textAlign: 'center',
        padding: '40px 20px 20px',
        fontSize: '12px',
        color: '#999'
      }}>
        Copyright © 2025 YUJI SOWA All rights reserved.
      </div>
    </div>
  );
}
