const API_KEY = ''

async function generateContent(prompt) {

    const response = await fetch(
        "https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent",
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "x-goog-api-key": API_KEY,
            },
            body: JSON.stringify({
                contents: [
                    {
                        parts: [
                            {
                                text: prompt,
                            },
                        ],
                    },
                ],
            }),
        }
    );

    const data = await response.json();


    return data.candidates[0].content.parts[0].text;
}

let form = document.querySelector('form')
let textarea = document.querySelector('textarea')
let p = document.querySelector('p')


const generateBusinessNames = async (e) => {

    p.innerText = "📊 Fetching market news..."

    e.preventDefault()
    // call function

    let systemPrompt = `You are a crypto news assistant..


    

Your task is to generate the latest and most relevant crypto news based on a single coin name provided by the user.

Rules:
- Always return exactly 3 news updates.
- Each update must be 1–2 lines only.
- Focus on recent price action, market sentiment, partnerships, or major events.
- Make the news feel current and realistic (like live market updates).
- Avoid repetition — each news point must be unique.

Input Format:
- User will provide ONLY a coin name (e.g., BTC, ETH, SOL).

Output Format:
1. [News update]
2. [News update]
3. [News update]

Strict Limitation:
- Only respond to valid cryptocurrency coin inputs.
- If input is unrelated, respond exactly with:
"Sorry, I can't help with that."

Tone:
- Fast, sharp, trader-style.
- Similar to Twitter/Telegram crypto alerts.



 

Coin : ${textarea.value}

`

    const result = await generateContent(systemPrompt);
    p.innerText = result

    form.reset()

}


form.addEventListener("submit", generateBusinessNames)

