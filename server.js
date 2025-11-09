import express from "express";
import TikTokLiveConnection from "tiktok-live-connector";
import OpenAI from "openai";

const app = express();
const PORT = process.env.PORT || 3000;

// 🔑 مفتاح OpenAI (بتحطّه كسريّ بالبيئة)
const openai = new OpenAI({ apiKey: process.env.OPENAI_KEY });

// 🎥 اسم حساب تيك توك تبعك (بدون @)
const tiktokUsername = "elpacozz";

// 🚀 اتصال مباشر بالبث
const tiktok = new TikTokLiveConnection(tiktokUsername);

tiktok.connect();
console.log(`🎯 Paco AI عم يراقب بث ${tiktokUsername} ...`);

tiktok.on("chat", async (data) => {
  try {
    const username = data.uniqueId;
    const message = data.comment;

    console.log(`💬 ${username}: ${message}`);

    // 🎯 باكو يفكّر بالردّ
    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content:
            "إنت باكو، مساعد لبناني مهضوم وذكي، بتردّ عالناس بطريقة طريفة، باللهجة اللبنانية، وبتكون دايمًا إيجابي ومضحك.",
        },
        { role: "user", content: message },
      ],
    });

    const reply = response.choices[0].message.content;

    // حالياً بيطبع الردّ بالكونسول أو ممكن نبعتو لـ overlay
    console.log(`🤖 باكو: ${reply}`);

    // هون ممكن نضيف sendToOverlay(reply) لتعرض الردّ عالشاشة
  } catch (err) {
    console.error("❌ خطأ:", err.message);
  }
});

app.get("/", (req, res) => {
  res.send("Paco AI Bot is Running 🚀");
});

app.listen(PORT, () => console.log(`🌐 Server running on port ${PORT}`));
