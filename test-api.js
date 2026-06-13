// test-api.js - 测试 Gemini API Key 是否有效

const GEMINI_API_KEY = "AQ.Ab8RN6IJC6lE9jaj4YKeqDI_D6WcTxhZhEOLoULJitqoZ28CGA"; // 👈 把你新生成的 Key 粘贴到这里！

async function testGeminiAPI() {
  console.log("🔑 使用的 API Key:", GEMINI_API_KEY.substring(0, 10) + "..."); // 只打印前10个字符
  console.log("📡 正在测试 Gemini API 连接...");
  
  const prompt = "Respond with only: API key is working!";
  
  try {
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${GEMINI_API_KEY}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{
          parts: [{ text: prompt }]
        }]
      })
    });
    
    const data = await response.json();
    
    if (response.ok) {
      console.log("✅ 成功！API Key 有效！");
      console.log("📝 API 返回内容:", data.candidates[0].content.parts[0].text);
    } else {
      console.error("❌ 失败！API Key 无效或出错！");
      console.error("错误信息:", data.error.message);
    }
  } catch (error) {
    console.error("❌ 网络错误或请求失败:", error.message);
  }
}

testGeminiAPI();