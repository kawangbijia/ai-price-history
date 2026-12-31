# AI 订阅卡网价格历史：每天涨跌和每周最低价

2026-12-31，19 个 AI 订阅里，卡网最低价有 **5 个下降、2 个上涨**。降的有 Grok Plus ¥46.80 → ¥38.80、GPT Team 5x ¥11.50 → ¥10.60、GPT Team ¥6.60 → ¥6.34。涨的有 GPT Plus ¥21.78 → ¥21.80、Grok Premium ¥97.50 → ¥134。

由 [卡网比价（kawangbijia.com）](https://kawangbijia.com/) 维护，价格从 2026-10-26 起每天记录，本仓库每天自动同步一次。只比价，不卖商品。

网页版：[https://kawangbijia.github.io/ai-price-history/](https://kawangbijia.github.io/ai-price-history/) · 每日数据：[data/history.csv](data/history.csv) · 每周数据：[data/weekly.json](data/weekly.json)（[CC BY 4.0](LICENSE)，署名“卡网比价，kawangbijia.com”）

## 今天的价格和涨跌

| 套餐 | 今天最低 | 较前一天 | 较 7 天前 | 店铺中位价 | 有货店铺 |
| --- | ---: | --- | --- | ---: | ---: |
| [ChatGPT Plus](https://kawangbijia.github.io/ai-price-history/gpt-plus/) | ¥21.80 | ↑ ¥0.02（+0.1%） | ↑ ¥3.20（+17%） | ¥106 | 1257 |
| [ChatGPT Pro 100](https://kawangbijia.github.io/ai-price-history/gpt-pro-100/) | ¥425 | 持平 | ↑ ¥25.29（+6.3%） | ¥655 | 1011 |
| [ChatGPT Pro 200](https://kawangbijia.github.io/ai-price-history/gpt-pro-200/) | ¥500 | 持平 | 持平 | ¥1090 | 985 |
| [ChatGPT Pro 500](https://kawangbijia.github.io/ai-price-history/gpt-pro-500/) | ¥1020 | 持平 | ↓ ¥58（-5.4%） | ¥3150 | 503 |
| [ChatGPT Go](https://kawangbijia.github.io/ai-price-history/gpt-go/) | ¥26 | 持平 | ↓ ¥0.88（-3.3%） | ¥35 | 503 |
| [Gemini Ultra 5x](https://kawangbijia.github.io/ai-price-history/gemini-ultra-5x/) | ¥215 | ↓ ¥5.85（-2.7%） | ↓ ¥210（-49%） | ¥660 | 494 |
| [Gemini Ultra 20x](https://kawangbijia.github.io/ai-price-history/gemini-ultra-20x/) | ¥338 | 持平 | ↓ ¥461（-58%） | ¥1363 | 424 |
| [ChatGPT Team](https://kawangbijia.github.io/ai-price-history/gpt-team/) | ¥6.34 | ↓ ¥0.26（-3.9%） | ↓ ¥15.64（-71%） | ¥35 | 401 |
| [Gemini Pro](https://kawangbijia.github.io/ai-price-history/gemini-pro/) | ¥28.16 | ↓ ¥0.89（-3.1%） | ↓ ¥25.74（-48%） | ¥122 | 362 |
| [Grok Plus](https://kawangbijia.github.io/ai-price-history/grok-plus/) | ¥38.80 | ↓ ¥8（-17%） | ↓ ¥8（-17%） | ¥61.95 | 342 |
| [Claude Max 5x](https://kawangbijia.github.io/ai-price-history/claude-max-5x/) | ¥479 | 持平 | ↓ ¥11.20（-2.3%） | ¥865 | 315 |
| [Grok Premium](https://kawangbijia.github.io/ai-price-history/grok-premium/) | ¥134 | ↑ ¥36.50（+37%） | ↑ ¥11（+8.9%） | ¥225 | 296 |
| [Grok Ultra](https://kawangbijia.github.io/ai-price-history/grok-ultra/) | ¥558 | 持平 | 持平 | ¥1351 | 287 |
| [Grok Super](https://kawangbijia.github.io/ai-price-history/grok-super/) | ¥402 | 持平 | ↓ ¥1.87（-0.5%） | ¥723 | 280 |
| [Claude Max 20x](https://kawangbijia.github.io/ai-price-history/claude-max-20x/) | ¥1400 | 持平 | ↑ ¥230（+20%） | ¥1809 | 271 |
| [Gemini Plus](https://kawangbijia.github.io/ai-price-history/gemini-plus/) | ¥15.40 | 持平 | ↓ ¥6.59（-30%） | ¥37 | 153 |
| [ChatGPT Team 5x](https://kawangbijia.github.io/ai-price-history/gpt-team-5x/) | ¥10.60 | ↓ ¥0.90（-7.8%） | ↓ ¥7.66（-42%） | ¥27 | 148 |
| [Cursor](https://kawangbijia.github.io/ai-price-history/cursor/) | ¥25 | 持平 | ↓ ¥24.90（-50%） | ¥87.08 | 122 |
| [Copilot](https://kawangbijia.github.io/ai-price-history/copilot/) | ¥72 | 持平 | ↓ ¥2（-2.7%） | ¥110 | 77 |

## 怎么看这些数

- **最低价**会跳：最便宜的那家卖完或下架，最低价就换成第二家的。只看它容易误判。
- **中位价**更稳：每家有货店铺取一个最低报价，再取中间那个，接近“多数店卖多少钱”。
- 只算有货、最近核对过的标准商品；拼车、日抛、多月卡、引流价不算。
- 没有 Claude Pro：采集时对它设了固定的价格下限，算出来的最低价不能代表市场最低。
- 完整规则：[数据说明](https://kawangbijia.com/methodology)

第三方店铺可能违反服务商条款，账号有被封或被收回的风险，标价也不等于成交价。
