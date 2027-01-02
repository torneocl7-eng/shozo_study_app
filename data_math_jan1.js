// 宇大附中入試対策 算数「1月特訓①」（正月特訓模試 第7〜12回 抽出40問＋類題40問＝80題）
window.MATH_JAN1_QUESTIONS = [
  {
    "id": "mj1_01",
    "pairId": "mj1_01_sim",
    "isSimilar": false,
    "category": "1月特訓①",
    "subCategory": "1月特訓①",
    "source": "1月特訓①（正月特訓模試 第7回【1】(1)）",
    "title": "第7回【1】(1)（本問）",
    "body": "分数・小数の四則混合計算：11/12 × 1と1/14 ÷ 2.75。",
    "imgId": null,
    "problemImgId": null,
    "problemImgIds": [],
    "imgCaption": "",
    "aiFeedback3Points": true,
    "subQuestions": [
      {
        "id": "mj1_01_q1",
        "label": "(1)",
        "prompt": "分数・小数の四則混合計算：11/12 × 1と1/14 ÷ 2.75。",
        "type": "text",
        "answer": "5/14",
        "answerDisplay": "5/14",
        "modelAnswer": "5/14",
        "rubric": [
          "模範解答：5/14",
          "解法骨子：11/12 × 15/14 × 4/11 で11同士と4・12を約分し、5/14。"
        ],
        "trap": "帯分数の仮分数化・2.75=11/4（または2.5=5/2）の逆数ミス。",
        "principle": "11/12 × 15/14 × 4/11 で11同士と4・12を約分し、5/14。",
        "ironRule": "11/12 × 15/14 × 4/11 で11同士と4・12を約分し、5/14。",
        "aiFeedback3Points": true
      }
    ],
    "explanation": {
      "trap": "帯分数の仮分数化・2.75=11/4（または2.5=5/2）の逆数ミス。",
      "principle": "11/12 × 15/14 × 4/11 で11同士と4・12を約分し、5/14。",
      "ironRule": "ポイント：11/12 × 15/14 × 4/11 で11同士と4・12を約分し、5/14。",
      "related": "※ステータス：要確認（原紙・解説冊子での最終確認推奨）。"
    }
  },
  {
    "id": "mj1_01_sim",
    "pairId": "mj1_01",
    "isSimilar": true,
    "category": "1月特訓①",
    "subCategory": "1月特訓①",
    "source": "1月特訓① 類題アタック（第7回【1】(1)）",
    "title": "【類題】第7回【1】(1)",
    "body": "5/8 × 1と1/5 ÷ 2.5 を計算しなさい（既約分数）。",
    "imgId": null,
    "problemImgId": null,
    "problemImgIds": [],
    "imgCaption": "",
    "aiFeedback3Points": true,
    "subQuestions": [
      {
        "id": "mj1_01_sim_q1",
        "label": "(1)",
        "prompt": "5/8 × 1と1/5 ÷ 2.5 を計算しなさい（既約分数）。",
        "type": "text",
        "answer": "3/10",
        "answerDisplay": "3/10",
        "modelAnswer": "3/10",
        "rubric": [
          "模範解答：3/10",
          "注意点：帯分数の仮分数化・2.5=5/2の逆数ミス。"
        ],
        "trap": "帯分数の仮分数化・2.75=11/4（または2.5=5/2）の逆数ミス。",
        "principle": "11/12 × 15/14 × 4/11 で11同士と4・12を約分し、5/14。",
        "ironRule": "帯分数の仮分数化・2.5=5/2の逆数ミス。",
        "aiFeedback3Points": true
      }
    ],
    "explanation": {
      "trap": "帯分数の仮分数化・2.75=11/4（または2.5=5/2）の逆数ミス。",
      "principle": "11/12 × 15/14 × 4/11 で11同士と4・12を約分し、5/14。",
      "ironRule": "ポイント：帯分数の仮分数化・2.5=5/2の逆数ミス。",
      "related": "本問へ戻って同じ解法・注意点を確かめよう。"
    }
  },
  {
    "id": "mj1_02",
    "pairId": "mj1_02_sim",
    "isSimilar": false,
    "category": "1月特訓①",
    "subCategory": "1月特訓①",
    "source": "1月特訓①（正月特訓模試 第7回【2】(2)）",
    "title": "第7回【2】(2)（本問）",
    "body": "2辺6cm・8cm、はさむ角30°の三角形ABCの面積。",
    "imgId": null,
    "problemImgId": "mj1_r07_2_2",
    "problemImgIds": [
      "mj1_r07_2_2"
    ],
    "imgCaption": "第7回【2】(2) 問題図",
    "aiFeedback3Points": true,
    "subQuestions": [
      {
        "id": "mj1_02_q1",
        "label": "(1)",
        "prompt": "2辺6cm・8cm、はさむ角30°の三角形ABCの面積。",
        "type": "text",
        "answer": "12 cm²",
        "answerDisplay": "12 cm²",
        "modelAnswer": "12 cm²",
        "rubric": [
          "模範解答：12 cm²",
          "解法骨子：30°・60°・90°の直角三角形の辺の比(1:2)で高さを6÷2=3cmとし、8×3÷2=12。"
        ],
        "trap": "6cmをそのまま高さと誤認して 8×6÷2 としてしまう罠。",
        "principle": "30°・60°・90°の直角三角形の辺の比(1:2)で高さを6÷2=3cmとし、8×3÷2=12。",
        "ironRule": "30°・60°・90°の直角三角形の辺の比(1:2)で高さを6÷2=3cmとし、8×3÷2=12。",
        "aiFeedback3Points": true
      }
    ],
    "explanation": {
      "trap": "6cmをそのまま高さと誤認して 8×6÷2 としてしまう罠。",
      "principle": "30°・60°・90°の直角三角形の辺の比(1:2)で高さを6÷2=3cmとし、8×3÷2=12。",
      "ironRule": "ポイント：30°・60°・90°の直角三角形の辺の比(1:2)で高さを6÷2=3cmとし、8×3÷2=12。",
      "related": "同じ狙い・落とし穴の類題にも続けて挑戦しよう。"
    }
  },
  {
    "id": "mj1_02_sim",
    "pairId": "mj1_02",
    "isSimilar": true,
    "category": "1月特訓①",
    "subCategory": "1月特訓①",
    "source": "1月特訓① 類題アタック（第7回【2】(2)）",
    "title": "【類題】第7回【2】(2)",
    "body": "2辺10cm・12cm、はさむ角30°の三角形の面積を求めなさい。",
    "imgId": null,
    "problemImgId": null,
    "problemImgIds": [],
    "imgCaption": "",
    "aiFeedback3Points": true,
    "subQuestions": [
      {
        "id": "mj1_02_sim_q1",
        "label": "(1)",
        "prompt": "2辺10cm・12cm、はさむ角30°の三角形の面積を求めなさい。",
        "type": "text",
        "answer": "30 cm²",
        "answerDisplay": "30 cm²",
        "modelAnswer": "30 cm²",
        "rubric": [
          "模範解答：30 cm²",
          "注意点：6cmをそのまま高さと誤認して 8×6÷2 としてしまう罠。"
        ],
        "trap": "6cmをそのまま高さと誤認して 8×6÷2 としてしまう罠。",
        "principle": "30°・60°・90°の直角三角形の辺の比(1:2)で高さを6÷2=3cmとし、8×3÷2=12。",
        "ironRule": "6cmをそのまま高さと誤認して 8×6÷2 としてしまう罠。",
        "aiFeedback3Points": true
      }
    ],
    "explanation": {
      "trap": "6cmをそのまま高さと誤認して 8×6÷2 としてしまう罠。",
      "principle": "30°・60°・90°の直角三角形の辺の比(1:2)で高さを6÷2=3cmとし、8×3÷2=12。",
      "ironRule": "ポイント：6cmをそのまま高さと誤認して 8×6÷2 としてしまう罠。",
      "related": "本問へ戻って同じ解法・注意点を確かめよう。"
    }
  },
  {
    "id": "mj1_03",
    "pairId": "mj1_03_sim",
    "isSimilar": false,
    "category": "1月特訓①",
    "subCategory": "1月特訓①",
    "source": "1月特訓①（正月特訓模試 第7回【2】(5)）",
    "title": "第7回【2】(5)（本問）",
    "body": "3.5mの棒を70cmずつに切る。1回4分、間に3分休む。全部終わる時間は？",
    "imgId": null,
    "problemImgId": null,
    "problemImgIds": [],
    "imgCaption": "",
    "aiFeedback3Points": true,
    "subQuestions": [
      {
        "id": "mj1_03_q1",
        "label": "(1)",
        "prompt": "3.5mの棒を70cmずつに切る。1回4分、間に3分休む。全部終わる時間は？",
        "type": "text",
        "answer": "25分",
        "answerDisplay": "25分",
        "modelAnswer": "25分",
        "rubric": [
          "模範解答：25分",
          "解法骨子：5本に切る回数は 5−1=4回、間の休みは 4−1=3回。4×4+3×3=25分。"
        ],
        "trap": "本数＝切る回数にしたり、最後の切り終わりにも休みを入れてしまう罠。",
        "principle": "5本に切る回数は 5−1=4回、間の休みは 4−1=3回。4×4+3×3=25分。",
        "ironRule": "5本に切る回数は 5−1=4回、間の休みは 4−1=3回。4×4+3×3=25分。",
        "aiFeedback3Points": true
      }
    ],
    "explanation": {
      "trap": "本数＝切る回数にしたり、最後の切り終わりにも休みを入れてしまう罠。",
      "principle": "5本に切る回数は 5−1=4回、間の休みは 4−1=3回。4×4+3×3=25分。",
      "ironRule": "ポイント：5本に切る回数は 5−1=4回、間の休みは 4−1=3回。4×4+3×3=25分。",
      "related": "同じ狙い・落とし穴の類題にも続けて挑戦しよう。"
    }
  },
  {
    "id": "mj1_03_sim",
    "pairId": "mj1_03",
    "isSimilar": true,
    "category": "1月特訓①",
    "subCategory": "1月特訓①",
    "source": "1月特訓① 類題アタック（第7回【2】(5)）",
    "title": "【類題】第7回【2】(5)",
    "body": "長さ4.8mの木材を80cmずつに切る。1回5分、間に2分休むとき、全部終わるまで何分かかりますか。",
    "imgId": null,
    "problemImgId": null,
    "problemImgIds": [],
    "imgCaption": "",
    "aiFeedback3Points": true,
    "subQuestions": [
      {
        "id": "mj1_03_sim_q1",
        "label": "(1)",
        "prompt": "長さ4.8mの木材を80cmずつに切る。1回5分、間に2分休むとき、全部終わるまで何分かかりますか。",
        "type": "text",
        "answer": "33分（切る5回×5＋休み4回×2）",
        "answerDisplay": "33分（切る5回×5＋休み4回×2）",
        "modelAnswer": "33分（切る5回×5＋休み4回×2）",
        "rubric": [
          "模範解答：33分（切る5回×5＋休み4回×2）",
          "注意点：本数＝切る回数にしたり、最後の切り終わりにも休みを入れてしまう罠。"
        ],
        "trap": "本数＝切る回数にしたり、最後の切り終わりにも休みを入れてしまう罠。",
        "principle": "5本に切る回数は 5−1=4回、間の休みは 4−1=3回。4×4+3×3=25分。",
        "ironRule": "本数＝切る回数にしたり、最後の切り終わりにも休みを入れてしまう罠。",
        "aiFeedback3Points": true
      }
    ],
    "explanation": {
      "trap": "本数＝切る回数にしたり、最後の切り終わりにも休みを入れてしまう罠。",
      "principle": "5本に切る回数は 5−1=4回、間の休みは 4−1=3回。4×4+3×3=25分。",
      "ironRule": "ポイント：本数＝切る回数にしたり、最後の切り終わりにも休みを入れてしまう罠。",
      "related": "本問へ戻って同じ解法・注意点を確かめよう。"
    }
  },
  {
    "id": "mj1_04",
    "pairId": "mj1_04_sim",
    "isSimilar": false,
    "category": "1月特訓①",
    "subCategory": "1月特訓①",
    "source": "1月特訓①（正月特訓模試 第7回【3】(1)(2)）",
    "title": "第7回【3】(1)(2)（本問）",
    "body": "1個80円の利益の商品を10%引きで12個売ると利益240円。(1)値引き額 (2)定価",
    "imgId": null,
    "problemImgId": null,
    "problemImgIds": [],
    "imgCaption": "",
    "aiFeedback3Points": true,
    "subQuestions": [
      {
        "id": "mj1_04_q1",
        "label": "(1)",
        "prompt": "1個80円の利益の商品を10%引きで12個売ると利益240円。(1)値引き額 (2)定価",
        "type": "text",
        "answer": "(1) 60円 / (2) 600円",
        "answerDisplay": "(1) 60円 / (2) 600円",
        "modelAnswer": "(1) 60円 / (2) 600円",
        "rubric": [
          "模範解答：(1) 60円 / (2) 600円",
          "解法骨子：1個あたり利益が80→20円と60円減少＝定価の10%が60円。よって定価600円。"
        ],
        "trap": "利益の減少額を原価に対する割合と取り違える罠。",
        "principle": "1個あたり利益が80→20円と60円減少＝定価の10%が60円。よって定価600円。",
        "ironRule": "1個あたり利益が80→20円と60円減少＝定価の10%が60円。よって定価600円。",
        "aiFeedback3Points": true
      }
    ],
    "explanation": {
      "trap": "利益の減少額を原価に対する割合と取り違える罠。",
      "principle": "1個あたり利益が80→20円と60円減少＝定価の10%が60円。よって定価600円。",
      "ironRule": "ポイント：1個あたり利益が80→20円と60円減少＝定価の10%が60円。よって定価600円。",
      "related": "※ステータス：誤答・要確認（原紙・解説冊子での最終確認推奨）。"
    }
  },
  {
    "id": "mj1_04_sim",
    "pairId": "mj1_04",
    "isSimilar": true,
    "category": "1月特訓①",
    "subCategory": "1月特訓①",
    "source": "1月特訓① 類題アタック（第7回【3】(1)(2)）",
    "title": "【類題】第7回【3】(1)(2)",
    "body": "1個120円の利益の商品を15%引きで10個売ると利益300円になった。(1)1個の値引き額 (2)定価は？",
    "imgId": null,
    "problemImgId": null,
    "problemImgIds": [],
    "imgCaption": "",
    "aiFeedback3Points": true,
    "subQuestions": [
      {
        "id": "mj1_04_sim_q1",
        "label": "(1)",
        "prompt": "1個120円の利益の商品を15%引きで10個売ると利益300円になった。(1)1個の値引き額 (2)定価は？",
        "type": "text",
        "answer": "(1) 90円 / (2) 600円",
        "answerDisplay": "(1) 90円 / (2) 600円",
        "modelAnswer": "(1) 90円 / (2) 600円",
        "rubric": [
          "模範解答：(1) 90円 / (2) 600円",
          "注意点：利益の減少額を原価に対する割合と取り違える罠。"
        ],
        "trap": "利益の減少額を原価に対する割合と取り違える罠。",
        "principle": "1個あたり利益が80→20円と60円減少＝定価の10%が60円。よって定価600円。",
        "ironRule": "利益の減少額を原価に対する割合と取り違える罠。",
        "aiFeedback3Points": true
      }
    ],
    "explanation": {
      "trap": "利益の減少額を原価に対する割合と取り違える罠。",
      "principle": "1個あたり利益が80→20円と60円減少＝定価の10%が60円。よって定価600円。",
      "ironRule": "ポイント：利益の減少額を原価に対する割合と取り違える罠。",
      "related": "本問へ戻って同じ解法・注意点を確かめよう。"
    }
  },
  {
    "id": "mj1_05",
    "pairId": "mj1_05_sim",
    "isSimilar": false,
    "category": "1月特訓①",
    "subCategory": "1月特訓①",
    "source": "1月特訓①（正月特訓模試 第8回【1】(4)）",
    "title": "第8回【1】(4)（本問）",
    "body": "分数・小数の四則混合計算：1と5/6 − 2と1/3 × 0.25 − 3/4。",
    "imgId": null,
    "problemImgId": null,
    "problemImgIds": [],
    "imgCaption": "",
    "aiFeedback3Points": true,
    "subQuestions": [
      {
        "id": "mj1_05_q1",
        "label": "(1)",
        "prompt": "分数・小数の四則混合計算：1と5/6 − 2と1/3 × 0.25 − 3/4。",
        "type": "text",
        "answer": "1/2",
        "answerDisplay": "1/2",
        "modelAnswer": "1/2",
        "rubric": [
          "模範解答：1/2",
          "解法骨子：11/6 − (7/3 × 1/4) − 3/4 = 22/12 − 7/12 − 9/12 = 6/12 = 1/2。"
        ],
        "trap": "引く順と×÷の優先順位を取り違えるミス。",
        "principle": "11/6 − (7/3 × 1/4) − 3/4 = 22/12 − 7/12 − 9/12 = 6/12 = 1/2。",
        "ironRule": "11/6 − (7/3 × 1/4) − 3/4 = 22/12 − 7/12 − 9/12 = 6/12 = 1/2。",
        "aiFeedback3Points": true
      }
    ],
    "explanation": {
      "trap": "引く順と×÷の優先順位を取り違えるミス。",
      "principle": "11/6 − (7/3 × 1/4) − 3/4 = 22/12 − 7/12 − 9/12 = 6/12 = 1/2。",
      "ironRule": "ポイント：11/6 − (7/3 × 1/4) − 3/4 = 22/12 − 7/12 − 9/12 = 6/12 = 1/2。",
      "related": "※ステータス：要確認（原紙・解説冊子での最終確認推奨）。"
    }
  },
  {
    "id": "mj1_05_sim",
    "pairId": "mj1_05",
    "isSimilar": true,
    "category": "1月特訓①",
    "subCategory": "1月特訓①",
    "source": "1月特訓① 類題アタック（第8回【1】(4)）",
    "title": "【類題】第8回【1】(4)",
    "body": "1と1/2 − 2と1/4 × 0.4 − 1/5 を計算しなさい。",
    "imgId": null,
    "problemImgId": null,
    "problemImgIds": [],
    "imgCaption": "",
    "aiFeedback3Points": true,
    "subQuestions": [
      {
        "id": "mj1_05_sim_q1",
        "label": "(1)",
        "prompt": "1と1/2 − 2と1/4 × 0.4 − 1/5 を計算しなさい。",
        "type": "text",
        "answer": "2/5",
        "answerDisplay": "2/5",
        "modelAnswer": "2/5",
        "rubric": [
          "模範解答：2/5",
          "注意点：引く順と×÷の優先順位を取り違えるミス。"
        ],
        "trap": "引く順と×÷の優先順位を取り違えるミス。",
        "principle": "11/6 − (7/3 × 1/4) − 3/4 = 22/12 − 7/12 − 9/12 = 6/12 = 1/2。",
        "ironRule": "引く順と×÷の優先順位を取り違えるミス。",
        "aiFeedback3Points": true
      }
    ],
    "explanation": {
      "trap": "引く順と×÷の優先順位を取り違えるミス。",
      "principle": "11/6 − (7/3 × 1/4) − 3/4 = 22/12 − 7/12 − 9/12 = 6/12 = 1/2。",
      "ironRule": "ポイント：引く順と×÷の優先順位を取り違えるミス。",
      "related": "本問へ戻って同じ解法・注意点を確かめよう。"
    }
  },
  {
    "id": "mj1_06",
    "pairId": "mj1_06_sim",
    "isSimilar": false,
    "category": "1月特訓①",
    "subCategory": "1月特訓①",
    "source": "1月特訓①（正月特訓模試 第8回【2】(4)）",
    "title": "第8回【2】(4)（本問）",
    "body": "A8秒ごと・B6秒ごと。3時にA、4秒後にB。次に同時点灯してから20回目の時刻。",
    "imgId": null,
    "problemImgId": null,
    "problemImgIds": [],
    "imgCaption": "",
    "aiFeedback3Points": true,
    "subQuestions": [
      {
        "id": "mj1_06_q1",
        "label": "(1)",
        "prompt": "A8秒ごと・B6秒ごと。3時にA、4秒後にB。次に同時点灯してから20回目の時刻。",
        "type": "text",
        "answer": "3時7分52秒",
        "answerDisplay": "3時7分52秒",
        "modelAnswer": "3時7分52秒",
        "rubric": [
          "模範解答：3時7分52秒",
          "解法骨子：Aは0,8,16…秒、Bは4,10,16…秒で初回同時は16秒後。20回目は 16＋24×19＝472秒＝7分52秒後。"
        ],
        "trap": "初回同時点灯の1回目を数え漏らす／20回分足してしまう植木算ミス。",
        "principle": "Aは0,8,16…秒、Bは4,10,16…秒で初回同時は16秒後。20回目は 16＋24×19＝472秒＝7分52秒後。",
        "ironRule": "Aは0,8,16…秒、Bは4,10,16…秒で初回同時は16秒後。20回目は 16＋24×19＝472秒＝7分52秒後。",
        "aiFeedback3Points": true
      }
    ],
    "explanation": {
      "trap": "初回同時点灯の1回目を数え漏らす／20回分足してしまう植木算ミス。",
      "principle": "Aは0,8,16…秒、Bは4,10,16…秒で初回同時は16秒後。20回目は 16＋24×19＝472秒＝7分52秒後。",
      "ironRule": "ポイント：Aは0,8,16…秒、Bは4,10,16…秒で初回同時は16秒後。20回目は 16＋24×19＝472秒＝7分52秒後。",
      "related": "※ステータス：要確認（答案11時）（原紙・解説冊子での最終確認推奨）。"
    }
  },
  {
    "id": "mj1_06_sim",
    "pairId": "mj1_06",
    "isSimilar": true,
    "category": "1月特訓①",
    "subCategory": "1月特訓①",
    "source": "1月特訓① 類題アタック（第8回【2】(4)）",
    "title": "【類題】第8回【2】(4)",
    "body": "電球Aは6秒ごと、Bは4秒ごとに光る。12時にA、2秒後にBが光った。2回目に同時点灯するのは12時何秒後ですか。",
    "imgId": null,
    "problemImgId": null,
    "problemImgIds": [],
    "imgCaption": "",
    "aiFeedback3Points": true,
    "subQuestions": [
      {
        "id": "mj1_06_sim_q1",
        "label": "(1)",
        "prompt": "電球Aは6秒ごと、Bは4秒ごとに光る。12時にA、2秒後にBが光った。2回目に同時点灯するのは12時何秒後ですか。",
        "type": "text",
        "answer": "18秒後（初回6秒＋LCM12秒）",
        "answerDisplay": "18秒後（初回6秒＋LCM12秒）",
        "modelAnswer": "18秒後（初回6秒＋LCM12秒）",
        "rubric": [
          "模範解答：18秒後（初回6秒＋LCM12秒）",
          "注意点：初回同時点灯の1回目を数え漏らす／20回分足してしまう植木算ミス。"
        ],
        "trap": "初回同時点灯の1回目を数え漏らす／20回分足してしまう植木算ミス。",
        "principle": "Aは0,8,16…秒、Bは4,10,16…秒で初回同時は16秒後。20回目は 16＋24×19＝472秒＝7分52秒後。",
        "ironRule": "初回同時点灯の1回目を数え漏らす／20回分足してしまう植木算ミス。",
        "aiFeedback3Points": true
      }
    ],
    "explanation": {
      "trap": "初回同時点灯の1回目を数え漏らす／20回分足してしまう植木算ミス。",
      "principle": "Aは0,8,16…秒、Bは4,10,16…秒で初回同時は16秒後。20回目は 16＋24×19＝472秒＝7分52秒後。",
      "ironRule": "ポイント：初回同時点灯の1回目を数え漏らす／20回分足してしまう植木算ミス。",
      "related": "本問へ戻って同じ解法・注意点を確かめよう。"
    }
  },
  {
    "id": "mj1_07",
    "pairId": "mj1_07_sim",
    "isSimilar": false,
    "category": "1月特訓①",
    "subCategory": "1月特訓①",
    "source": "1月特訓①（正月特訓模試 第8回【7】(1)）",
    "title": "第8回【7】(1)（本問）",
    "body": "4つのおもりA,B,C,D。つり合い図（127g・95g）からA+Dを求める。",
    "imgId": null,
    "problemImgId": "mj1_r08_7_1",
    "problemImgIds": [
      "mj1_r08_7_1"
    ],
    "imgCaption": "第8回【7】(1) 問題図",
    "aiFeedback3Points": true,
    "subQuestions": [
      {
        "id": "mj1_07_q1",
        "label": "(1)",
        "prompt": "4つのおもりA,B,C,D。つり合い図（127g・95g）からA+Dを求める。",
        "type": "text",
        "answer": "74g",
        "answerDisplay": "74g",
        "modelAnswer": "74g",
        "rubric": [
          "模範解答：74g",
          "解法骨子：A+B+C=127、B+C+D=95を足すと A+D+2(B+C)=222。A+D=B+Cを代入して3(B+C)=222 → B+C=A+D=74g。"
        ],
        "trap": "3つ目のつり合い式を代入する前に個別値を決めつけようとする罠。",
        "principle": "2本の式（A+B+C=127g、B+C+D=95g）を足すと A+D+2(B+C)=222g。3つ目の式 A+D=B+C を代入すると 3×(B+C)=222g → B+C=74g なので A+D=74g。",
        "ironRule": "2本の式（A+B+C=127g、B+C+D=95g）を足すと A+D+2(B+C)=222g。3つ目の式 A+D=B+C を代入すると 3×(B+C)=222g → B+C=74g なので A+D=74g。",
        "aiFeedback3Points": true
      }
    ],
    "explanation": {
      "trap": "3つ目のつり合い式を代入する前に個別値を決めつけようとする罠。",
      "principle": "2本の式（A+B+C=127g、B+C+D=95g）を足すと A+D+2(B+C)=222g。3つ目の式 A+D=B+C を代入すると 3×(B+C)=222g → B+C=74g なので A+D=74g。",
      "ironRule": "ポイント：2本の式（A+B+C=127g、B+C+D=95g）を足すと A+D+2(B+C)=222g。3つ目の式 A+D=B+C を代入すると 3×(B+C)=222g → B+C=74g なので A+D=74g。",
      "related": "※ステータス：図（mj1_r08_7_1.svg）より検算修正済み。原紙の数値との最終照合推奨。"
    }
  },
  {
    "id": "mj1_07_sim",
    "pairId": "mj1_07",
    "isSimilar": true,
    "category": "1月特訓①",
    "subCategory": "1月特訓①",
    "source": "1月特訓① 類題アタック（第8回【7】(1)）",
    "title": "【類題】第8回【7】(1)",
    "body": "A+B+C=120g、B+C+D=90g、A+D=B+C のとき、(1)A−D (2)A+D を求めなさい。",
    "imgId": null,
    "problemImgId": null,
    "problemImgIds": [],
    "imgCaption": "",
    "aiFeedback3Points": true,
    "subQuestions": [
      {
        "id": "mj1_07_sim_q1",
        "label": "(1)",
        "prompt": "A+B+C=120g、B+C+D=90g、A+D=B+C のとき、(1)A−D (2)A+D を求めなさい。",
        "type": "text",
        "answer": "(1) 30g / (2) 要条件確認（和が等しい式で整理）",
        "answerDisplay": "(1) 30g / (2) 要条件確認（和が等しい式で整理）",
        "modelAnswer": "(1) 30g / (2) 要条件確認（和が等しい式で整理）",
        "rubric": [
          "模範解答：(1) 30g / (2) 要条件確認（和が等しい式で整理）",
          "注意点：3つ目のつり合い式を代入する前に個別値を決めつけようとする罠。"
        ],
        "trap": "3つ目のつり合い式を代入する前に個別値を決めつけようとする罠。",
        "principle": "A+B+C=120g、B+C+D=90gの差から (1)A−D＝30g。2式を足すと A+D+2(B+C)=210g、A+D=B+Cを代入して3(B+C)=210g → (2)A+D＝70g。",
        "ironRule": "3つ目のつり合い式を代入する前に個別値を決めつけようとする罠。",
        "aiFeedback3Points": true
      }
    ],
    "explanation": {
      "trap": "3つ目のつり合い式を代入する前に個別値を決めつけようとする罠。",
      "principle": "A+B+C=120g、B+C+D=90gの差から (1)A−D＝30g。2式を足すと A+D+2(B+C)=210g、A+D=B+Cを代入して3(B+C)=210g → (2)A+D＝70g。",
      "ironRule": "ポイント：A+B+C=120g、B+C+D=90gの差から (1)A−D＝30g。2式を足すと A+D+2(B+C)=210g、A+D=B+Cを代入して3(B+C)=210g → (2)A+D＝70g。",
      "related": "本問へ戻って同じ解法・注意点を確かめよう。"
    }
  },
  {
    "id": "mj1_08",
    "pairId": "mj1_08_sim",
    "isSimilar": false,
    "category": "1月特訓①",
    "subCategory": "1月特訓①",
    "source": "1月特訓①（正月特訓模試 第8回【8】(1)〜(3)）",
    "title": "第8回【8】(1)〜(3)（本問）",
    "body": "池のまわり。反対方向15分、同方向60分で追いつく。(1)速さの比 (2)りょうの1周 (3)出発点再会時の周回数",
    "imgId": null,
    "problemImgId": null,
    "problemImgIds": [],
    "imgCaption": "",
    "aiFeedback3Points": true,
    "subQuestions": [
      {
        "id": "mj1_08_q1",
        "label": "(1)",
        "prompt": "池のまわり。反対方向15分、同方向60分で追いつく。(1)速さの比 (2)りょうの1周 (3)出発点再会時の周回数",
        "type": "text",
        "answer": "(1) 5:3 / (2) 24分 / (3) 5周",
        "answerDisplay": "(1) 5:3 / (2) 24分 / (3) 5周",
        "modelAnswer": "(1) 5:3 / (2) 24分 / (3) 5周",
        "rubric": [
          "模範解答：(1) 5:3 / (2) 24分 / (3) 5周",
          "解法骨子：1周÷15=和、1周÷60=差。和:差=4:1より速さの比=(4+1):(4-1)=5:3。"
        ],
        "trap": "和と差の比をそのまま2人の速さの比と答えてしまう罠。",
        "principle": "1周÷15=和、1周÷60=差。和:差=4:1より速さの比=(4+1):(4-1)=5:3。",
        "ironRule": "1周÷15=和、1周÷60=差。和:差=4:1より速さの比=(4+1):(4-1)=5:3。",
        "aiFeedback3Points": true
      }
    ],
    "explanation": {
      "trap": "和と差の比をそのまま2人の速さの比と答えてしまう罠。",
      "principle": "1周÷15=和、1周÷60=差。和:差=4:1より速さの比=(4+1):(4-1)=5:3。",
      "ironRule": "ポイント：1周÷15=和、1周÷60=差。和:差=4:1より速さの比=(4+1):(4-1)=5:3。",
      "related": "同じ狙い・落とし穴の類題にも続けて挑戦しよう。"
    }
  },
  {
    "id": "mj1_08_sim",
    "pairId": "mj1_08",
    "isSimilar": true,
    "category": "1月特訓①",
    "subCategory": "1月特訓①",
    "source": "1月特訓① 類題アタック（第8回【8】(1)〜(3)）",
    "title": "【類題】第8回【8】(1)〜(3)",
    "body": "池のまわり。反対方向10分、同方向50分で追いつくとき、2人の速さの比を求めなさい。",
    "imgId": null,
    "problemImgId": null,
    "problemImgIds": [],
    "imgCaption": "",
    "aiFeedback3Points": true,
    "subQuestions": [
      {
        "id": "mj1_08_sim_q1",
        "label": "(1)",
        "prompt": "池のまわり。反対方向10分、同方向50分で追いつくとき、2人の速さの比を求めなさい。",
        "type": "text",
        "answer": "3:2（和:差=5:1 → 6:4=3:2）",
        "answerDisplay": "3:2（和:差=5:1 → 6:4=3:2）",
        "modelAnswer": "3:2（和:差=5:1 → 6:4=3:2）",
        "rubric": [
          "模範解答：3:2（和:差=5:1 → 6:4=3:2）",
          "注意点：和と差の比をそのまま2人の速さの比と答えてしまう罠。"
        ],
        "trap": "和と差の比をそのまま2人の速さの比と答えてしまう罠。",
        "principle": "1周÷15=和、1周÷60=差。和:差=4:1より速さの比=(4+1):(4-1)=5:3。",
        "ironRule": "和と差の比をそのまま2人の速さの比と答えてしまう罠。",
        "aiFeedback3Points": true
      }
    ],
    "explanation": {
      "trap": "和と差の比をそのまま2人の速さの比と答えてしまう罠。",
      "principle": "1周÷15=和、1周÷60=差。和:差=4:1より速さの比=(4+1):(4-1)=5:3。",
      "ironRule": "ポイント：和と差の比をそのまま2人の速さの比と答えてしまう罠。",
      "related": "本問へ戻って同じ解法・注意点を確かめよう。"
    }
  },
  {
    "id": "mj1_09",
    "pairId": "mj1_09_sim",
    "isSimilar": false,
    "category": "1月特訓①",
    "subCategory": "1月特訓①",
    "source": "1月特訓①（正月特訓模試 第9回【3】(5)）",
    "title": "第9回【3】(5)（本問）",
    "body": "A,B,Cの3本のくいが池に立つ。水上部分はAの1/3、Bの1/2、Cの5/9。合計6.9mのとき池の深さは？",
    "imgId": null,
    "problemImgId": "mj1_r09_3_5",
    "problemImgIds": [
      "mj1_r09_3_5"
    ],
    "imgCaption": "第9回【3】(5) 問題図",
    "aiFeedback3Points": true,
    "subQuestions": [
      {
        "id": "mj1_09_q1",
        "label": "(1)",
        "prompt": "A,B,Cの3本のくいが池に立つ。水上部分はAの1/3、Bの1/2、Cの5/9。合計6.9mのとき池の深さは？",
        "type": "text",
        "answer": "原紙で再検算推奨",
        "answerDisplay": "原紙で再検算推奨",
        "modelAnswer": "原紙で再検算推奨",
        "rubric": [
          "模範解答：原紙で再検算推奨",
          "解法骨子：水面下の長さ（A×2/3＝B×1/2＝C×4/9）が等しいことから比を揃えて合計6.9mで割る。"
        ],
        "trap": "水上部分の割合で比を揃えてしまう（等しいのは水面下！）罠。",
        "principle": "水面下の長さ（A×2/3＝B×1/2＝C×4/9）が等しいことから比を揃えて合計6.9mで割る。",
        "ironRule": "水面下の長さ（A×2/3＝B×1/2＝C×4/9）が等しいことから比を揃えて合計6.9mで割る。",
        "aiFeedback3Points": true
      }
    ],
    "explanation": {
      "trap": "水上部分の割合で比を揃えてしまう（等しいのは水面下！）罠。",
      "principle": "水面下の長さ（A×2/3＝B×1/2＝C×4/9）が等しいことから比を揃えて合計6.9mで割る。",
      "ironRule": "ポイント：水面下の長さ（A×2/3＝B×1/2＝C×4/9）が等しいことから比を揃えて合計6.9mで割る。",
      "related": "※ステータス：誤答（答案3m・バツ）（原紙・解説冊子での最終確認推奨）。"
    }
  },
  {
    "id": "mj1_09_sim",
    "pairId": "mj1_09",
    "isSimilar": true,
    "category": "1月特訓①",
    "subCategory": "1月特訓①",
    "source": "1月特訓① 類題アタック（第9回【3】(5)）",
    "title": "【類題】第9回【3】(5)",
    "body": "2本のくいA,Bが池に立つ。水上はAの1/4、Bの2/5。合計4.2mのとき、池の深さは何mですか。",
    "imgId": null,
    "problemImgId": null,
    "problemImgIds": [],
    "imgCaption": "",
    "aiFeedback3Points": true,
    "subQuestions": [
      {
        "id": "mj1_09_sim_q1",
        "label": "(1)",
        "prompt": "2本のくいA,Bが池に立つ。水上はAの1/4、Bの2/5。合計4.2mのとき、池の深さは何mですか。",
        "type": "text",
        "answer": "1.8 m（水面下3/4=3/5 → A:B=4:5）",
        "answerDisplay": "1.8 m（水面下3/4=3/5 → A:B=4:5）",
        "modelAnswer": "1.8 m（水面下3/4=3/5 → A:B=4:5）",
        "rubric": [
          "模範解答：1.8 m（水面下3/4=3/5 → A:B=4:5）",
          "注意点：水上部分の割合で比を揃えてしまう（等しいのは水面下！）罠。"
        ],
        "trap": "水上部分の割合で比を揃えてしまう（等しいのは水面下！）罠。",
        "principle": "水面下の長さ（A×2/3＝B×1/2＝C×4/9）が等しいことから比を揃えて合計6.9mで割る。",
        "ironRule": "水上部分の割合で比を揃えてしまう（等しいのは水面下！）罠。",
        "aiFeedback3Points": true
      }
    ],
    "explanation": {
      "trap": "水上部分の割合で比を揃えてしまう（等しいのは水面下！）罠。",
      "principle": "水面下の長さ（A×2/3＝B×1/2＝C×4/9）が等しいことから比を揃えて合計6.9mで割る。",
      "ironRule": "ポイント：水上部分の割合で比を揃えてしまう（等しいのは水面下！）罠。",
      "related": "本問へ戻って同じ解法・注意点を確かめよう。"
    }
  },
  {
    "id": "mj1_10",
    "pairId": "mj1_10_sim",
    "isSimilar": false,
    "category": "1月特訓①",
    "subCategory": "1月特訓①",
    "source": "1月特訓①（正月特訓模試 第9回【4】(1)）",
    "title": "第9回【4】(1)（本問）",
    "body": "1辺1cmの積み木27個を重ねた立体の表面積。",
    "imgId": null,
    "problemImgId": "mj1_r09_4_1",
    "problemImgIds": [
      "mj1_r09_4_1"
    ],
    "imgCaption": "第9回【4】(1) 問題図",
    "aiFeedback3Points": true,
    "subQuestions": [
      {
        "id": "mj1_10_q1",
        "label": "(1)",
        "prompt": "1辺1cmの積み木27個を重ねた立体の表面積。",
        "type": "text",
        "answer": "70 cm²",
        "answerDisplay": "70 cm²",
        "modelAnswer": "70 cm²",
        "rubric": [
          "模範解答：70 cm²",
          "解法骨子：上下・前後・左右の6方向からの投影図の面積を合計し、くぼみ面を足す。"
        ],
        "trap": "見えている段だけ数えて底面・裏側・くぼみ面を数え落とす罠。",
        "principle": "上下・前後・左右の6方向から見た投影図の面積を合計し、外から見えない「くぼみ・内側の面」がある場合はその面数ぶんを足し加える。",
        "ironRule": "上下・前後・左右の6方向からの投影図の面積を合計し、くぼみ面を足す。",
        "aiFeedback3Points": true
      }
    ],
    "explanation": {
      "trap": "見えている段だけ数えて底面・裏側・くぼみ面を数え落とす罠。",
      "principle": "上下・前後・左右の6方向から見た投影図の面積を合計し、外から見えない「くぼみ・内側の面」がある場合はその面数ぶんを足し加える。",
      "ironRule": "ポイント：上下・前後・左右の6方向から見た投影図の面積を合計し、外から見えない「くぼみ・内側の面」がある場合はその面数ぶんを足し加える。",
      "related": "※必要条件（総数27・表面積70）に矛盾なし。手前から見えない奥内部の別配置可能性は未確定。"
    }
  },
  {
    "id": "mj1_10_sim",
    "pairId": "mj1_10",
    "isSimilar": true,
    "category": "1月特訓①",
    "subCategory": "1月特訓①",
    "source": "1月特訓① 類題アタック（第9回【4】(1)）",
    "title": "【類題】第9回【4】(1)",
    "body": "1辺1cmの積み木を並べて2段にした立体（下段3×3、上段中央に1個）の表面積は？",
    "imgId": null,
    "problemImgId": null,
    "problemImgIds": [],
    "imgCaption": "",
    "aiFeedback3Points": true,
    "subQuestions": [
      {
        "id": "mj1_10_sim_q1",
        "label": "(1)",
        "prompt": "1辺1cmの積み木を並べて2段にした立体（下段3×3、上段中央に1個）の表面積は？",
        "type": "text",
        "answer": "34 cm²（下段30＋上段側面4）",
        "answerDisplay": "34 cm²（下段30＋上段側面4）",
        "modelAnswer": "34 cm²（下段30＋上段側面4）",
        "rubric": [
          "模範解答：34 cm²（下段30＋上段側面4）",
          "注意点：見えている段だけ数えて底面・裏側・くぼみ面を数え落とす罠。"
        ],
        "trap": "見えている段だけ数えて底面・裏側・くぼみ面を数え落とす罠。",
        "principle": "下段3×3の直方体の表面積（上下9×2＋側面3×4＝30）に、上段中央に1個乗せて新しく見える側面積4を足して 30＋4＝34cm²。",
        "ironRule": "見えている段だけ数えて底面・裏側・くぼみ面を数え落とす罠。",
        "aiFeedback3Points": true
      }
    ],
    "explanation": {
      "trap": "見えている段だけ数えて底面・裏側・くぼみ面を数え落とす罠。",
      "principle": "下段3×3の直方体の表面積（上下9×2＋側面3×4＝30）に、上段中央に1個乗せて新しく見える側面積4を足して 30＋4＝34cm²。",
      "ironRule": "ポイント：下段3×3の直方体の表面積（上下9×2＋側面3×4＝30）に、上段中央に1個乗せて新しく見える側面積4を足して 30＋4＝34cm²。",
      "related": "本問へ戻って同じ解法・注意点を確かめよう。"
    }
  },
  {
    "id": "mj1_11",
    "pairId": "mj1_11_sim",
    "isSimilar": false,
    "category": "1月特訓①",
    "subCategory": "1月特訓①",
    "source": "1月特訓①（正月特訓模試 第10回【1】(2)）",
    "title": "第10回【1】(2)（本問）",
    "body": "計算問題（答案 9/45 にマルが付いている）。",
    "imgId": null,
    "problemImgId": null,
    "problemImgIds": [],
    "imgCaption": "",
    "aiFeedback3Points": true,
    "subQuestions": [
      {
        "id": "mj1_11_q1",
        "label": "(1)",
        "prompt": "計算問題（答案 9/45 にマルが付いている）。",
        "type": "text",
        "answer": "1/5（既約分数に約分）",
        "answerDisplay": "1/5（既約分数に約分）",
        "modelAnswer": "1/5（既約分数に約分）",
        "rubric": [
          "模範解答：1/5（既約分数に約分）",
          "解法骨子：計算後は必ず最大公約数で約分しきる。"
        ],
        "trap": "約分できる分数（9/45等）のまま解答欄に書いてしまう減点ミス。",
        "principle": "分数の答えは必ず分子と分母の最大公約数で割り切る。9/45 は9で割れるので既約分数の 1/5 まで約分して完了とする。",
        "ironRule": "計算後は必ず最大公約数で約分しきる。",
        "aiFeedback3Points": true
      }
    ],
    "explanation": {
      "trap": "約分できる分数（9/45等）のまま解答欄に書いてしまう減点ミス。",
      "principle": "分数の答えは必ず分子と分母の最大公約数で割り切る。9/45 は9で割れるので既約分数の 1/5 まで約分して完了とする。",
      "ironRule": "ポイント：分数の答えは必ず分子と分母の最大公約数で割り切る。9/45 は9で割れるので既約分数の 1/5 まで約分して完了とする。",
      "related": "※ステータス：要確認（未約分）（原紙・解説冊子での最終確認推奨）。"
    }
  },
  {
    "id": "mj1_11_sim",
    "pairId": "mj1_11",
    "isSimilar": true,
    "category": "1月特訓①",
    "subCategory": "1月特訓①",
    "source": "1月特訓① 類題アタック（第10回【1】(2)）",
    "title": "【類題】第10回【1】(2)",
    "body": "(2.4 − 1.2 × 0.5) ÷ 0.9 を既約分数で答えなさい。",
    "imgId": null,
    "problemImgId": null,
    "problemImgIds": [],
    "imgCaption": "",
    "aiFeedback3Points": true,
    "subQuestions": [
      {
        "id": "mj1_11_sim_q1",
        "label": "(1)",
        "prompt": "(2.4 − 1.2 × 0.5) ÷ 0.9 を既約分数で答えなさい。",
        "type": "text",
        "answer": "2",
        "answerDisplay": "2",
        "modelAnswer": "2",
        "rubric": [
          "模範解答：2",
          "注意点：約分できる分数（9/45等）のまま解答欄に書いてしまう減点ミス。"
        ],
        "trap": "約分できる分数（9/45等）のまま解答欄に書いてしまう減点ミス。",
        "principle": "(2.4−0.6)÷0.9＝1.8÷0.9＝2（分数で書けば18/9→約分して2）。小数・分数が混ざったら計算途中で分数にそろえて約分する。",
        "ironRule": "約分できる分数（9/45等）のまま解答欄に書いてしまう減点ミス。",
        "aiFeedback3Points": true
      }
    ],
    "explanation": {
      "trap": "約分できる分数（9/45等）のまま解答欄に書いてしまう減点ミス。",
      "principle": "(2.4−0.6)÷0.9＝1.8÷0.9＝2（分数で書けば18/9→約分して2）。小数・分数が混ざったら計算途中で分数にそろえて約分する。",
      "ironRule": "ポイント：(2.4−0.6)÷0.9＝1.8÷0.9＝2（分数で書けば18/9→約分して2）。小数・分数が混ざったら計算途中で分数にそろえて約分する。",
      "related": "本問へ戻って同じ解法・注意点を確かめよう。"
    }
  },
  {
    "id": "mj1_12",
    "pairId": "mj1_12_sim",
    "isSimilar": false,
    "category": "1月特訓①",
    "subCategory": "1月特訓①",
    "source": "1月特訓①（正月特訓模試 第10回【2】(3)）",
    "title": "第10回【2】(3)（本問）",
    "body": "7時23分の長針と短針の間の小さい方の角。",
    "imgId": null,
    "problemImgId": null,
    "problemImgIds": [],
    "imgCaption": "",
    "aiFeedback3Points": true,
    "subQuestions": [
      {
        "id": "mj1_12_q1",
        "label": "(1)",
        "prompt": "7時23分の長針と短針の間の小さい方の角。",
        "type": "text",
        "answer": "83.5°",
        "answerDisplay": "83.5°",
        "modelAnswer": "83.5°",
        "rubric": [
          "模範解答：83.5°",
          "解法骨子：7時ちょうどは210°。23分で差が (6−0.5)×23=126.5°縮まるので 210−126.5=83.5°。"
        ],
        "trap": "360°から引いて大きい方の角（335°等）を答えてしまう／短針の進みを忘れる罠。",
        "principle": "7時ちょうどは210°。23分で差が (6−0.5)×23=126.5°縮まるので 210−126.5=83.5°。",
        "ironRule": "7時ちょうどは210°。23分で差が (6−0.5)×23=126.5°縮まるので 210−126.5=83.5°。",
        "aiFeedback3Points": true
      }
    ],
    "explanation": {
      "trap": "360°から引いて大きい方の角（335°等）を答えてしまう／短針の進みを忘れる罠。",
      "principle": "7時ちょうどは210°。23分で差が (6−0.5)×23=126.5°縮まるので 210−126.5=83.5°。",
      "ironRule": "ポイント：7時ちょうどは210°。23分で差が (6−0.5)×23=126.5°縮まるので 210−126.5=83.5°。",
      "related": "同じ狙い・落とし穴の類題にも続けて挑戦しよう。"
    }
  },
  {
    "id": "mj1_12_sim",
    "pairId": "mj1_12",
    "isSimilar": true,
    "category": "1月特訓①",
    "subCategory": "1月特訓①",
    "source": "1月特訓① 類題アタック（第10回【2】(3)）",
    "title": "【類題】第10回【2】(3)",
    "body": "4時16分の長針と短針の間の小さい方の角は何度ですか。",
    "imgId": null,
    "problemImgId": null,
    "problemImgIds": [],
    "imgCaption": "",
    "aiFeedback3Points": true,
    "subQuestions": [
      {
        "id": "mj1_12_sim_q1",
        "label": "(1)",
        "prompt": "4時16分の長針と短針の間の小さい方の角は何度ですか。",
        "type": "text",
        "answer": "32°（120° − 5.5°×16）",
        "answerDisplay": "32°（120° − 5.5°×16）",
        "modelAnswer": "32°（120° − 5.5°×16）",
        "rubric": [
          "模範解答：32°（120° − 5.5°×16）",
          "注意点：360°から引いて大きい方の角（335°等）を答えてしまう／短針の進みを忘れる罠。"
        ],
        "trap": "360°から引いて大きい方の角（335°等）を答えてしまう／短針の進みを忘れる罠。",
        "principle": "7時ちょうどは210°。23分で差が (6−0.5)×23=126.5°縮まるので 210−126.5=83.5°。",
        "ironRule": "360°から引いて大きい方の角（335°等）を答えてしまう／短針の進みを忘れる罠。",
        "aiFeedback3Points": true
      }
    ],
    "explanation": {
      "trap": "360°から引いて大きい方の角（335°等）を答えてしまう／短針の進みを忘れる罠。",
      "principle": "7時ちょうどは210°。23分で差が (6−0.5)×23=126.5°縮まるので 210−126.5=83.5°。",
      "ironRule": "ポイント：360°から引いて大きい方の角（335°等）を答えてしまう／短針の進みを忘れる罠。",
      "related": "本問へ戻って同じ解法・注意点を確かめよう。"
    }
  },
  {
    "id": "mj1_13",
    "pairId": "mj1_13_sim",
    "isSimilar": false,
    "category": "1月特訓①",
    "subCategory": "1月特訓①",
    "source": "1月特訓①（正月特訓模試 第10回【3】(1)）",
    "title": "第10回【3】(1)（本問）",
    "body": "30人の算数・国語のヒストグラムの特徴を選ぶ記号問題。",
    "imgId": null,
    "problemImgId": "mj1_r10_3_1",
    "problemImgIds": [
      "mj1_r10_3_1"
    ],
    "imgCaption": "第10回【3】(1) 問題図",
    "aiFeedback3Points": true,
    "subQuestions": [
      {
        "id": "mj1_13_q1",
        "label": "(1)",
        "prompt": "30人の算数・国語のヒストグラムの特徴を選ぶ記号問題。",
        "type": "text",
        "answer": "ウ",
        "answerDisplay": "ウ",
        "modelAnswer": "ウ",
        "rubric": [
          "模範解答：ウ",
          "解法骨子：各階級の人数と「○○点以上△△点未満」の最高階級を読み取る。"
        ],
        "trap": "上位の階級の人数が0人であることを見落とす読み取りミス。",
        "principle": "ヒストグラムの各階級バーの高さ（人数）を順に読み、「○○点以上△△点未満」の上位階級に0人が混ざっていないかを確認して最高階級を特定する。",
        "ironRule": "各階級の人数と「○○点以上△△点未満」の最高階級を読み取る。",
        "aiFeedback3Points": true
      }
    ],
    "explanation": {
      "trap": "上位の階級の人数が0人であることを見落とす読み取りミス。",
      "principle": "ヒストグラムの各階級バーの高さ（人数）を順に読み、「○○点以上△△点未満」の上位階級に0人が混ざっていないかを確認して最高階級を特定する。",
      "ironRule": "ポイント：ヒストグラムの各階級バーの高さ（人数）を順に読み、「○○点以上△△点未満」の上位階級に0人が混ざっていないかを確認して最高階級を特定する。",
      "related": "※ステータス：要確認（原紙のヒストグラムと記号選択肢の最終照合推奨）。"
    }
  },
  {
    "id": "mj1_13_sim",
    "pairId": "mj1_13",
    "isSimilar": true,
    "category": "1月特訓①",
    "subCategory": "1月特訓①",
    "source": "1月特訓① 類題アタック（第10回【3】(1)）",
    "title": "【類題】第10回【3】(1)",
    "body": "ヒストグラムで「80点以上90点未満」に2人、「90点以上100点未満」が0人のとき、最高点の階級は？",
    "imgId": null,
    "problemImgId": null,
    "problemImgIds": [],
    "imgCaption": "",
    "aiFeedback3Points": true,
    "subQuestions": [
      {
        "id": "mj1_13_sim_q1",
        "label": "(1)",
        "prompt": "ヒストグラムで「80点以上90点未満」に2人、「90点以上100点未満」が0人のとき、最高点の階級は？",
        "type": "text",
        "answer": "80点台（80点以上90点未満）",
        "answerDisplay": "80点台（80点以上90点未満）",
        "modelAnswer": "80点台（80点以上90点未満）",
        "rubric": [
          "模範解答：80点台（80点以上90点未満）",
          "注意点：上位の階級の人数が0人であることを見落とす読み取りミス。"
        ],
        "trap": "上位の階級の人数が0人であることを見落とす読み取りミス。",
        "principle": "「90点以上100点未満」が0人なので最高点の人がいる階級は1つ下の「80点以上90点未満」。0人の階級を見落とさないのがポイント。",
        "ironRule": "上位の階級の人数が0人であることを見落とす読み取りミス。",
        "aiFeedback3Points": true
      }
    ],
    "explanation": {
      "trap": "上位の階級の人数が0人であることを見落とす読み取りミス。",
      "principle": "「90点以上100点未満」が0人なので最高点の人がいる階級は1つ下の「80点以上90点未満」。0人の階級を見落とさないのがポイント。",
      "ironRule": "ポイント：「90点以上100点未満」が0人なので最高点の人がいる階級は1つ下の「80点以上90点未満」。0人の階級を見落とさないのがポイント。",
      "related": "本問へ戻って同じ解法・注意点を確かめよう。"
    }
  },
  {
    "id": "mj1_14",
    "pairId": "mj1_14_sim",
    "isSimilar": false,
    "category": "1月特訓①",
    "subCategory": "1月特訓①",
    "source": "1月特訓①（正月特訓模試 第10回【3】(5)）",
    "title": "第10回【3】(5)（本問）",
    "body": "Aだけ12日、Bだけ20日、Cだけ30日の仕事。3人同時なら何日？",
    "imgId": null,
    "problemImgId": null,
    "problemImgIds": [],
    "imgCaption": "",
    "aiFeedback3Points": true,
    "subQuestions": [
      {
        "id": "mj1_14_q1",
        "label": "(1)",
        "prompt": "Aだけ12日、Bだけ20日、Cだけ30日の仕事。3人同時なら何日？",
        "type": "text",
        "answer": "6日",
        "answerDisplay": "6日",
        "modelAnswer": "6日",
        "rubric": [
          "模範解答：6日",
          "解法骨子：全体の仕事をLCM=60とすると1日あたり 5+3+2=10。60÷10=6日。"
        ],
        "trap": "日数を平均して答えてしまう（仕事算は1日分の速さで足す！）罠。",
        "principle": "全体の仕事をLCM=60とすると1日あたり 5+3+2=10。60÷10=6日。",
        "ironRule": "全体の仕事をLCM=60とすると1日あたり 5+3+2=10。60÷10=6日。",
        "aiFeedback3Points": true
      }
    ],
    "explanation": {
      "trap": "日数を平均して答えてしまう（仕事算は1日分の速さで足す！）罠。",
      "principle": "全体の仕事をLCM=60とすると1日あたり 5+3+2=10。60÷10=6日。",
      "ironRule": "ポイント：全体の仕事をLCM=60とすると1日あたり 5+3+2=10。60÷10=6日。",
      "related": "同じ狙い・落とし穴の類題にも続けて挑戦しよう。"
    }
  },
  {
    "id": "mj1_14_sim",
    "pairId": "mj1_14",
    "isSimilar": true,
    "category": "1月特訓①",
    "subCategory": "1月特訓①",
    "source": "1月特訓① 類題アタック（第10回【3】(5)）",
    "title": "【類題】第10回【3】(5)",
    "body": "Aだけ10日、Bだけ15日、Cだけ30日かかる仕事を3人同時で始めると何日で終わりますか。",
    "imgId": null,
    "problemImgId": null,
    "problemImgIds": [],
    "imgCaption": "",
    "aiFeedback3Points": true,
    "subQuestions": [
      {
        "id": "mj1_14_sim_q1",
        "label": "(1)",
        "prompt": "Aだけ10日、Bだけ15日、Cだけ30日かかる仕事を3人同時で始めると何日で終わりますか。",
        "type": "text",
        "answer": "5日（6+4+2=12、60÷12=5）",
        "answerDisplay": "5日（6+4+2=12、60÷12=5）",
        "modelAnswer": "5日（6+4+2=12、60÷12=5）",
        "rubric": [
          "模範解答：5日（6+4+2=12、60÷12=5）",
          "注意点：日数を平均して答えてしまう（仕事算は1日分の速さで足す！）罠。"
        ],
        "trap": "日数を平均して答えてしまう（仕事算は1日分の速さで足す！）罠。",
        "principle": "全体の仕事をLCM=60とすると1日あたり 5+3+2=10。60÷10=6日。",
        "ironRule": "日数を平均して答えてしまう（仕事算は1日分の速さで足す！）罠。",
        "aiFeedback3Points": true
      }
    ],
    "explanation": {
      "trap": "日数を平均して答えてしまう（仕事算は1日分の速さで足す！）罠。",
      "principle": "全体の仕事をLCM=60とすると1日あたり 5+3+2=10。60÷10=6日。",
      "ironRule": "ポイント：日数を平均して答えてしまう（仕事算は1日分の速さで足す！）罠。",
      "related": "本問へ戻って同じ解法・注意点を確かめよう。"
    }
  },
  {
    "id": "mj1_15",
    "pairId": "mj1_15_sim",
    "isSimilar": false,
    "category": "1月特訓①",
    "subCategory": "1月特訓①",
    "source": "1月特訓①（正月特訓模試 第10回【6】）",
    "title": "第10回【6】（本問）",
    "body": "上り3km/h、下り6km/h。行き1時間54分、帰り1時間42分。BC間は何kmか。",
    "imgId": null,
    "problemImgId": null,
    "problemImgIds": [],
    "imgCaption": "",
    "aiFeedback3Points": true,
    "subQuestions": [
      {
        "id": "mj1_15_q1",
        "label": "(1)",
        "prompt": "上り3km/h、下り6km/h。行き1時間54分、帰り1時間42分。BC間は何kmか。",
        "type": "text",
        "answer": "5.7 km（答案欄の小数点確認済み・BC間条件は解説冊子で最終照合推奨）",
        "answerDisplay": "5.7 km（答案欄の小数点確認済み・BC間条件は解説冊子で最終照合推奨）",
        "modelAnswer": "5.7 km（答案欄の小数点確認済み・BC間条件は解説冊子で最終照合推奨）",
        "rubric": [
          "模範解答：5.7 km（答案欄の小数点確認済み・BC間条件は解説冊子で最終照合推奨）",
          "解法骨子：行き帰りの時間差12分が上り・下りの距離差にあたる。"
        ],
        "trap": "単位変換（分→時間）ミスや小数点抜け（5.7→57）。",
        "principle": "行き帰りの所要時間の差（1時間54分−1時間42分＝12分）が、同じ距離を上り（3km/h）と下り（6km/h）で進んだときの時間差にあたる。",
        "ironRule": "行き帰りの時間差12分が上り・下りの距離差にあたる。",
        "aiFeedback3Points": true
      }
    ],
    "explanation": {
      "trap": "単位変換（分→時間）ミスや小数点抜け（5.7→57）。",
      "principle": "行き帰りの所要時間の差（1時間54分−1時間42分＝12分）が、同じ距離を上り（3km/h）と下り（6km/h）で進んだときの時間差にあたる。",
      "ironRule": "ポイント：行き帰りの所要時間の差（1時間54分−1時間42分＝12分）が、同じ距離を上り（3km/h）と下り（6km/h）で進んだときの時間差にあたる。",
      "related": "※ステータス：要確認（57 vs 5.7）（原紙・解説冊子での最終確認推奨）。"
    }
  },
  {
    "id": "mj1_15_sim",
    "pairId": "mj1_15",
    "isSimilar": true,
    "category": "1月特訓①",
    "subCategory": "1月特訓①",
    "source": "1月特訓① 類題アタック（第10回【6】）",
    "title": "【類題】第10回【6】",
    "body": "上り4km/h、下り6km/h。行きは帰りより15分長くかかったとき、上りと下りの距離の差は何kmか。",
    "imgId": null,
    "problemImgId": null,
    "problemImgIds": [],
    "imgCaption": "",
    "aiFeedback3Points": true,
    "subQuestions": [
      {
        "id": "mj1_15_sim_q1",
        "label": "(1)",
        "prompt": "上り4km/h、下り6km/h。行きは帰りより15分長くかかったとき、上りと下りの距離の差は何kmか。",
        "type": "text",
        "answer": "3 km（15分=1/4h、1kmあたり差1/12h）",
        "answerDisplay": "3 km（15分=1/4h、1kmあたり差1/12h）",
        "modelAnswer": "3 km（15分=1/4h、1kmあたり差1/12h）",
        "rubric": [
          "模範解答：3 km（15分=1/4h、1kmあたり差1/12h）",
          "注意点：単位変換（分→時間）ミスや小数点抜け（5.7→57）。"
        ],
        "trap": "単位変換（分→時間）ミスや小数点抜け（5.7→57）。",
        "principle": "1kmあたりの時間は上り15分・下り10分で差は5分/km。時間差15分÷5分＝3kmと、距離1kmあたりの時間差で割ると速い。",
        "ironRule": "単位変換（分→時間）ミスや小数点抜け（5.7→57）。",
        "aiFeedback3Points": true
      }
    ],
    "explanation": {
      "trap": "単位変換（分→時間）ミスや小数点抜け（5.7→57）。",
      "principle": "1kmあたりの時間は上り15分・下り10分で差は5分/km。時間差15分÷5分＝3kmと、距離1kmあたりの時間差で割ると速い。",
      "ironRule": "ポイント：1kmあたりの時間は上り15分・下り10分で差は5分/km。時間差15分÷5分＝3kmと、距離1kmあたりの時間差で割ると速い。",
      "related": "本問へ戻って同じ解法・注意点を確かめよう。"
    }
  },
  {
    "id": "mj1_16",
    "pairId": "mj1_16_sim",
    "isSimilar": false,
    "category": "1月特訓①",
    "subCategory": "1月特訓①",
    "source": "1月特訓①（正月特訓模試 第11回【2】(5)）",
    "title": "第11回【2】(5)（本問）",
    "body": "5で割ると3余り、7で割ると4余る数のうち200に最も近い数。",
    "imgId": null,
    "problemImgId": null,
    "problemImgIds": [],
    "imgCaption": "",
    "aiFeedback3Points": true,
    "subQuestions": [
      {
        "id": "mj1_16_q1",
        "label": "(1)",
        "prompt": "5で割ると3余り、7で割ると4余る数のうち200に最も近い数。",
        "type": "text",
        "answer": "193",
        "answerDisplay": "193",
        "modelAnswer": "193",
        "rubric": [
          "模範解答：193",
          "解法骨子：最小の共通数は18。周期35（LCM）で 35×5＋18＝193（次候補228より近い）。"
        ],
        "trap": "候補が193と228の両側にあるとき、200との差（7 vs 28）を比較し忘れる罠。",
        "principle": "最小の共通数は18。周期35（LCM）で 35×5＋18＝193（次候補228より近い）。",
        "ironRule": "最小の共通数は18。周期35（LCM）で 35×5＋18＝193（次候補228より近い）。",
        "aiFeedback3Points": true
      }
    ],
    "explanation": {
      "trap": "候補が193と228の両側にあるとき、200との差（7 vs 28）を比較し忘れる罠。",
      "principle": "最小の共通数は18。周期35（LCM）で 35×5＋18＝193（次候補228より近い）。",
      "ironRule": "ポイント：最小の共通数は18。周期35（LCM）で 35×5＋18＝193（次候補228より近い）。",
      "related": "同じ狙い・落とし穴の類題にも続けて挑戦しよう。"
    }
  },
  {
    "id": "mj1_16_sim",
    "pairId": "mj1_16",
    "isSimilar": true,
    "category": "1月特訓①",
    "subCategory": "1月特訓①",
    "source": "1月特訓① 類題アタック（第11回【2】(5)）",
    "title": "【類題】第11回【2】(5)",
    "body": "5で割ると3余り、7で割ると5余る数のうち、200に最も近い数はいくつですか。",
    "imgId": null,
    "problemImgId": null,
    "problemImgIds": [],
    "imgCaption": "",
    "aiFeedback3Points": true,
    "subQuestions": [
      {
        "id": "mj1_16_sim_q1",
        "label": "(1)",
        "prompt": "5で割ると3余り、7で割ると5余る数のうち、200に最も近い数はいくつですか。",
        "type": "text",
        "answer": "208（35の倍数−2：173と208）",
        "answerDisplay": "208（35の倍数−2：173と208）",
        "modelAnswer": "208（35の倍数−2：173と208）",
        "rubric": [
          "模範解答：208（35の倍数−2：173と208）",
          "注意点：候補が173と208の両側にあるとき、200との差（27 vs 8）を比較し忘れる罠。"
        ],
        "trap": "候補が193と228の両側にあるとき、200との差（7 vs 28）を比較し忘れる罠。",
        "principle": "最小の共通数は18。周期35（LCM）で 35×5＋18＝193（次候補228より近い）。",
        "ironRule": "候補が173と208の両側にあるとき、200との差（27 vs 8）を比較し忘れる罠。",
        "aiFeedback3Points": true
      }
    ],
    "explanation": {
      "trap": "候補が193と228の両側にあるとき、200との差（7 vs 28）を比較し忘れる罠。",
      "principle": "最小の共通数は18。周期35（LCM）で 35×5＋18＝193（次候補228より近い）。",
      "ironRule": "ポイント：候補が173と208の両側にあるとき、200との差（27 vs 8）を比較し忘れる罠。",
      "related": "本問へ戻って同じ解法・注意点を確かめよう。"
    }
  },
  {
    "id": "mj1_17",
    "pairId": "mj1_17_sim",
    "isSimilar": false,
    "category": "1月特訓①",
    "subCategory": "1月特訓①",
    "source": "1月特訓①（正月特訓模試 第11回【3】(2)）",
    "title": "第11回【3】(2)（本問）",
    "body": "一定割合で温度を上げ下げする装置。グラフの点Aの温度。",
    "imgId": null,
    "problemImgId": "mj1_r11_3_2",
    "problemImgIds": [
      "mj1_r11_3_2"
    ],
    "imgCaption": "第11回【3】(2) 問題図",
    "aiFeedback3Points": true,
    "subQuestions": [
      {
        "id": "mj1_17_q1",
        "label": "(1)",
        "prompt": "一定割合で温度を上げ下げする装置。グラフの点Aの温度。",
        "type": "text",
        "answer": "23度",
        "answerDisplay": "23度",
        "modelAnswer": "23度",
        "rubric": [
          "模範解答：23度",
          "解法骨子：上昇・下降それぞれの1分あたり変化量（傾き）を出して点Aまでの変化を引く。"
        ],
        "trap": "グラフの目盛り（20分・36分・40分）の間隔を等間隔と勘違いする罠。",
        "principle": "上昇・下降それぞれの1分あたり変化量（傾き）を出して点Aまでの変化を引く。",
        "ironRule": "上昇・下降それぞれの1分あたり変化量（傾き）を出して点Aまでの変化を引く。",
        "aiFeedback3Points": true
      }
    ],
    "explanation": {
      "trap": "グラフの目盛り（20分・36分・40分）の間隔を等間隔と勘違いする罠。",
      "principle": "上昇・下降それぞれの1分あたり変化量（傾き）を出して点Aまでの変化を引く。",
      "ironRule": "ポイント：上昇・下降それぞれの1分あたり変化量（傾き）を出して点Aまでの変化を引く。",
      "related": "※直線途中の目盛り点(36, 29)では折れず、点Aは40分より少し右の(42, 23)。"
    }
  },
  {
    "id": "mj1_17_sim",
    "pairId": "mj1_17",
    "isSimilar": true,
    "category": "1月特訓①",
    "subCategory": "1月特訓①",
    "source": "1月特訓① 類題アタック（第11回【3】(2)）",
    "title": "【類題】第11回【3】(2)",
    "body": "20分で15°→45°に上がり、同じ割合で下がるとき、ピークから10分後の温度は？",
    "imgId": null,
    "problemImgId": null,
    "problemImgIds": [],
    "imgCaption": "",
    "aiFeedback3Points": true,
    "subQuestions": [
      {
        "id": "mj1_17_sim_q1",
        "label": "(1)",
        "prompt": "20分で15°→45°に上がり、同じ割合で下がるとき、ピークから10分後の温度は？",
        "type": "text",
        "answer": "30度（1.5°/分 × 10分下がる）",
        "answerDisplay": "30度（1.5°/分 × 10分下がる）",
        "modelAnswer": "30度（1.5°/分 × 10分下がる）",
        "rubric": [
          "模範解答：30度（1.5°/分 × 10分下がる）",
          "注意点：グラフの目盛り（20分・36分・40分）の間隔を等間隔と勘違いする罠。"
        ],
        "trap": "グラフの目盛り（20分・36分・40分）の間隔を等間隔と勘違いする罠。",
        "principle": "上昇・下降それぞれの1分あたり変化量（傾き）を出して点Aまでの変化を引く。",
        "ironRule": "グラフの目盛り（20分・36分・40分）の間隔を等間隔と勘違いする罠。",
        "aiFeedback3Points": true
      }
    ],
    "explanation": {
      "trap": "グラフの目盛り（20分・36分・40分）の間隔を等間隔と勘違いする罠。",
      "principle": "上昇・下降それぞれの1分あたり変化量（傾き）を出して点Aまでの変化を引く。",
      "ironRule": "ポイント：グラフの目盛り（20分・36分・40分）の間隔を等間隔と勘違いする罠。",
      "related": "本問へ戻って同じ解法・注意点を確かめよう。"
    }
  },
  {
    "id": "mj1_18",
    "pairId": "mj1_18_sim",
    "isSimilar": false,
    "category": "1月特訓①",
    "subCategory": "1月特訓①",
    "source": "1月特訓①（正月特訓模試 第11回【3】(3)）",
    "title": "第11回【3】(3)（本問）",
    "body": "1辺3cmの正三角形ABCを転がしたときの点Aが動いた長さ。",
    "imgId": null,
    "problemImgId": "mj1_r11_3_3",
    "problemImgIds": [
      "mj1_r11_3_3"
    ],
    "imgCaption": "第11回【3】(3) 問題図",
    "aiFeedback3Points": true,
    "subQuestions": [
      {
        "id": "mj1_18_q1",
        "label": "(1)",
        "prompt": "1辺3cmの正三角形ABCを転がしたときの点Aが動いた長さ。",
        "type": "text",
        "answer": "12.56 cm",
        "answerDisplay": "12.56 cm",
        "modelAnswer": "12.56 cm",
        "rubric": [
          "模範解答：12.56 cm",
          "解法骨子：点Aが中心になるときは動かず、動く2回分とも半径3cm・中心角120°の弧。2×3×3.14×(2/3)=12.56。"
        ],
        "trap": "回転角を60°と誤認する、または動かない回転回数まで足してしまう罠。",
        "principle": "点Aが中心になるときは動かず、動く2回分とも半径3cm・中心角120°の弧。2×3×3.14×(2/3)=12.56。",
        "ironRule": "点Aが中心になるときは動かず、動く2回分とも半径3cm・中心角120°の弧。2×3×3.14×(2/3)=12.56。",
        "aiFeedback3Points": true
      }
    ],
    "explanation": {
      "trap": "回転角を60°と誤認する、または動かない回転回数まで足してしまう罠。",
      "principle": "点Aが中心になるときは動かず、動く2回分とも半径3cm・中心角120°の弧。2×3×3.14×(2/3)=12.56。",
      "ironRule": "ポイント：点Aが中心になるときは動かず、動く2回分とも半径3cm・中心角120°の弧。2×3×3.14×(2/3)=12.56。",
      "related": "同じ狙い・落とし穴の類題にも続けて挑戦しよう。"
    }
  },
  {
    "id": "mj1_18_sim",
    "pairId": "mj1_18",
    "isSimilar": true,
    "category": "1月特訓①",
    "subCategory": "1月特訓①",
    "source": "1月特訓① 類題アタック（第11回【3】(3)）",
    "title": "【類題】第11回【3】(3)",
    "body": "1辺6cmの正三角形を同じ向きに2回転がすとき、頂点Aが動く長さは？（Aが動くのは2回・各120°）",
    "imgId": null,
    "problemImgId": null,
    "problemImgIds": [],
    "imgCaption": "",
    "aiFeedback3Points": true,
    "subQuestions": [
      {
        "id": "mj1_18_sim_q1",
        "label": "(1)",
        "prompt": "1辺6cmの正三角形を同じ向きに2回転がすとき、頂点Aが動く長さは？（Aが動くのは2回・各120°）",
        "type": "text",
        "answer": "25.12 cm（12×3.14×2/3）",
        "answerDisplay": "25.12 cm（12×3.14×2/3）",
        "modelAnswer": "25.12 cm（12×3.14×2/3）",
        "rubric": [
          "模範解答：25.12 cm（12×3.14×2/3）",
          "注意点：回転角を60°と誤認する、または動かない回転回数まで足してしまう罠。"
        ],
        "trap": "回転角を60°と誤認する、または動かない回転回数まで足してしまう罠。",
        "principle": "点Aが中心になるときは動かず、動く2回分とも半径3cm・中心角120°の弧。2×3×3.14×(2/3)=12.56。",
        "ironRule": "回転角を60°と誤認する、または動かない回転回数まで足してしまう罠。",
        "aiFeedback3Points": true
      }
    ],
    "explanation": {
      "trap": "回転角を60°と誤認する、または動かない回転回数まで足してしまう罠。",
      "principle": "点Aが中心になるときは動かず、動く2回分とも半径3cm・中心角120°の弧。2×3×3.14×(2/3)=12.56。",
      "ironRule": "ポイント：回転角を60°と誤認する、または動かない回転回数まで足してしまう罠。",
      "related": "本問へ戻って同じ解法・注意点を確かめよう。"
    }
  },
  {
    "id": "mj1_19",
    "pairId": "mj1_19_sim",
    "isSimilar": false,
    "category": "1月特訓①",
    "subCategory": "1月特訓①",
    "source": "1月特訓①（正月特訓模試 第11回【3】(4)）",
    "title": "第11回【3】(4)（本問）",
    "body": "110人投票。A26, B19, C13, D20。Cが確実に当選するための最低必要票。",
    "imgId": null,
    "problemImgId": "mj1_r11_3_4",
    "problemImgIds": [
      "mj1_r11_3_4"
    ],
    "imgCaption": "第11回【3】(4) 問題図",
    "aiFeedback3Points": true,
    "subQuestions": [
      {
        "id": "mj1_19_q1",
        "label": "(1)",
        "prompt": "110人投票。A26, B19, C13, D20。Cが確実に当選するための最低必要票。",
        "type": "text",
        "answer": "要原紙確認",
        "answerDisplay": "要原紙確認",
        "modelAnswer": "要原紙確認",
        "rubric": [
          "模範解答：要原紙確認",
          "解法骨子：残り32票を上位候補（Cと最大のライバルA）で分ける最悪ケースを考える。"
        ],
        "trap": "残り票数を全員で均等に割ってしまう（最悪の2人争いを想定しない）罠。",
        "principle": "残り32票を上位候補（Cと最大のライバルA）で分ける最悪ケースを考える。",
        "ironRule": "残り32票を上位候補（Cと最大のライバルA）で分ける最悪ケースを考える。",
        "aiFeedback3Points": true
      }
    ],
    "explanation": {
      "trap": "残り票数を全員で均等に割ってしまう（最悪の2人争いを想定しない）罠。",
      "principle": "残り32票を上位候補（Cと最大のライバルA）で分ける最悪ケースを考える。",
      "ironRule": "ポイント：残り32票を上位候補（Cと最大のライバルA）で分ける最悪ケースを考える。",
      "related": "※ステータス：要確認（赤訂正重なり）（原紙・解説冊子での最終確認推奨）。"
    }
  },
  {
    "id": "mj1_19_sim",
    "pairId": "mj1_19",
    "isSimilar": true,
    "category": "1月特訓①",
    "subCategory": "1月特訓①",
    "source": "1月特訓① 類題アタック（第11回【3】(4)）",
    "title": "【類題】第11回【3】(4)",
    "body": "100人投票で1人当選。A22, B18, C12（残り48票）。Cが確実に当選するにはあと最低何票？",
    "imgId": null,
    "problemImgId": null,
    "problemImgIds": [],
    "imgCaption": "",
    "aiFeedback3Points": true,
    "subQuestions": [
      {
        "id": "mj1_19_sim_q1",
        "label": "(1)",
        "prompt": "100人投票で1人当選。A22, B18, C12（残り48票）。Cが確実に当選するにはあと最低何票？",
        "type": "text",
        "answer": "30票（Cが42票、Aが40票ならA残りでも届かない）",
        "answerDisplay": "30票（Cが42票、Aが40票ならA残りでも届かない）",
        "modelAnswer": "30票（Cが42票、Aが40票ならA残りでも届かない）",
        "rubric": [
          "模範解答：30票（Cが42票、Aが40票ならA残りでも届かない）",
          "注意点：残り票数を全員で均等に割ってしまう（最悪の2人争いを想定しない）罠。"
        ],
        "trap": "残り票数を全員で均等に割ってしまう（最悪の2人争いを想定しない）罠。",
        "principle": "残り32票を上位候補（Cと最大のライバルA）で分ける最悪ケースを考える。",
        "ironRule": "残り票数を全員で均等に割ってしまう（最悪の2人争いを想定しない）罠。",
        "aiFeedback3Points": true
      }
    ],
    "explanation": {
      "trap": "残り票数を全員で均等に割ってしまう（最悪の2人争いを想定しない）罠。",
      "principle": "残り32票を上位候補（Cと最大のライバルA）で分ける最悪ケースを考える。",
      "ironRule": "ポイント：残り票数を全員で均等に割ってしまう（最悪の2人争いを想定しない）罠。",
      "related": "本問へ戻って同じ解法・注意点を確かめよう。"
    }
  },
  {
    "id": "mj1_20",
    "pairId": "mj1_20_sim",
    "isSimilar": false,
    "category": "1月特訓①",
    "subCategory": "1月特訓①",
    "source": "1月特訓①（正月特訓模試 第11回【4】(1)(2)）",
    "title": "第11回【4】(1)(2)（本問）",
    "body": "560L湧き出る井戸。ポンプ1台56分、2台16分。(1)ポンプ1台/分 (2)湧出/分",
    "imgId": null,
    "problemImgId": null,
    "problemImgIds": [],
    "imgCaption": "",
    "aiFeedback3Points": true,
    "subQuestions": [
      {
        "id": "mj1_20_q1",
        "label": "(1)",
        "prompt": "560L湧き出る井戸。ポンプ1台56分、2台16分。(1)ポンプ1台/分 (2)湧出/分",
        "type": "text",
        "answer": "(1) 25 L / (2) 15 L",
        "answerDisplay": "(1) 25 L / (2) 15 L",
        "modelAnswer": "(1) 25 L / (2) 15 L",
        "rubric": [
          "模範解答：(1) 25 L / (2) 15 L",
          "解法骨子：560÷56=10(1台-湧)、560÷16=35(2台-湧)。差25がポンプ1台、湧出は25-10=15。"
        ],
        "trap": "「560÷時間＝ポンプの力」と湧き出る水を無視してしまう罠。",
        "principle": "560÷56=10(1台-湧)、560÷16=35(2台-湧)。差25がポンプ1台、湧出は25-10=15。",
        "ironRule": "560÷56=10(1台-湧)、560÷16=35(2台-湧)。差25がポンプ1台、湧出は25-10=15。",
        "aiFeedback3Points": true
      }
    ],
    "explanation": {
      "trap": "「560÷時間＝ポンプの力」と湧き出る水を無視してしまう罠。",
      "principle": "560÷56=10(1台-湧)、560÷16=35(2台-湧)。差25がポンプ1台、湧出は25-10=15。",
      "ironRule": "ポイント：560÷56=10(1台-湧)、560÷16=35(2台-湧)。差25がポンプ1台、湧出は25-10=15。",
      "related": "同じ狙い・落とし穴の類題にも続けて挑戦しよう。"
    }
  },
  {
    "id": "mj1_20_sim",
    "pairId": "mj1_20",
    "isSimilar": true,
    "category": "1月特訓①",
    "subCategory": "1月特訓①",
    "source": "1月特訓① 類題アタック（第11回【4】(1)(2)）",
    "title": "【類題】第11回【4】(1)(2)",
    "body": "480Lの井戸。1台48分、2台16分。(1)ポンプ1台毎分 (2)湧出毎分は？",
    "imgId": null,
    "problemImgId": null,
    "problemImgIds": [],
    "imgCaption": "",
    "aiFeedback3Points": true,
    "subQuestions": [
      {
        "id": "mj1_20_sim_q1",
        "label": "(1)",
        "prompt": "480Lの井戸。1台48分、2台16分。(1)ポンプ1台毎分 (2)湧出毎分は？",
        "type": "text",
        "answer": "(1) 20 L / (2) 10 L",
        "answerDisplay": "(1) 20 L / (2) 10 L",
        "modelAnswer": "(1) 20 L / (2) 10 L",
        "rubric": [
          "模範解答：(1) 20 L / (2) 10 L",
          "注意点：「560÷時間＝ポンプの力」と湧き出る水を無視してしまう罠。"
        ],
        "trap": "「560÷時間＝ポンプの力」と湧き出る水を無視してしまう罠。",
        "principle": "560÷56=10(1台-湧)、560÷16=35(2台-湧)。差25がポンプ1台、湧出は25-10=15。",
        "ironRule": "「560÷時間＝ポンプの力」と湧き出る水を無視してしまう罠。",
        "aiFeedback3Points": true
      }
    ],
    "explanation": {
      "trap": "「560÷時間＝ポンプの力」と湧き出る水を無視してしまう罠。",
      "principle": "560÷56=10(1台-湧)、560÷16=35(2台-湧)。差25がポンプ1台、湧出は25-10=15。",
      "ironRule": "ポイント：「560÷時間＝ポンプの力」と湧き出る水を無視してしまう罠。",
      "related": "本問へ戻って同じ解法・注意点を確かめよう。"
    }
  },
  {
    "id": "mj1_21",
    "pairId": "mj1_21_sim",
    "isSimilar": false,
    "category": "1月特訓①",
    "subCategory": "1月特訓①",
    "source": "1月特訓①（正月特訓模試 第11回【5】）",
    "title": "第11回【5】（本問）",
    "body": "10×10×20の容器に水10cm。4×5×20の直方体を真っ直ぐ入れた時の水深。",
    "imgId": null,
    "problemImgId": "mj1_r11_5",
    "problemImgIds": [
      "mj1_r11_5"
    ],
    "imgCaption": "第11回【5】 問題図",
    "aiFeedback3Points": true,
    "subQuestions": [
      {
        "id": "mj1_21_q1",
        "label": "(1)",
        "prompt": "10×10×20の容器に水10cm。4×5×20の直方体を真っ直ぐ入れた時の水深。",
        "type": "text",
        "answer": "12.5 cm",
        "answerDisplay": "12.5 cm",
        "modelAnswer": "12.5 cm",
        "rubric": [
          "模範解答：12.5 cm",
          "解法骨子：水の体積1000cm³ ÷ 空き底面積(100−20=80) = 12.5cm。"
        ],
        "trap": "沈めた柱の高さ分だけ増えると思い、底面積が減る計算をしない罠。",
        "principle": "水の体積1000cm³ ÷ 空き底面積(100−20=80) = 12.5cm。",
        "ironRule": "水の体積1000cm³ ÷ 空き底面積(100−20=80) = 12.5cm。",
        "aiFeedback3Points": true
      }
    ],
    "explanation": {
      "trap": "沈めた柱の高さ分だけ増えると思い、底面積が減る計算をしない罠。",
      "principle": "水の体積1000cm³ ÷ 空き底面積(100−20=80) = 12.5cm。",
      "ironRule": "ポイント：水の体積1000cm³ ÷ 空き底面積(100−20=80) = 12.5cm。",
      "related": "同じ狙い・落とし穴の類題にも続けて挑戦しよう。"
    }
  },
  {
    "id": "mj1_21_sim",
    "pairId": "mj1_21",
    "isSimilar": true,
    "category": "1月特訓①",
    "subCategory": "1月特訓①",
    "source": "1月特訓① 類題アタック（第11回【5】）",
    "title": "【類題】第11回【5】",
    "body": "10×10×20の容器に水12cm。4×10×20の柱を入れると水深は何cmになりますか。",
    "imgId": null,
    "problemImgId": null,
    "problemImgIds": [],
    "imgCaption": "",
    "aiFeedback3Points": true,
    "subQuestions": [
      {
        "id": "mj1_21_sim_q1",
        "label": "(1)",
        "prompt": "10×10×20の容器に水12cm。4×10×20の柱を入れると水深は何cmになりますか。",
        "type": "text",
        "answer": "20 cm（1200 ÷ 60 = 20）",
        "answerDisplay": "20 cm（1200 ÷ 60 = 20）",
        "modelAnswer": "20 cm（1200 ÷ 60 = 20）",
        "rubric": [
          "模範解答：20 cm（1200 ÷ 60 = 20）",
          "注意点：沈めた柱の高さ分だけ増えると思い、底面積が減る計算をしない罠。"
        ],
        "trap": "沈めた柱の高さ分だけ増えると思い、底面積が減る計算をしない罠。",
        "principle": "水の体積1000cm³ ÷ 空き底面積(100−20=80) = 12.5cm。",
        "ironRule": "沈めた柱の高さ分だけ増えると思い、底面積が減る計算をしない罠。",
        "aiFeedback3Points": true
      }
    ],
    "explanation": {
      "trap": "沈めた柱の高さ分だけ増えると思い、底面積が減る計算をしない罠。",
      "principle": "水の体積1000cm³ ÷ 空き底面積(100−20=80) = 12.5cm。",
      "ironRule": "ポイント：沈めた柱の高さ分だけ増えると思い、底面積が減る計算をしない罠。",
      "related": "本問へ戻って同じ解法・注意点を確かめよう。"
    }
  },
  {
    "id": "mj1_22",
    "pairId": "mj1_22_sim",
    "isSimilar": false,
    "category": "1月特訓①",
    "subCategory": "1月特訓①",
    "source": "1月特訓①（正月特訓模試 第11回【6】）",
    "title": "第11回【6】（本問）",
    "body": "横12cm（上3+9、下6+6）・縦5cmの長方形内の斜線面積。",
    "imgId": null,
    "problemImgId": "mj1_r11_6",
    "problemImgIds": [
      "mj1_r11_6"
    ],
    "imgCaption": "第11回【6】 問題図",
    "aiFeedback3Points": true,
    "subQuestions": [
      {
        "id": "mj1_22_q1",
        "label": "(1)",
        "prompt": "横12cm（上3+9、下6+6）・縦5cmの長方形内の斜線面積。",
        "type": "text",
        "answer": "14 cm²",
        "answerDisplay": "14 cm²",
        "modelAnswer": "14 cm²",
        "rubric": [
          "模範解答：14 cm²",
          "解法骨子：周囲の白三角形や相似な砂時計の比を使って差し引く。"
        ],
        "trap": "対角線の交点を中点と早合点する罠。",
        "principle": "全体の長方形面積（12×5＝60cm²）から周囲の直角三角形などを差し引くか、上辺・下辺の比から相似な砂時計を見つけて高さ・底辺を分ける。",
        "ironRule": "周囲の白三角形や相似な砂時計の比を使って差し引く。",
        "aiFeedback3Points": true
      }
    ],
    "explanation": {
      "trap": "対角線の交点を中点と早合点する罠。",
      "principle": "全体の長方形面積（12×5＝60cm²）から周囲の直角三角形などを差し引くか、上辺・下辺の比から相似な砂時計を見つけて高さ・底辺を分ける。",
      "ironRule": "ポイント：全体の長方形面積（12×5＝60cm²）から周囲の直角三角形などを差し引くか、上辺・下辺の比から相似な砂時計を見つけて高さ・底辺を分ける。",
      "related": "同じ狙い・落とし穴の類題にも続けて挑戦しよう。"
    }
  },
  {
    "id": "mj1_22_sim",
    "pairId": "mj1_22",
    "isSimilar": true,
    "category": "1月特訓①",
    "subCategory": "1月特訓①",
    "source": "1月特訓① 類題アタック（第11回【6】）",
    "title": "【類題】第11回【6】",
    "body": "横10cm・縦6cmの長方形で、上辺を4:6・下辺を5:5に分けて結んだ斜線部の面積を確認しよう。",
    "imgId": null,
    "problemImgId": null,
    "problemImgIds": [],
    "imgCaption": "",
    "aiFeedback3Points": true,
    "subQuestions": [
      {
        "id": "mj1_22_sim_q1",
        "label": "(1)",
        "prompt": "横10cm・縦6cmの長方形で、上辺を4:6・下辺を5:5に分けて結んだ斜線部の面積を確認しよう。",
        "type": "text",
        "answer": "（作図確認で周囲の白三角形を引く）",
        "answerDisplay": "（作図確認で周囲の白三角形を引く）",
        "modelAnswer": "（作図確認で周囲の白三角形を引く）",
        "rubric": [
          "模範解答：（作図確認で周囲の白三角形を引く）",
          "注意点：対角線の交点を中点と早合点する罠。"
        ],
        "trap": "対角線の交点を中点と早合点する罠。",
        "principle": "長方形の面積（10×6＝60cm²）を基準に、分けた上辺(4:6)・下辺(5:5)で作られる三角形の底辺の和から面積比で一発計算する。",
        "ironRule": "対角線の交点を中点と早合点する罠。",
        "aiFeedback3Points": true
      }
    ],
    "explanation": {
      "trap": "対角線の交点を中点と早合点する罠。",
      "principle": "長方形の面積（10×6＝60cm²）を基準に、分けた上辺(4:6)・下辺(5:5)で作られる三角形の底辺の和から面積比で一発計算する。",
      "ironRule": "ポイント：長方形の面積（10×6＝60cm²）を基準に、分けた上辺(4:6)・下辺(5:5)で作られる三角形の底辺の和から面積比で一発計算する。",
      "related": "本問へ戻って同じ解法・注意点を確かめよう。"
    }
  },
  {
    "id": "mj1_23",
    "pairId": "mj1_23_sim",
    "isSimilar": false,
    "category": "1月特訓①",
    "subCategory": "1月特訓①",
    "source": "1月特訓①（正月特訓模試 第11回【7】(1)(2)）",
    "title": "第11回【7】(1)(2)（本問）",
    "body": "○を正六角形に並べる。(1)1辺5個の外周 (2)1辺10個の全部の個数。",
    "imgId": null,
    "problemImgId": "mj1_r11_7",
    "problemImgIds": [
      "mj1_r11_7"
    ],
    "imgCaption": "第11回【7】(1)(2) 問題図",
    "aiFeedback3Points": true,
    "subQuestions": [
      {
        "id": "mj1_23_q1",
        "label": "(1)",
        "prompt": "○を正六角形に並べる。(1)1辺5個の外周 (2)1辺10個の全部の個数。",
        "type": "text",
        "answer": "(1) 24個 / (2) 271個",
        "answerDisplay": "(1) 24個 / (2) 271個",
        "modelAnswer": "(1) 24個 / (2) 271個",
        "rubric": [
          "模範解答：(1) 24個 / (2) 271個",
          "解法骨子：外周＝6×(n−1)。総数＝中心1＋6×(1+2+…+(n−1))＝1+3n(n−1)。"
        ],
        "trap": "6×n と数えて角の6個を二重に数える罠。",
        "principle": "外周＝6×(n−1)。総数＝中心1＋6×(1+2+…+(n−1))＝1+3n(n−1)。",
        "ironRule": "外周＝6×(n−1)。総数＝中心1＋6×(1+2+…+(n−1))＝1+3n(n−1)。",
        "aiFeedback3Points": true
      }
    ],
    "explanation": {
      "trap": "6×n と数えて角の6個を二重に数える罠。",
      "principle": "外周＝6×(n−1)。総数＝中心1＋6×(1+2+…+(n−1))＝1+3n(n−1)。",
      "ironRule": "ポイント：外周＝6×(n−1)。総数＝中心1＋6×(1+2+…+(n−1))＝1+3n(n−1)。",
      "related": "同じ狙い・落とし穴の類題にも続けて挑戦しよう。"
    }
  },
  {
    "id": "mj1_23_sim",
    "pairId": "mj1_23",
    "isSimilar": true,
    "category": "1月特訓①",
    "subCategory": "1月特訓①",
    "source": "1月特訓① 類題アタック（第11回【7】(1)(2)）",
    "title": "【類題】第11回【7】(1)(2)",
    "body": "○を正六角形に並べるとき、(1)1辺6個の外周 (2)1辺6個の総数は何個ですか。",
    "imgId": null,
    "problemImgId": null,
    "problemImgIds": [],
    "imgCaption": "",
    "aiFeedback3Points": true,
    "subQuestions": [
      {
        "id": "mj1_23_sim_q1",
        "label": "(1)",
        "prompt": "○を正六角形に並べるとき、(1)1辺6個の外周 (2)1辺6個の総数は何個ですか。",
        "type": "text",
        "answer": "(1) 30個 / (2) 91個",
        "answerDisplay": "(1) 30個 / (2) 91個",
        "modelAnswer": "(1) 30個 / (2) 91個",
        "rubric": [
          "模範解答：(1) 30個 / (2) 91個",
          "注意点：6×n と数えて角の6個を二重に数える罠。"
        ],
        "trap": "6×n と数えて角の6個を二重に数える罠。",
        "principle": "外周＝6×(n−1)。総数＝中心1＋6×(1+2+…+(n−1))＝1+3n(n−1)。",
        "ironRule": "6×n と数えて角の6個を二重に数える罠。",
        "aiFeedback3Points": true
      }
    ],
    "explanation": {
      "trap": "6×n と数えて角の6個を二重に数える罠。",
      "principle": "外周＝6×(n−1)。総数＝中心1＋6×(1+2+…+(n−1))＝1+3n(n−1)。",
      "ironRule": "ポイント：6×n と数えて角の6個を二重に数える罠。",
      "related": "本問へ戻って同じ解法・注意点を確かめよう。"
    }
  },
  {
    "id": "mj1_24",
    "pairId": "mj1_24_sim",
    "isSimilar": false,
    "category": "1月特訓①",
    "subCategory": "1月特訓①",
    "source": "1月特訓①（正月特訓模試 第12回【3】(3)）",
    "title": "第12回【3】(3)（本問）",
    "body": "時計Aは正確。A午前5時でB5:03、A11時でB10:58。2つが同じ時刻を指したのは？",
    "imgId": null,
    "problemImgId": null,
    "problemImgIds": [],
    "imgCaption": "",
    "aiFeedback3Points": true,
    "subQuestions": [
      {
        "id": "mj1_24_q1",
        "label": "(1)",
        "prompt": "時計Aは正確。A午前5時でB5:03、A11時でB10:58。2つが同じ時刻を指したのは？",
        "type": "text",
        "answer": "午前8時36分",
        "answerDisplay": "午前8時36分",
        "modelAnswer": "午前8時36分",
        "rubric": [
          "模範解答：午前8時36分",
          "解法骨子：6時間で5分遅れる。＋3分が0分になるのは 6×(3/5)=3.6時間＝3時間36分後 → 8時36分。"
        ],
        "trap": "「進み＋遅れ＝合計差」を見落とし、引き算してしまう罠。",
        "principle": "6時間で5分遅れる。＋3分が0分になるのは 6×(3/5)=3.6時間＝3時間36分後 → 8時36分。",
        "ironRule": "6時間で5分遅れる。＋3分が0分になるのは 6×(3/5)=3.6時間＝3時間36分後 → 8時36分。",
        "aiFeedback3Points": true
      }
    ],
    "explanation": {
      "trap": "「進み＋遅れ＝合計差」を見落とし、引き算してしまう罠。",
      "principle": "6時間で5分遅れる。＋3分が0分になるのは 6×(3/5)=3.6時間＝3時間36分後 → 8時36分。",
      "ironRule": "ポイント：6時間で5分遅れる。＋3分が0分になるのは 6×(3/5)=3.6時間＝3時間36分後 → 8時36分。",
      "related": "同じ狙い・落とし穴の類題にも続けて挑戦しよう。"
    }
  },
  {
    "id": "mj1_24_sim",
    "pairId": "mj1_24",
    "isSimilar": true,
    "category": "1月特訓①",
    "subCategory": "1月特訓①",
    "source": "1月特訓① 類題アタック（第12回【3】(3)）",
    "title": "【類題】第12回【3】(3)",
    "body": "A午前6時でB6:04、A10時でB9:58。同じ時刻を指したのは午前何時何分？",
    "imgId": null,
    "problemImgId": null,
    "problemImgIds": [],
    "imgCaption": "",
    "aiFeedback3Points": true,
    "subQuestions": [
      {
        "id": "mj1_24_sim_q1",
        "label": "(1)",
        "prompt": "A午前6時でB6:04、A10時でB9:58。同じ時刻を指したのは午前何時何分？",
        "type": "text",
        "answer": "午前8時40分（4時間で6分遅れ→4分遅れるのに2h40m）",
        "answerDisplay": "午前8時40分（4時間で6分遅れ→4分遅れるのに2h40m）",
        "modelAnswer": "午前8時40分（4時間で6分遅れ→4分遅れるのに2h40m）",
        "rubric": [
          "模範解答：午前8時40分（4時間で6分遅れ→4分遅れるのに2h40m）",
          "注意点：「進み＋遅れ＝合計差」を見落とし、引き算してしまう罠。"
        ],
        "trap": "「進み＋遅れ＝合計差」を見落とし、引き算してしまう罠。",
        "principle": "6時間で5分遅れる。＋3分が0分になるのは 6×(3/5)=3.6時間＝3時間36分後 → 8時36分。",
        "ironRule": "「進み＋遅れ＝合計差」を見落とし、引き算してしまう罠。",
        "aiFeedback3Points": true
      }
    ],
    "explanation": {
      "trap": "「進み＋遅れ＝合計差」を見落とし、引き算してしまう罠。",
      "principle": "6時間で5分遅れる。＋3分が0分になるのは 6×(3/5)=3.6時間＝3時間36分後 → 8時36分。",
      "ironRule": "ポイント：「進み＋遅れ＝合計差」を見落とし、引き算してしまう罠。",
      "related": "本問へ戻って同じ解法・注意点を確かめよう。"
    }
  },
  {
    "id": "mj1_25",
    "pairId": "mj1_25_sim",
    "isSimilar": false,
    "category": "1月特訓①",
    "subCategory": "1月特訓①",
    "source": "1月特訓①（正月特訓模試 第7回【7】）",
    "title": "第7回【7】（本問）",
    "body": "正九角形と正方形を組み合わせたときの角 x の大きさ。",
    "imgId": null,
    "problemImgId": "mj1_r07_7",
    "problemImgIds": [
      "mj1_r07_7"
    ],
    "imgCaption": "第7回【7】 問題図",
    "aiFeedback3Points": true,
    "subQuestions": [
      {
        "id": "mj1_25_q1",
        "label": "(1)",
        "prompt": "正九角形と正方形を組み合わせたときの角 x の大きさ。",
        "type": "text",
        "answer": "85°",
        "answerDisplay": "85°",
        "modelAnswer": "85°",
        "rubric": [
          "模範解答：85°",
          "解法骨子：正九角形の1内角140°・正方形90°。二等辺三角形の頂角と底角から順に角を求める。"
        ],
        "trap": "内角の和公式 180×(n−2)÷n で1内角を正しく出せるか。",
        "principle": "正九角形の1内角140°・正方形90°。二等辺三角形の頂角と底角から順に角を求める。",
        "ironRule": "正九角形の1内角140°・正方形90°。二等辺三角形の頂角と底角から順に角を求める。",
        "aiFeedback3Points": true
      }
    ],
    "explanation": {
      "trap": "内角の和公式 180×(n−2)÷n で1内角を正しく出せるか。",
      "principle": "正九角形の1内角140°・正方形90°。二等辺三角形の頂角と底角から順に角を求める。",
      "ironRule": "ポイント：正九角形の1内角140°・正方形90°。二等辺三角形の頂角と底角から順に角を求める。",
      "related": "同じ狙い・落とし穴の類題にも続けて挑戦しよう。"
    }
  },
  {
    "id": "mj1_25_sim",
    "pairId": "mj1_25",
    "isSimilar": true,
    "category": "1月特訓①",
    "subCategory": "1月特訓①",
    "source": "1月特訓① 類題アタック（第7回【7】）",
    "title": "【類題】第7回【7】",
    "body": "正六角形（1内角120°）と正方形（90°）が1辺を共有して並んだとき、すき間の角は？",
    "imgId": null,
    "problemImgId": null,
    "problemImgIds": [],
    "imgCaption": "",
    "aiFeedback3Points": true,
    "subQuestions": [
      {
        "id": "mj1_25_sim_q1",
        "label": "(1)",
        "prompt": "正六角形（1内角120°）と正方形（90°）が1辺を共有して並んだとき、すき間の角は？",
        "type": "text",
        "answer": "150°（360−120−90）",
        "answerDisplay": "150°（360−120−90）",
        "modelAnswer": "150°（360−120−90）",
        "rubric": [
          "模範解答：150°（360−120−90）",
          "注意点：内角の和公式 180×(n−2)÷n で1内角を正しく出せるか。"
        ],
        "trap": "内角の和公式 180×(n−2)÷n で1内角を正しく出せるか。",
        "principle": "正九角形の1内角140°・正方形90°。二等辺三角形の頂角と底角から順に角を求める。",
        "ironRule": "内角の和公式 180×(n−2)÷n で1内角を正しく出せるか。",
        "aiFeedback3Points": true
      }
    ],
    "explanation": {
      "trap": "内角の和公式 180×(n−2)÷n で1内角を正しく出せるか。",
      "principle": "正九角形の1内角140°・正方形90°。二等辺三角形の頂角と底角から順に角を求める。",
      "ironRule": "ポイント：内角の和公式 180×(n−2)÷n で1内角を正しく出せるか。",
      "related": "本問へ戻って同じ解法・注意点を確かめよう。"
    }
  },
  {
    "id": "mj1_26",
    "pairId": "mj1_26_sim",
    "isSimilar": false,
    "category": "1月特訓①",
    "subCategory": "1月特訓①",
    "source": "1月特訓①（正月特訓模試 第7回【8】(2)）",
    "title": "第7回【8】(2)（本問）",
    "body": "四角形の渦巻き状に並んだ数表で、160は何行何列か。",
    "imgId": null,
    "problemImgId": "mj1_r07_8_2",
    "problemImgIds": [
      "mj1_r07_8_2"
    ],
    "imgCaption": "第7回【8】(2) 問題図",
    "aiFeedback3Points": true,
    "subQuestions": [
      {
        "id": "mj1_26_q1",
        "label": "(1)",
        "prompt": "四角形の渦巻き状に並んだ数表で、160は何行何列か。",
        "type": "text",
        "answer": "9行12列",
        "answerDisplay": "9行12列",
        "modelAnswer": "9行12列",
        "rubric": [
          "模範解答：9行12列",
          "解法骨子：1行目・1列目の平方数（13²=169）を基準に、逆向きに9手たどる。"
        ],
        "trap": "奇数²は1行目、偶数²は1列目のどちらに出るか取り違える罠。",
        "principle": "1行目・1列目の平方数（13²=169）を基準に、逆向きに9手たどる。",
        "ironRule": "1行目・1列目の平方数（13²=169）を基準に、逆向きに9手たどる。",
        "aiFeedback3Points": true
      }
    ],
    "explanation": {
      "trap": "奇数²は1行目、偶数²は1列目のどちらに出るか取り違える罠。",
      "principle": "1行目・1列目の平方数（13²=169）を基準に、逆向きに9手たどる。",
      "ironRule": "ポイント：1行目・1列目の平方数（13²=169）を基準に、逆向きに9手たどる。",
      "related": "同じ狙い・落とし穴の類題にも続けて挑戦しよう。"
    }
  },
  {
    "id": "mj1_26_sim",
    "pairId": "mj1_26",
    "isSimilar": true,
    "category": "1月特訓①",
    "subCategory": "1月特訓①",
    "source": "1月特訓① 類題アタック（第7回【8】(2)）",
    "title": "【類題】第7回【8】(2)",
    "body": "同じ規則の数表で、144（12²）を基準に140は何行何列か求めなさい。",
    "imgId": null,
    "problemImgId": null,
    "problemImgIds": [],
    "imgCaption": "",
    "aiFeedback3Points": true,
    "subQuestions": [
      {
        "id": "mj1_26_sim_q1",
        "label": "(1)",
        "prompt": "同じ規則の数表で、144（12²）を基準に140は何行何列か求めなさい。",
        "type": "text",
        "answer": "12行4列（※並び向きにより行・列を確認）",
        "answerDisplay": "12行4列（※並び向きにより行・列を確認）",
        "modelAnswer": "12行4列（※並び向きにより行・列を確認）",
        "rubric": [
          "模範解答：12行4列（※並び向きにより行・列を確認）",
          "注意点：奇数²は1行目、偶数²は1列目のどちらに出るか取り違える罠。"
        ],
        "trap": "奇数²は1行目、偶数²は1列目のどちらに出るか取り違える罠。",
        "principle": "1行目・1列目の平方数（13²=169）を基準に、逆向きに9手たどる。",
        "ironRule": "奇数²は1行目、偶数²は1列目のどちらに出るか取り違える罠。",
        "aiFeedback3Points": true
      }
    ],
    "explanation": {
      "trap": "奇数²は1行目、偶数²は1列目のどちらに出るか取り違える罠。",
      "principle": "1行目・1列目の平方数（13²=169）を基準に、逆向きに9手たどる。",
      "ironRule": "ポイント：奇数²は1行目、偶数²は1列目のどちらに出るか取り違える罠。",
      "related": "本問へ戻って同じ解法・注意点を確かめよう。"
    }
  },
  {
    "id": "mj1_27",
    "pairId": "mj1_27_sim",
    "isSimilar": false,
    "category": "1月特訓①",
    "subCategory": "1月特訓①",
    "source": "1月特訓①（正月特訓模試 第8回【2】(2)）",
    "title": "第8回【2】(2)（本問）",
    "body": "2つの三角定規を重ねたときの角アの大きさ。",
    "imgId": null,
    "problemImgId": "mj1_r08_2_2",
    "problemImgIds": [
      "mj1_r08_2_2"
    ],
    "imgCaption": "第8回【2】(2) 問題図",
    "aiFeedback3Points": true,
    "subQuestions": [
      {
        "id": "mj1_27_q1",
        "label": "(1)",
        "prompt": "2つの三角定規を重ねたときの角アの大きさ。",
        "type": "text",
        "answer": "122°",
        "answerDisplay": "122°",
        "modelAnswer": "122°",
        "rubric": [
          "模範解答：122°",
          "解法骨子：45°・30°・73°から外角定理を使って順に角度を埋める。"
        ],
        "trap": "外角はとなり合わない2内角の和であることを忘れる罠。",
        "principle": "三角定規の決まった角度（45°・45°・90°と30°・60°・90°）と既知の交角73°を図に書き込み、外角の定理・直線180°を使って順に角アを求める。",
        "ironRule": "45°・30°・73°から外角定理を使って順に角度を埋める。",
        "aiFeedback3Points": true
      }
    ],
    "explanation": {
      "trap": "外角はとなり合わない2内角の和であることを忘れる罠。",
      "principle": "三角定規の決まった角度（45°・45°・90°と30°・60°・90°）と既知の交角73°を図に書き込み、外角の定理・直線180°を使って順に角アを求める。",
      "ironRule": "ポイント：三角定規の決まった角度（45°・45°・90°と30°・60°・90°）と既知の交角73°を図に書き込み、外角の定理・直線180°を使って順に角アを求める。",
      "related": "同じ狙い・落とし穴の類題にも続けて挑戦しよう。"
    }
  },
  {
    "id": "mj1_27_sim",
    "pairId": "mj1_27",
    "isSimilar": true,
    "category": "1月特訓①",
    "subCategory": "1月特訓①",
    "source": "1月特訓① 類題アタック（第8回【2】(2)）",
    "title": "【類題】第8回【2】(2)",
    "body": "直角二等辺三角形（45°）と60°の定規を重ね、交角が68°のとき反対側の鈍角は？",
    "imgId": null,
    "problemImgId": null,
    "problemImgIds": [],
    "imgCaption": "",
    "aiFeedback3Points": true,
    "subQuestions": [
      {
        "id": "mj1_27_sim_q1",
        "label": "(1)",
        "prompt": "直角二等辺三角形（45°）と60°の定規を重ね、交角が68°のとき反対側の鈍角は？",
        "type": "text",
        "answer": "112°（180−68）",
        "answerDisplay": "112°（180−68）",
        "modelAnswer": "112°（180−68）",
        "rubric": [
          "模範解答：112°（180−68）",
          "注意点：外角はとなり合わない2内角の和であることを忘れる罠。"
        ],
        "trap": "外角はとなり合わない2内角の和であることを忘れる罠。",
        "principle": "交わる直線の片側が68°なら、反対側の鈍角は直線180°から引いて 180°−68°＝112°（または三角定規の角と外角定理で確認）。",
        "ironRule": "外角はとなり合わない2内角の和であることを忘れる罠。",
        "aiFeedback3Points": true
      }
    ],
    "explanation": {
      "trap": "外角はとなり合わない2内角の和であることを忘れる罠。",
      "principle": "交わる直線の片側が68°なら、反対側の鈍角は直線180°から引いて 180°−68°＝112°（または三角定規の角と外角定理で確認）。",
      "ironRule": "ポイント：交わる直線の片側が68°なら、反対側の鈍角は直線180°から引いて 180°−68°＝112°（または三角定規の角と外角定理で確認）。",
      "related": "本問へ戻って同じ解法・注意点を確かめよう。"
    }
  },
  {
    "id": "mj1_28",
    "pairId": "mj1_28_sim",
    "isSimilar": false,
    "category": "1月特訓①",
    "subCategory": "1月特訓①",
    "source": "1月特訓①（正月特訓模試 第8回【3】(1)）",
    "title": "第8回【3】(1)（本問）",
    "body": "まもる36kgはお父さんの体重の6/13。お父さんの体重は何kgか。",
    "imgId": null,
    "problemImgId": null,
    "problemImgIds": [],
    "imgCaption": "",
    "aiFeedback3Points": true,
    "subQuestions": [
      {
        "id": "mj1_28_q1",
        "label": "(1)",
        "prompt": "まもる36kgはお父さんの体重の6/13。お父さんの体重は何kgか。",
        "type": "text",
        "answer": "78 kg",
        "answerDisplay": "78 kg",
        "modelAnswer": "78 kg",
        "rubric": [
          "模範解答：78 kg",
          "解法骨子：36 ÷ (6/13) ＝ 36 × 13 ÷ 6 ＝ 78kg。"
        ],
        "trap": "「もとにする量」に6/13をかけてしまう逆算ミス。",
        "principle": "「もとにする量（お父さんの体重）×6/13＝くらべる量（36kg）」の関係。もとにする量は割り算 36÷(6/13)＝36×13÷6＝78kg で求める。",
        "ironRule": "36 ÷ (6/13) ＝ 36 × 13 ÷ 6 ＝ 78kg。",
        "aiFeedback3Points": true
      }
    ],
    "explanation": {
      "trap": "「もとにする量」に6/13をかけてしまう逆算ミス。",
      "principle": "「もとにする量（お父さんの体重）×6/13＝くらべる量（36kg）」の関係。もとにする量は割り算 36÷(6/13)＝36×13÷6＝78kg で求める。",
      "ironRule": "ポイント：「もとにする量（お父さんの体重）×6/13＝くらべる量（36kg）」の関係。もとにする量は割り算 36÷(6/13)＝36×13÷6＝78kg で求める。",
      "related": "同じ狙い・落とし穴の類題にも続けて挑戦しよう。"
    }
  },
  {
    "id": "mj1_28_sim",
    "pairId": "mj1_28",
    "isSimilar": true,
    "category": "1月特訓①",
    "subCategory": "1月特訓①",
    "source": "1月特訓① 類題アタック（第8回【3】(1)）",
    "title": "【類題】第8回【3】(1)",
    "body": "妹の体重28kgはお母さんの体重の7/13。お母さんの体重は何kgですか。",
    "imgId": null,
    "problemImgId": null,
    "problemImgIds": [],
    "imgCaption": "",
    "aiFeedback3Points": true,
    "subQuestions": [
      {
        "id": "mj1_28_sim_q1",
        "label": "(1)",
        "prompt": "妹の体重28kgはお母さんの体重の7/13。お母さんの体重は何kgですか。",
        "type": "text",
        "answer": "52 kg",
        "answerDisplay": "52 kg",
        "modelAnswer": "52 kg",
        "rubric": [
          "模範解答：52 kg",
          "注意点：「もとにする量」に6/13をかけてしまう逆算ミス。"
        ],
        "trap": "「もとにする量」に6/13をかけてしまう逆算ミス。",
        "principle": "「お母さんの体重×7/13＝28kg」なので、28÷(7/13)＝28×13÷7＝52kg。割合が1未満ならもとにする量は28kgより必ず大きくなる。",
        "ironRule": "「もとにする量」に6/13をかけてしまう逆算ミス。",
        "aiFeedback3Points": true
      }
    ],
    "explanation": {
      "trap": "「もとにする量」に6/13をかけてしまう逆算ミス。",
      "principle": "「お母さんの体重×7/13＝28kg」なので、28÷(7/13)＝28×13÷7＝52kg。割合が1未満ならもとにする量は28kgより必ず大きくなる。",
      "ironRule": "ポイント：「お母さんの体重×7/13＝28kg」なので、28÷(7/13)＝28×13÷7＝52kg。割合が1未満ならもとにする量は28kgより必ず大きくなる。",
      "related": "本問へ戻って同じ解法・注意点を確かめよう。"
    }
  },
  {
    "id": "mj1_29",
    "pairId": "mj1_29_sim",
    "isSimilar": false,
    "category": "1月特訓①",
    "subCategory": "1月特訓①",
    "source": "1月特訓①（正月特訓模試 第8回【6】(1)）",
    "title": "第8回【6】(1)（本問）",
    "body": "正方形3つを組み合わせた図形（1辺8cm・全体16×16）の内側を半径2cmの円Oが1周するときの中心の移動長。",
    "imgId": null,
    "problemImgId": "mj1_r08_6_1",
    "problemImgIds": [
      "mj1_r08_6_1"
    ],
    "imgCaption": "第8回【6】(1) 問題図",
    "aiFeedback3Points": true,
    "subQuestions": [
      {
        "id": "mj1_29_q1",
        "label": "(1)",
        "prompt": "正方形3つを組み合わせた図形（1辺8cm・全体16×16）の内側を半径2cmの円Oが1周するときの中心の移動長。",
        "type": "text",
        "answer": "48 cm",
        "answerDisplay": "48 cm",
        "modelAnswer": "48 cm",
        "rubric": [
          "模範解答：48 cm",
          "解法骨子：中心が動ける各辺の長さを (辺−半径×2) または内角の直角分ずつ差し引いて合計する。"
        ],
        "trap": "外側を転がるときのおうぎ形の弧を内側にも足してしまう罠。",
        "principle": "中心が動ける各辺の長さを (辺−半径×2) または内角の直角分ずつ差し引いて合計する。",
        "ironRule": "中心が動ける各辺の長さを (辺−半径×2) または内角の直角分ずつ差し引いて合計する。",
        "aiFeedback3Points": true
      }
    ],
    "explanation": {
      "trap": "外側を転がるときのおうぎ形の弧を内側にも足してしまう罠。",
      "principle": "中心が動ける各辺の長さを (辺−半径×2) または内角の直角分ずつ差し引いて合計する。",
      "ironRule": "ポイント：中心が動ける各辺の長さを (辺−半径×2) または内角の直角分ずつ差し引いて合計する。",
      "related": "同じ狙い・落とし穴の類題にも続けて挑戦しよう。"
    }
  },
  {
    "id": "mj1_29_sim",
    "pairId": "mj1_29",
    "isSimilar": true,
    "category": "1月特訓①",
    "subCategory": "1月特訓①",
    "source": "1月特訓① 類題アタック（第8回【6】(1)）",
    "title": "【類題】第8回【6】(1)",
    "body": "縦12cm・横16cmの長方形の内側を半径2cmの円が1周するときの中心の道のりは？",
    "imgId": null,
    "problemImgId": null,
    "problemImgIds": [],
    "imgCaption": "",
    "aiFeedback3Points": true,
    "subQuestions": [
      {
        "id": "mj1_29_sim_q1",
        "label": "(1)",
        "prompt": "縦12cm・横16cmの長方形の内側を半径2cmの円が1周するときの中心の道のりは？",
        "type": "text",
        "answer": "40 cm（(8+12)×2）",
        "answerDisplay": "40 cm（(8+12)×2）",
        "modelAnswer": "40 cm（(8+12)×2）",
        "rubric": [
          "模範解答：40 cm（(8+12)×2）",
          "注意点：外側を転がるときのおうぎ形の弧を内側にも足してしまう罠。"
        ],
        "trap": "外側を転がるときのおうぎ形の弧を内側にも足してしまう罠。",
        "principle": "中心が動ける各辺の長さを (辺−半径×2) または内角の直角分ずつ差し引いて合計する。",
        "ironRule": "外側を転がるときのおうぎ形の弧を内側にも足してしまう罠。",
        "aiFeedback3Points": true
      }
    ],
    "explanation": {
      "trap": "外側を転がるときのおうぎ形の弧を内側にも足してしまう罠。",
      "principle": "中心が動ける各辺の長さを (辺−半径×2) または内角の直角分ずつ差し引いて合計する。",
      "ironRule": "ポイント：外側を転がるときのおうぎ形の弧を内側にも足してしまう罠。",
      "related": "本問へ戻って同じ解法・注意点を確かめよう。"
    }
  },
  {
    "id": "mj1_30",
    "pairId": "mj1_30_sim",
    "isSimilar": false,
    "category": "1月特訓①",
    "subCategory": "1月特訓①",
    "source": "1月特訓①（正月特訓模試 第8回【6】(2)）",
    "title": "第8回【6】(2)（本問）",
    "body": "同じ円Oが動いたあとの図形の面積。",
    "imgId": null,
    "problemImgId": "mj1_r08_6_1",
    "problemImgIds": [
      "mj1_r08_6_1"
    ],
    "imgCaption": "第8回【6】(2) 問題図",
    "aiFeedback3Points": true,
    "subQuestions": [
      {
        "id": "mj1_30_q1",
        "label": "(1)",
        "prompt": "同じ円Oが動いたあとの図形の面積。",
        "type": "text",
        "answer": "171.36 cm²",
        "answerDisplay": "171.36 cm²",
        "modelAnswer": "171.36 cm²",
        "rubric": [
          "模範解答：171.36 cm²",
          "解法骨子：図形全体の面積192cm²から、四隅の通れない領域（角1つ＝r²−πr²/4＝0.86）と中心の空白を引く。"
        ],
        "trap": "隅の丸み（2×2−2×2×3.14÷4）を引き忘れる罠。",
        "principle": "図形全体の面積192cm²から、四隅の通れない領域（角1つ＝r²−πr²/4＝0.86）と中心の空白を引く。",
        "ironRule": "図形全体の面積192cm²から、四隅の通れない領域（角1つ＝r²−πr²/4＝0.86）と中心の空白を引く。",
        "aiFeedback3Points": true
      }
    ],
    "explanation": {
      "trap": "隅の丸み（2×2−2×2×3.14÷4）を引き忘れる罠。",
      "principle": "図形全体の面積192cm²から、四隅の通れない領域（角1つ＝r²−πr²/4＝0.86）と中心の空白を引く。",
      "ironRule": "ポイント：図形全体の面積192cm²から、四隅の通れない領域（角1つ＝r²−πr²/4＝0.86）と中心の空白を引く。",
      "related": "同じ狙い・落とし穴の類題にも続けて挑戦しよう。"
    }
  },
  {
    "id": "mj1_30_sim",
    "pairId": "mj1_30",
    "isSimilar": true,
    "category": "1月特訓①",
    "subCategory": "1月特訓①",
    "source": "1月特訓① 類題アタック（第8回【6】(2)）",
    "title": "【類題】第8回【6】(2)",
    "body": "半径2cmの円が長方形の内側4隅を転がるとき、4隅で通れない面積の合計は？",
    "imgId": null,
    "problemImgId": null,
    "problemImgIds": [],
    "imgCaption": "",
    "aiFeedback3Points": true,
    "subQuestions": [
      {
        "id": "mj1_30_sim_q1",
        "label": "(1)",
        "prompt": "半径2cmの円が長方形の内側4隅を転がるとき、4隅で通れない面積の合計は？",
        "type": "text",
        "answer": "3.44 cm²（(4−3.14)×4）",
        "answerDisplay": "3.44 cm²（(4−3.14)×4）",
        "modelAnswer": "3.44 cm²（(4−3.14)×4）",
        "rubric": [
          "模範解答：3.44 cm²（(4−3.14)×4）",
          "注意点：隅の丸み（2×2−2×2×3.14÷4）を引き忘れる罠。"
        ],
        "trap": "隅の丸み（2×2−2×2×3.14÷4）を引き忘れる罠。",
        "principle": "図形全体の面積192cm²から、四隅の通れない領域（角1つ＝r²−πr²/4＝0.86）と中心の空白を引く。",
        "ironRule": "隅の丸み（2×2−2×2×3.14÷4）を引き忘れる罠。",
        "aiFeedback3Points": true
      }
    ],
    "explanation": {
      "trap": "隅の丸み（2×2−2×2×3.14÷4）を引き忘れる罠。",
      "principle": "図形全体の面積192cm²から、四隅の通れない領域（角1つ＝r²−πr²/4＝0.86）と中心の空白を引く。",
      "ironRule": "ポイント：隅の丸み（2×2−2×2×3.14÷4）を引き忘れる罠。",
      "related": "本問へ戻って同じ解法・注意点を確かめよう。"
    }
  },
  {
    "id": "mj1_31",
    "pairId": "mj1_31_sim",
    "isSimilar": false,
    "category": "1月特訓①",
    "subCategory": "1月特訓①",
    "source": "1月特訓①（正月特訓模試 第9回【2】(2)）",
    "title": "第9回【2】(2)（本問）",
    "body": "現在発行されている100円玉の重さはどれか（ア3.75g イ4.0g ウ4.5g エ4.8g オ7.0g）。",
    "imgId": null,
    "problemImgId": null,
    "problemImgIds": [],
    "imgCaption": "",
    "aiFeedback3Points": true,
    "subQuestions": [
      {
        "id": "mj1_31_q1",
        "label": "(1)",
        "prompt": "現在発行されている100円玉の重さはどれか（ア3.75g イ4.0g ウ4.5g エ4.8g オ7.0g）。",
        "type": "text",
        "answer": "エ（4.8g）",
        "answerDisplay": "エ（4.8g）",
        "modelAnswer": "エ（4.8g）",
        "rubric": [
          "模範解答：エ（4.8g）",
          "解法骨子：1円＝1g、100円＝4.8g（50円＝4g、500円＝7g）という基準量。"
        ],
        "trap": "100円玉と50円玉の重さ（4.8gと4.0g）を取り違える罠。",
        "principle": "1円＝1g、100円＝4.8g（50円＝4g、500円＝7g）という基準量。",
        "ironRule": "1円＝1g、100円＝4.8g（50円＝4g、500円＝7g）という基準量。",
        "aiFeedback3Points": true
      }
    ],
    "explanation": {
      "trap": "100円玉と50円玉の重さ（4.8gと4.0g）を取り違える罠。",
      "principle": "1円＝1g、100円＝4.8g（50円＝4g、500円＝7g）という基準量。",
      "ironRule": "ポイント：1円＝1g、100円＝4.8g（50円＝4g、500円＝7g）という基準量。",
      "related": "同じ狙い・落とし穴の類題にも続けて挑戦しよう。"
    }
  },
  {
    "id": "mj1_31_sim",
    "pairId": "mj1_31",
    "isSimilar": true,
    "category": "1月特訓①",
    "subCategory": "1月特訓①",
    "source": "1月特訓① 類題アタック（第9回【2】(2)）",
    "title": "【類題】第9回【2】(2)",
    "body": "500円玉の重さに最も近いものはどれか。",
    "imgId": null,
    "problemImgId": null,
    "problemImgIds": [],
    "imgCaption": "",
    "aiFeedback3Points": true,
    "subQuestions": [
      {
        "id": "mj1_31_sim_q1",
        "label": "(1)",
        "prompt": "500円玉の重さに最も近いものはどれか。",
        "type": "text",
        "answer": "約7.0g（1円玉約7枚分）",
        "answerDisplay": "約7.0g（1円玉約7枚分）",
        "modelAnswer": "約7.0g（1円玉約7枚分）",
        "rubric": [
          "模範解答：約7.0g（1円玉約7枚分）",
          "注意点：100円玉と50円玉の重さ（4.8gと4.0g）を取り違える罠。"
        ],
        "trap": "100円玉と50円玉の重さ（4.8gと4.0g）を取り違える罠。",
        "principle": "1円＝1g、100円＝4.8g（50円＝4g、500円＝7g）という基準量。",
        "ironRule": "100円玉と50円玉の重さ（4.8gと4.0g）を取り違える罠。",
        "aiFeedback3Points": true
      }
    ],
    "explanation": {
      "trap": "100円玉と50円玉の重さ（4.8gと4.0g）を取り違える罠。",
      "principle": "1円＝1g、100円＝4.8g（50円＝4g、500円＝7g）という基準量。",
      "ironRule": "ポイント：100円玉と50円玉の重さ（4.8gと4.0g）を取り違える罠。",
      "related": "本問へ戻って同じ解法・注意点を確かめよう。"
    }
  },
  {
    "id": "mj1_32",
    "pairId": "mj1_32_sim",
    "isSimilar": false,
    "category": "1月特訓①",
    "subCategory": "1月特訓①",
    "source": "1月特訓①（正月特訓模試 第9回【2】(5)）",
    "title": "第9回【2】(5)（本問）",
    "body": "500個を180円で仕入れ25個傷み。残り475個を210円と192円で売ったとき大きい方の個数。",
    "imgId": null,
    "problemImgId": null,
    "problemImgIds": [],
    "imgCaption": "",
    "aiFeedback3Points": true,
    "subQuestions": [
      {
        "id": "mj1_32_q1",
        "label": "(1)",
        "prompt": "500個を180円で仕入れ25個傷み。残り475個を210円と192円で売ったとき大きい方の個数。",
        "type": "text",
        "answer": "242個",
        "answerDisplay": "242個",
        "modelAnswer": "242個",
        "rubric": [
          "模範解答：242個",
          "解法骨子：つるかめ算で「全部192円だった場合」との差を18円差で割る。"
        ],
        "trap": "傷んだ個数（売り物にならない分）を売り個数に含めてしまう罠。",
        "principle": "売上475個分を「全部192円だった場合」と仮定して差額を出し、単価差（210−192＝18円）で割って210円で売った個数を求める（つるかめ算）。",
        "ironRule": "つるかめ算で「全部192円だった場合」との差を18円差で割る。",
        "aiFeedback3Points": true
      }
    ],
    "explanation": {
      "trap": "傷んだ個数（売り物にならない分）を売り個数に含めてしまう罠。",
      "principle": "売上475個分を「全部192円だった場合」と仮定して差額を出し、単価差（210−192＝18円）で割って210円で売った個数を求める（つるかめ算）。",
      "ironRule": "ポイント：売上475個分を「全部192円だった場合」と仮定して差額を出し、単価差（210−192＝18円）で割って210円で売った個数を求める（つるかめ算）。",
      "related": "同じ狙い・落とし穴の類題にも続けて挑戦しよう。"
    }
  },
  {
    "id": "mj1_32_sim",
    "pairId": "mj1_32",
    "isSimilar": true,
    "category": "1月特訓①",
    "subCategory": "1月特訓①",
    "source": "1月特訓① 類題アタック（第9回【2】(5)）",
    "title": "【類題】第9回【2】(5)",
    "body": "200個を1個100円で仕入れ10個傷んだ。残りを130円と110円で売って総売上22700円なら、130円は何個？",
    "imgId": null,
    "problemImgId": null,
    "problemImgIds": [],
    "imgCaption": "",
    "aiFeedback3Points": true,
    "subQuestions": [
      {
        "id": "mj1_32_sim_q1",
        "label": "(1)",
        "prompt": "200個を1個100円で仕入れ10個傷んだ。残りを130円と110円で売って総売上22700円なら、130円は何個？",
        "type": "text",
        "answer": "90個（(22700−20900)÷20）",
        "answerDisplay": "90個（(22700−20900)÷20）",
        "modelAnswer": "90個（(22700−20900)÷20）",
        "rubric": [
          "模範解答：90個（(22700−20900)÷20）",
          "注意点：傷んだ個数（売り物にならない分）を売り個数に含めてしまう罠。"
        ],
        "trap": "傷んだ個数（売り物にならない分）を売り個数に含めてしまう罠。",
        "principle": "残り190個が全部110円なら 190×110＝20900円。実際との差 22700−20900＝1800円 を単価差20円で割ると 130円は90個。",
        "ironRule": "傷んだ個数（売り物にならない分）を売り個数に含めてしまう罠。",
        "aiFeedback3Points": true
      }
    ],
    "explanation": {
      "trap": "傷んだ個数（売り物にならない分）を売り個数に含めてしまう罠。",
      "principle": "残り190個が全部110円なら 190×110＝20900円。実際との差 22700−20900＝1800円 を単価差20円で割ると 130円は90個。",
      "ironRule": "ポイント：残り190個が全部110円なら 190×110＝20900円。実際との差 22700−20900＝1800円 を単価差20円で割ると 130円は90個。",
      "related": "本問へ戻って同じ解法・注意点を確かめよう。"
    }
  },
  {
    "id": "mj1_33",
    "pairId": "mj1_33_sim",
    "isSimilar": false,
    "category": "1月特訓①",
    "subCategory": "1月特訓①",
    "source": "1月特訓①（正月特訓模試 第10回【3】(6)）",
    "title": "第10回【3】(6)（本問）",
    "body": "正方形ABCDの中の線分が作る角 x の大きさ。",
    "imgId": null,
    "problemImgId": "mj1_r10_3_6",
    "problemImgIds": [
      "mj1_r10_3_6"
    ],
    "imgCaption": "第10回【3】(6) 問題図",
    "aiFeedback3Points": true,
    "subQuestions": [
      {
        "id": "mj1_33_q1",
        "label": "(1)",
        "prompt": "正方形ABCDの中の線分が作る角 x の大きさ。",
        "type": "text",
        "answer": "66°",
        "answerDisplay": "66°",
        "modelAnswer": "66°",
        "rubric": [
          "模範解答：66°",
          "解法骨子：正方形の対角線45°と直角90°、三角形の内角和180°を使って逆算する。"
        ],
        "trap": "45°の対角線の角を見落として式が立たない罠。",
        "principle": "正方形の対角線45°と直角90°、三角形の内角和180°を使って逆算する。",
        "ironRule": "正方形の対角線45°と直角90°、三角形の内角和180°を使って逆算する。",
        "aiFeedback3Points": true
      }
    ],
    "explanation": {
      "trap": "45°の対角線の角を見落として式が立たない罠。",
      "principle": "正方形の対角線45°と直角90°、三角形の内角和180°を使って逆算する。",
      "ironRule": "ポイント：正方形の対角線45°と直角90°、三角形の内角和180°を使って逆算する。",
      "related": "同じ狙い・落とし穴の類題にも続けて挑戦しよう。"
    }
  },
  {
    "id": "mj1_33_sim",
    "pairId": "mj1_33",
    "isSimilar": true,
    "category": "1月特訓①",
    "subCategory": "1月特訓①",
    "source": "1月特訓① 類題アタック（第10回【3】(6)）",
    "title": "【類題】第10回【3】(6)",
    "body": "正方形ABCDで、対角線ACと辺BCからの角25°の線が交わるとき、できる鈍角は？",
    "imgId": null,
    "problemImgId": null,
    "problemImgIds": [],
    "imgCaption": "",
    "aiFeedback3Points": true,
    "subQuestions": [
      {
        "id": "mj1_33_sim_q1",
        "label": "(1)",
        "prompt": "正方形ABCDで、対角線ACと辺BCからの角25°の線が交わるとき、できる鈍角は？",
        "type": "text",
        "answer": "110°（180−(45+25)）",
        "answerDisplay": "110°（180−(45+25)）",
        "modelAnswer": "110°（180−(45+25)）",
        "rubric": [
          "模範解答：110°（180−(45+25)）",
          "注意点：45°の対角線の角を見落として式が立たない罠。"
        ],
        "trap": "45°の対角線の角を見落として式が立たない罠。",
        "principle": "正方形の対角線45°と直角90°、三角形の内角和180°を使って逆算する。",
        "ironRule": "45°の対角線の角を見落として式が立たない罠。",
        "aiFeedback3Points": true
      }
    ],
    "explanation": {
      "trap": "45°の対角線の角を見落として式が立たない罠。",
      "principle": "正方形の対角線45°と直角90°、三角形の内角和180°を使って逆算する。",
      "ironRule": "ポイント：45°の対角線の角を見落として式が立たない罠。",
      "related": "本問へ戻って同じ解法・注意点を確かめよう。"
    }
  },
  {
    "id": "mj1_34",
    "pairId": "mj1_34_sim",
    "isSimilar": false,
    "category": "1月特訓①",
    "subCategory": "1月特訓①",
    "source": "1月特訓①（正月特訓模試 第11回【3】(6)）",
    "title": "第11回【3】(6)（本問）",
    "body": "2023年1月1日は日曜日。2024年1月1日は何曜日か。",
    "imgId": null,
    "problemImgId": null,
    "problemImgIds": [],
    "imgCaption": "",
    "aiFeedback3Points": true,
    "subQuestions": [
      {
        "id": "mj1_34_q1",
        "label": "(1)",
        "prompt": "2023年1月1日は日曜日。2024年1月1日は何曜日か。",
        "type": "text",
        "answer": "月曜日",
        "answerDisplay": "月曜日",
        "modelAnswer": "月曜日",
        "rubric": [
          "模範解答：月曜日",
          "解法骨子：2023年は平年（365日）。365÷7＝52余り1なので、曜日は1つ進む。"
        ],
        "trap": "うるう年（2月29日あり）で2日進むことと平年の1日進みを混同する罠。",
        "principle": "2023年は平年（365日）。365÷7＝52余り1なので、曜日は1つ進む。",
        "ironRule": "2023年は平年（365日）。365÷7＝52余り1なので、曜日は1つ進む。",
        "aiFeedback3Points": true
      }
    ],
    "explanation": {
      "trap": "うるう年（2月29日あり）で2日進むことと平年の1日進みを混同する罠。",
      "principle": "2023年は平年（365日）。365÷7＝52余り1なので、曜日は1つ進む。",
      "ironRule": "ポイント：2023年は平年（365日）。365÷7＝52余り1なので、曜日は1つ進む。",
      "related": "同じ狙い・落とし穴の類題にも続けて挑戦しよう。"
    }
  },
  {
    "id": "mj1_34_sim",
    "pairId": "mj1_34",
    "isSimilar": true,
    "category": "1月特訓①",
    "subCategory": "1月特訓①",
    "source": "1月特訓① 類題アタック（第11回【3】(6)）",
    "title": "【類題】第11回【3】(6)",
    "body": "2024年（うるう年）の1月1日が月曜日のとき、2025年1月1日は何曜日？",
    "imgId": null,
    "problemImgId": null,
    "problemImgIds": [],
    "imgCaption": "",
    "aiFeedback3Points": true,
    "subQuestions": [
      {
        "id": "mj1_34_sim_q1",
        "label": "(1)",
        "prompt": "2024年（うるう年）の1月1日が月曜日のとき、2025年1月1日は何曜日？",
        "type": "text",
        "answer": "水曜日（366÷7＝52余り2）",
        "answerDisplay": "水曜日（366÷7＝52余り2）",
        "modelAnswer": "水曜日（366÷7＝52余り2）",
        "rubric": [
          "模範解答：水曜日（366÷7＝52余り2）",
          "注意点：うるう年（2月29日あり）で2日進むことと平年の1日進みを混同する罠。"
        ],
        "trap": "うるう年（2月29日あり）で2日進むことと平年の1日進みを混同する罠。",
        "principle": "2023年は平年（365日）。365÷7＝52余り1なので、曜日は1つ進む。",
        "ironRule": "うるう年（2月29日あり）で2日進むことと平年の1日進みを混同する罠。",
        "aiFeedback3Points": true
      }
    ],
    "explanation": {
      "trap": "うるう年（2月29日あり）で2日進むことと平年の1日進みを混同する罠。",
      "principle": "2023年は平年（365日）。365÷7＝52余り1なので、曜日は1つ進む。",
      "ironRule": "ポイント：うるう年（2月29日あり）で2日進むことと平年の1日進みを混同する罠。",
      "related": "本問へ戻って同じ解法・注意点を確かめよう。"
    }
  },
  {
    "id": "mj1_35",
    "pairId": "mj1_35_sim",
    "isSimilar": false,
    "category": "1月特訓①",
    "subCategory": "1月特訓①",
    "source": "1月特訓①（正月特訓模試 第12回【1】(1)）",
    "title": "第12回【1】(1)（本問）",
    "body": "198 ÷ (12 − 9) ÷ 6 − 2 を計算しなさい。",
    "imgId": null,
    "problemImgId": null,
    "problemImgIds": [],
    "imgCaption": "",
    "aiFeedback3Points": true,
    "subQuestions": [
      {
        "id": "mj1_35_q1",
        "label": "(1)",
        "prompt": "198 ÷ (12 − 9) ÷ 6 − 2 を計算しなさい。",
        "type": "text",
        "answer": "9（※答案19/7は引き算ミス）",
        "answerDisplay": "9（※答案19/7は引き算ミス）",
        "modelAnswer": "9（※答案19/7は引き算ミス）",
        "rubric": [
          "模範解答：9（※答案19/7は引き算ミス）",
          "解法骨子：12−9=3 → 198÷3=66 → 66÷6=11 → 11−2=9。"
        ],
        "trap": "12−9を7と書き間違え、最初の括弧内で連鎖ミスする罠。",
        "principle": "12−9=3 → 198÷3=66 → 66÷6=11 → 11−2=9。",
        "ironRule": "12−9=3 → 198÷3=66 → 66÷6=11 → 11−2=9。",
        "aiFeedback3Points": true
      }
    ],
    "explanation": {
      "trap": "12−9を7と書き間違え、最初の括弧内で連鎖ミスする罠。",
      "principle": "12−9=3 → 198÷3=66 → 66÷6=11 → 11−2=9。",
      "ironRule": "ポイント：12−9=3 → 198÷3=66 → 66÷6=11 → 11−2=9。",
      "related": "同じ狙い・落とし穴の類題にも続けて挑戦しよう。"
    }
  },
  {
    "id": "mj1_35_sim",
    "pairId": "mj1_35",
    "isSimilar": true,
    "category": "1月特訓①",
    "subCategory": "1月特訓①",
    "source": "1月特訓① 類題アタック（第12回【1】(1)）",
    "title": "【類題】第12回【1】(1)",
    "body": "144 ÷ (11 − 7) ÷ 3 − 5 を計算しなさい。",
    "imgId": null,
    "problemImgId": null,
    "problemImgIds": [],
    "imgCaption": "",
    "aiFeedback3Points": true,
    "subQuestions": [
      {
        "id": "mj1_35_sim_q1",
        "label": "(1)",
        "prompt": "144 ÷ (11 − 7) ÷ 3 − 5 を計算しなさい。",
        "type": "text",
        "answer": "7（144÷4÷3−5）",
        "answerDisplay": "7（144÷4÷3−5）",
        "modelAnswer": "7（144÷4÷3−5）",
        "rubric": [
          "模範解答：7（144÷4÷3−5）",
          "注意点：12−9を7と書き間違え、最初の括弧内で連鎖ミスする罠。"
        ],
        "trap": "12−9を7と書き間違え、最初の括弧内で連鎖ミスする罠。",
        "principle": "12−9=3 → 198÷3=66 → 66÷6=11 → 11−2=9。",
        "ironRule": "12−9を7と書き間違え、最初の括弧内で連鎖ミスする罠。",
        "aiFeedback3Points": true
      }
    ],
    "explanation": {
      "trap": "12−9を7と書き間違え、最初の括弧内で連鎖ミスする罠。",
      "principle": "12−9=3 → 198÷3=66 → 66÷6=11 → 11−2=9。",
      "ironRule": "ポイント：12−9を7と書き間違え、最初の括弧内で連鎖ミスする罠。",
      "related": "本問へ戻って同じ解法・注意点を確かめよう。"
    }
  },
  {
    "id": "mj1_36",
    "pairId": "mj1_36_sim",
    "isSimilar": false,
    "category": "1月特訓①",
    "subCategory": "1月特訓①",
    "source": "1月特訓①（正月特訓模試 第12回【1】(4)）",
    "title": "第12回【1】(4)（本問）",
    "body": "1.2 − 0.8 ÷ (5/6 + 1.5) × 7/9 を計算しなさい。",
    "imgId": null,
    "problemImgId": null,
    "problemImgIds": [],
    "imgCaption": "",
    "aiFeedback3Points": true,
    "subQuestions": [
      {
        "id": "mj1_36_q1",
        "label": "(1)",
        "prompt": "1.2 − 0.8 ÷ (5/6 + 1.5) × 7/9 を計算しなさい。",
        "type": "text",
        "answer": "14/15",
        "answerDisplay": "14/15",
        "modelAnswer": "14/15",
        "rubric": [
          "模範解答：14/15",
          "解法骨子：5/6+3/2=7/3 → 4/5 × 3/7 × 7/9 = 4/15 → 6/5−4/15=14/15。"
        ],
        "trap": "括弧内の通分とわり算の逆数化で順番を誤る罠。",
        "principle": "5/6+3/2=7/3 → 4/5 × 3/7 × 7/9 = 4/15 → 6/5−4/15=14/15。",
        "ironRule": "5/6+3/2=7/3 → 4/5 × 3/7 × 7/9 = 4/15 → 6/5−4/15=14/15。",
        "aiFeedback3Points": true
      }
    ],
    "explanation": {
      "trap": "括弧内の通分とわり算の逆数化で順番を誤る罠。",
      "principle": "5/6+3/2=7/3 → 4/5 × 3/7 × 7/9 = 4/15 → 6/5−4/15=14/15。",
      "ironRule": "ポイント：5/6+3/2=7/3 → 4/5 × 3/7 × 7/9 = 4/15 → 6/5−4/15=14/15。",
      "related": "同じ狙い・落とし穴の類題にも続けて挑戦しよう。"
    }
  },
  {
    "id": "mj1_36_sim",
    "pairId": "mj1_36",
    "isSimilar": true,
    "category": "1月特訓①",
    "subCategory": "1月特訓①",
    "source": "1月特訓① 類題アタック（第12回【1】(4)）",
    "title": "【類題】第12回【1】(4)",
    "body": "1.5 − 0.6 ÷ (1/2 + 1.5) × 5/6 を計算しなさい。",
    "imgId": null,
    "problemImgId": null,
    "problemImgIds": [],
    "imgCaption": "",
    "aiFeedback3Points": true,
    "subQuestions": [
      {
        "id": "mj1_36_sim_q1",
        "label": "(1)",
        "prompt": "1.5 − 0.6 ÷ (1/2 + 1.5) × 5/6 を計算しなさい。",
        "type": "text",
        "answer": "5/4（3/2 − 1/4）",
        "answerDisplay": "5/4（3/2 − 1/4）",
        "modelAnswer": "5/4（3/2 − 1/4）",
        "rubric": [
          "模範解答：5/4（3/2 − 1/4）",
          "注意点：括弧内の通分とわり算の逆数化で順番を誤る罠。"
        ],
        "trap": "括弧内の通分とわり算の逆数化で順番を誤る罠。",
        "principle": "5/6+3/2=7/3 → 4/5 × 3/7 × 7/9 = 4/15 → 6/5−4/15=14/15。",
        "ironRule": "括弧内の通分とわり算の逆数化で順番を誤る罠。",
        "aiFeedback3Points": true
      }
    ],
    "explanation": {
      "trap": "括弧内の通分とわり算の逆数化で順番を誤る罠。",
      "principle": "5/6+3/2=7/3 → 4/5 × 3/7 × 7/9 = 4/15 → 6/5−4/15=14/15。",
      "ironRule": "ポイント：括弧内の通分とわり算の逆数化で順番を誤る罠。",
      "related": "本問へ戻って同じ解法・注意点を確かめよう。"
    }
  },
  {
    "id": "mj1_37",
    "pairId": "mj1_37_sim",
    "isSimilar": false,
    "category": "1月特訓①",
    "subCategory": "1月特訓①",
    "source": "1月特訓①（正月特訓模試 第12回【2】(2)）",
    "title": "第12回【2】(2)（本問）",
    "body": "千円札の長辺の長さの範囲（ア128〜138mm イ138〜148mm ウ148〜158mm エ158〜168mm）。",
    "imgId": null,
    "problemImgId": null,
    "problemImgIds": [],
    "imgCaption": "",
    "aiFeedback3Points": true,
    "subQuestions": [
      {
        "id": "mj1_37_q1",
        "label": "(1)",
        "prompt": "千円札の長辺の長さの範囲（ア128〜138mm イ138〜148mm ウ148〜158mm エ158〜168mm）。",
        "type": "text",
        "answer": "ウ（148〜158mm）",
        "answerDisplay": "ウ（148〜158mm）",
        "modelAnswer": "ウ（148〜158mm）",
        "rubric": [
          "模範解答：ウ（148〜158mm）",
          "解法骨子：千円札はおよそ 76mm × 150mm。"
        ],
        "trap": "千円札(約150mm)と一万円札(約160mm)を取り違える罠。",
        "principle": "千円札・五千円札・一万円札は縦76mmが共通で、横は千円札が約150mm、五千円札が約155mm、一万円札が約160mm（身近な基準長として覚えておくと強い）。",
        "ironRule": "千円札はおよそ 76mm × 150mm。",
        "aiFeedback3Points": true
      }
    ],
    "explanation": {
      "trap": "千円札(約150mm)と一万円札(約160mm)を取り違える罠。",
      "principle": "千円札・五千円札・一万円札は縦76mmが共通で、横は千円札が約150mm、五千円札が約155mm、一万円札が約160mm（身近な基準長として覚えておくと強い）。",
      "ironRule": "ポイント：千円札・五千円札・一万円札は縦76mmが共通で、横は千円札が約150mm、五千円札が約155mm、一万円札が約160mm（身近な基準長として覚えておくと強い）。",
      "related": "同じ狙い・落とし穴の類題にも続けて挑戦しよう。"
    }
  },
  {
    "id": "mj1_37_sim",
    "pairId": "mj1_37",
    "isSimilar": true,
    "category": "1月特訓①",
    "subCategory": "1月特訓①",
    "source": "1月特訓① 類題アタック（第12回【2】(2)）",
    "title": "【類題】第12回【2】(2)",
    "body": "一万円札の長辺（約160mm）の範囲として最も適切なのはどれか。",
    "imgId": null,
    "problemImgId": null,
    "problemImgIds": [],
    "imgCaption": "",
    "aiFeedback3Points": true,
    "subQuestions": [
      {
        "id": "mj1_37_sim_q1",
        "label": "(1)",
        "prompt": "一万円札の長辺（約160mm）の範囲として最も適切なのはどれか。",
        "type": "text",
        "answer": "158〜168mm",
        "answerDisplay": "158〜168mm",
        "modelAnswer": "158〜168mm",
        "rubric": [
          "模範解答：158〜168mm",
          "注意点：千円札(約150mm)と一万円札(約160mm)を取り違える罠。"
        ],
        "trap": "千円札(約150mm)と一万円札(約160mm)を取り違える罠。",
        "principle": "紙幣の横の長さは千円150mm→五千円155mm→一万円160mmと5mm刻み。150mm（定規1本分）を基準にすると選択肢を即絞り込める。",
        "ironRule": "千円札(約150mm)と一万円札(約160mm)を取り違える罠。",
        "aiFeedback3Points": true
      }
    ],
    "explanation": {
      "trap": "千円札(約150mm)と一万円札(約160mm)を取り違える罠。",
      "principle": "紙幣の横の長さは千円150mm→五千円155mm→一万円160mmと5mm刻み。150mm（定規1本分）を基準にすると選択肢を即絞り込める。",
      "ironRule": "ポイント：紙幣の横の長さは千円150mm→五千円155mm→一万円160mmと5mm刻み。150mm（定規1本分）を基準にすると選択肢を即絞り込める。",
      "related": "本問へ戻って同じ解法・注意点を確かめよう。"
    }
  },
  {
    "id": "mj1_38",
    "pairId": "mj1_38_sim",
    "isSimilar": false,
    "category": "1月特訓①",
    "subCategory": "1月特訓①",
    "source": "1月特訓①（正月特訓模試 第12回【2】(4)）",
    "title": "第12回【2】(4)（本問）",
    "body": "正方形を3回二つ折りにして直角三角形を作り、A-Bで切って広げた形を解答欄に描く。",
    "imgId": null,
    "problemImgId": "mj1_r12_2_4",
    "problemImgIds": [
      "mj1_r12_2_4"
    ],
    "imgCaption": "第12回【2】(4) 問題図",
    "aiFeedback3Points": true,
    "subQuestions": [
      {
        "id": "mj1_38_q1",
        "label": "(1)",
        "prompt": "正方形を3回二つ折りにして直角三角形を作り、A-Bで切って広げた形を解答欄に描く。",
        "type": "text",
        "answer": "中央にひし形の穴があいた形（確認図参照）",
        "answerDisplay": "中央にひし形の穴があいた形（確認図参照）",
        "modelAnswer": "中央にひし形の穴があいた形（確認図参照）",
        "rubric": [
          "模範解答：中央にひし形の穴があいた形（確認図参照）",
          "解法骨子：折った中心角（直角側）の切り取りは、広げると対称なひし形の穴になる。"
        ],
        "trap": "広げたときの対称軸の本数と、切る線の位置（中心側か外側か）を取り違える罠。",
        "principle": "紙を3回二つ折りにして重ねた層（8枚分）ごと切るため、折った中心角（直角側）を直線で切り落とすと広げたときに線対称なひし形の穴が開く。",
        "ironRule": "折った中心角（直角側）の切り取りは、広げると対称なひし形の穴になる。",
        "aiFeedback3Points": true
      }
    ],
    "explanation": {
      "trap": "広げたときの対称軸の本数と、切る線の位置（中心側か外側か）を取り違える罠。",
      "principle": "紙を3回二つ折りにして重ねた層（8枚分）ごと切るため、折った中心角（直角側）を直線で切り落とすと広げたときに線対称なひし形の穴が開く。",
      "ironRule": "ポイント：紙を3回二つ折りにして重ねた層（8枚分）ごと切るため、折った中心角（直角側）を直線で切り落とすと広げたときに線対称なひし形の穴が開く。",
      "related": "同じ狙い・落とし穴の類題にも続けて挑戦しよう。"
    }
  },
  {
    "id": "mj1_38_sim",
    "pairId": "mj1_38",
    "isSimilar": true,
    "category": "1月特訓①",
    "subCategory": "1月特訓①",
    "source": "1月特訓① 類題アタック（第12回【2】(4)）",
    "title": "【類題】第12回【2】(4)",
    "body": "同じように3回折って辺の角を小さく直線で切ると、広げたときに中央は何角形の穴になるか。",
    "imgId": null,
    "problemImgId": null,
    "problemImgIds": [],
    "imgCaption": "",
    "aiFeedback3Points": true,
    "subQuestions": [
      {
        "id": "mj1_38_sim_q1",
        "label": "(1)",
        "prompt": "同じように3回折って辺の角を小さく直線で切ると、広げたときに中央は何角形の穴になるか。",
        "type": "text",
        "answer": "正方形（またはひし形）の穴",
        "answerDisplay": "正方形（またはひし形）の穴",
        "modelAnswer": "正方形（またはひし形）の穴",
        "rubric": [
          "模範解答：正方形（またはひし形）の穴",
          "注意点：広げたときの対称軸の本数と、切る線の位置（中心側か外側か）を取り違える罠。"
        ],
        "trap": "広げたときの対称軸の本数と、切る線の位置（中心側か外側か）を取り違える罠。",
        "principle": "3回折った角を直線で切ると、切り口が折り目で鏡映しにコピーされて対称な多角形（中心角ならひし形・正方形系、辺の途中なら複数の穴）になる。",
        "ironRule": "広げたときの対称軸の本数と、切る線の位置（中心側か外側か）を取り違える罠。",
        "aiFeedback3Points": true
      }
    ],
    "explanation": {
      "trap": "広げたときの対称軸の本数と、切る線の位置（中心側か外側か）を取り違える罠。",
      "principle": "3回折った角を直線で切ると、切り口が折り目で鏡映しにコピーされて対称な多角形（中心角ならひし形・正方形系、辺の途中なら複数の穴）になる。",
      "ironRule": "ポイント：3回折った角を直線で切ると、切り口が折り目で鏡映しにコピーされて対称な多角形（中心角ならひし形・正方形系、辺の途中なら複数の穴）になる。",
      "related": "本問へ戻って同じ解法・注意点を確かめよう。"
    }
  },
  {
    "id": "mj1_39",
    "pairId": "mj1_39_sim",
    "isSimilar": false,
    "category": "1月特訓①",
    "subCategory": "1月特訓①",
    "source": "1月特訓①（正月特訓模試 第12回【8】(1)）",
    "title": "第12回【8】(1)（本問）",
    "body": "AはP→Q、BはQ→Pで同時出発。6分後に出会い、4分後にAがQ通過、さらに14分後に再会。A:Bの速さの比。",
    "imgId": null,
    "problemImgId": "mj1_r12_8",
    "problemImgIds": [
      "mj1_r12_8"
    ],
    "imgCaption": "第12回【8】(1) 問題図",
    "aiFeedback3Points": true,
    "subQuestions": [
      {
        "id": "mj1_39_q1",
        "label": "(1)",
        "prompt": "AはP→Q、BはQ→Pで同時出発。6分後に出会い、4分後にAがQ通過、さらに14分後に再会。A:Bの速さの比。",
        "type": "text",
        "answer": "3:2",
        "answerDisplay": "3:2",
        "modelAnswer": "3:2",
        "rubric": [
          "模範解答：3:2",
          "解法骨子：Bが6分で進んだ距離をAが4分で進んだ → 時間比 B:A=6:4=3:2、よって速さの比 A:B=3:2。"
        ],
        "trap": "時間比をそのまま速さの比にして逆転させてしまう罠。",
        "principle": "Bが6分で進んだ距離をAが4分で進んだ → 時間比 B:A=6:4=3:2、よって速さの比 A:B=3:2。",
        "ironRule": "Bが6分で進んだ距離をAが4分で進んだ → 時間比 B:A=6:4=3:2、よって速さの比 A:B=3:2。",
        "aiFeedback3Points": true
      }
    ],
    "explanation": {
      "trap": "時間比をそのまま速さの比にして逆転させてしまう罠。",
      "principle": "Bが6分で進んだ距離をAが4分で進んだ → 時間比 B:A=6:4=3:2、よって速さの比 A:B=3:2。",
      "ironRule": "ポイント：Bが6分で進んだ距離をAが4分で進んだ → 時間比 B:A=6:4=3:2、よって速さの比 A:B=3:2。",
      "related": "同じ狙い・落とし穴の類題にも続けて挑戦しよう。"
    }
  },
  {
    "id": "mj1_39_sim",
    "pairId": "mj1_39",
    "isSimilar": true,
    "category": "1月特訓①",
    "subCategory": "1月特訓①",
    "source": "1月特訓① 類題アタック（第12回【8】(1)）",
    "title": "【類題】第12回【8】(1)",
    "body": "同時に向かい合って出発し10分後に出会い、その5分後にAが相手の出発点に着いた。A:Bの速さの比は？",
    "imgId": null,
    "problemImgId": null,
    "problemImgIds": [],
    "imgCaption": "",
    "aiFeedback3Points": true,
    "subQuestions": [
      {
        "id": "mj1_39_sim_q1",
        "label": "(1)",
        "prompt": "同時に向かい合って出発し10分後に出会い、その5分後にAが相手の出発点に着いた。A:Bの速さの比は？",
        "type": "text",
        "answer": "2:1（時間比 A:B=5:10=1:2）",
        "answerDisplay": "2:1（時間比 A:B=5:10=1:2）",
        "modelAnswer": "2:1（時間比 A:B=5:10=1:2）",
        "rubric": [
          "模範解答：2:1（時間比 A:B=5:10=1:2）",
          "注意点：時間比をそのまま速さの比にして逆転させてしまう罠。"
        ],
        "trap": "時間比をそのまま速さの比にして逆転させてしまう罠。",
        "principle": "Bが6分で進んだ距離をAが4分で進んだ → 時間比 B:A=6:4=3:2、よって速さの比 A:B=3:2。",
        "ironRule": "時間比をそのまま速さの比にして逆転させてしまう罠。",
        "aiFeedback3Points": true
      }
    ],
    "explanation": {
      "trap": "時間比をそのまま速さの比にして逆転させてしまう罠。",
      "principle": "Bが6分で進んだ距離をAが4分で進んだ → 時間比 B:A=6:4=3:2、よって速さの比 A:B=3:2。",
      "ironRule": "ポイント：時間比をそのまま速さの比にして逆転させてしまう罠。",
      "related": "本問へ戻って同じ解法・注意点を確かめよう。"
    }
  },
  {
    "id": "mj1_40",
    "pairId": "mj1_40_sim",
    "isSimilar": false,
    "category": "1月特訓①",
    "subCategory": "1月特訓①",
    "source": "1月特訓①（正月特訓模試 第12回【8】(2)）",
    "title": "第12回【8】(2)（本問）",
    "body": "BがP地点を通過してから再びAとすれちがうまでに何分かかるか。",
    "imgId": null,
    "problemImgId": "mj1_r12_8",
    "problemImgIds": [
      "mj1_r12_8"
    ],
    "imgCaption": "第12回【8】(2) 問題図",
    "aiFeedback3Points": true,
    "subQuestions": [
      {
        "id": "mj1_40_q1",
        "label": "(1)",
        "prompt": "BがP地点を通過してから再びAとすれちがうまでに何分かかるか。",
        "type": "text",
        "answer": "9分",
        "answerDisplay": "9分",
        "modelAnswer": "9分",
        "rubric": [
          "模範解答：9分",
          "解法骨子：速さの比3:2よりBがP着は出発後6+9=15分後。再会は6+4+14=24分後。よって24−15=9分。"
        ],
        "trap": "Aの通過時刻とBの通過時刻を同じにして引き忘れる罠。",
        "principle": "速さの比3:2よりBがP着は出発後6+9=15分後。再会は6+4+14=24分後。よって24−15=9分。",
        "ironRule": "速さの比3:2よりBがP着は出発後6+9=15分後。再会は6+4+14=24分後。よって24−15=9分。",
        "aiFeedback3Points": true
      }
    ],
    "explanation": {
      "trap": "Aの通過時刻とBの通過時刻を同じにして引き忘れる罠。",
      "principle": "速さの比3:2よりBがP着は出発後6+9=15分後。再会は6+4+14=24分後。よって24−15=9分。",
      "ironRule": "ポイント：速さの比3:2よりBがP着は出発後6+9=15分後。再会は6+4+14=24分後。よって24−15=9分。",
      "related": "同じ狙い・落とし穴の類題にも続けて挑戦しよう。"
    }
  },
  {
    "id": "mj1_40_sim",
    "pairId": "mj1_40",
    "isSimilar": true,
    "category": "1月特訓①",
    "subCategory": "1月特訓①",
    "source": "1月特訓① 類題アタック（第12回【8】(2)）",
    "title": "【類題】第12回【8】(2)",
    "body": "速さの比3:2で、Aが6分で走る距離をBは何分で走るか。",
    "imgId": null,
    "problemImgId": null,
    "problemImgIds": [],
    "imgCaption": "",
    "aiFeedback3Points": true,
    "subQuestions": [
      {
        "id": "mj1_40_sim_q1",
        "label": "(1)",
        "prompt": "速さの比3:2で、Aが6分で走る距離をBは何分で走るか。",
        "type": "text",
        "answer": "9分（6 × 3/2）",
        "answerDisplay": "9分（6 × 3/2）",
        "modelAnswer": "9分（6 × 3/2）",
        "rubric": [
          "模範解答：9分（6 × 3/2）",
          "注意点：Aの通過時刻とBの通過時刻を同じにして引き忘れる罠。"
        ],
        "trap": "Aの通過時刻とBの通過時刻を同じにして引き忘れる罠。",
        "principle": "速さの比3:2よりBがP着は出発後6+9=15分後。再会は6+4+14=24分後。よって24−15=9分。",
        "ironRule": "Aの通過時刻とBの通過時刻を同じにして引き忘れる罠。",
        "aiFeedback3Points": true
      }
    ],
    "explanation": {
      "trap": "Aの通過時刻とBの通過時刻を同じにして引き忘れる罠。",
      "principle": "速さの比3:2よりBがP着は出発後6+9=15分後。再会は6+4+14=24分後。よって24−15=9分。",
      "ironRule": "ポイント：Aの通過時刻とBの通過時刻を同じにして引き忘れる罠。",
      "related": "本問へ戻って同じ解法・注意点を確かめよう。"
    }
  }
];
