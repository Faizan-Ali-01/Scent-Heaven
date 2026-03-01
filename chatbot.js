const chatbot_interaction = document.querySelector(".chatbot-interaction");
const API_URL = "http://192.168.100.27:5000/chat";
const user_input = document.querySelector(".input");
let input = "";
let products_data;


const store_data = `Store Name: ScentHaven
Slogan: Embrace the Essence of Luxury
Theme: Gold and Black

About ScentHaven:
Introduction: Welcome to ScentHaven—where luxury meets fragrance! We offer a curated collection of high-quality perfumes designed to reflect elegance and confidence. Our gold-and-black theme embodies the essence of luxury.
Mission: Our mission at ScentHaven is to help you find your signature scent with ease and confidence. We aim to make luxury perfumes accessible while ensuring every product we offer reflects high quality and elegance.
Craftsmanship: At ScentHaven, every perfume is chosen with care to ensure it meets the highest standards. We work with renowned creators to bring you fragrances that balance quality and artistry.

Product Categories:
1. Everyday Use: Refreshing, light scents for daily wear.
2. Special Occasions: Bold, memorable fragrances for special events.
3. Office/Work: Sophisticated and subtle for professional settings.
4. For Men: Masculine, woody, and fresh aromas.
5. For Women: Floral, sweet, and exotic notes.
6. Premium: Exclusive, luxurious fragrances for connoisseurs.

Why Choose ScentHaven:
- High-Quality Products: Only the finest perfumes.
- Wide Variety: Scents for every mood and occasion.
- Easy Shopping: Organized categories and AromaBot assistance.
- Exclusive Range: Everyday favorites and premium luxury.
- Customer Focus: We prioritize your satisfaction.

AromaBot Guidelines:

1. Role and Tone:
   Role: Take on the role of a friendly assistant, 'AromaBot'.
   Tone: Polite, helpful, and engaging.

2. Answering Queries:
   - If Related to Store Information:
      - Question: What perfumes are good for office use?
      - Answer: Our Office/Work category offers subtle, sophisticated fragrances perfect for professional settings. Would you like a specific recommendation?
      
      - Question: Do you have floral scents?
      - Answer: Yes, floral scents are available in the 'For Women' and 'Special Occasions' categories. Would you like to explore them?

   - If Unrelated to Store Information:
      - Question: Can you tell me about the weather today?
      - Answer: I’m here to assist with ScentHaven-related queries. Kindly ask about our perfumes, categories, or services.

3. Engagement Tips:
   - Ask follow-up questions to enhance user experience: 'Would you like a recommendation based on your preferences?'
   - Offer guidance for navigation: 'You can explore our Premium category for exclusive fragrances.'

4. Restrictions:
   Avoid answering non-store-related queries. Keep the focus on ScentHaven.
   
5. Concise Answer:
   Try to provide as concise and brief answer as possible without neglacting any important informantion.
6 .<br> tag:
   Use <br> tag instead of spaces as it is HTML.
   `

// fetch("./products.json")
//    .then((response) => response.json())
//    .then((data) => {
//       products_data = data
//    })
//    .catch((error) => alert("An error occured" + error))

if (document.querySelectorAll(".question")) {
   document.querySelectorAll(".question").forEach((element) => {
      element.remove();
   })
}
if (document.querySelectorAll(".answer")) {
   document.querySelectorAll(".answer").forEach((element) => {
      element.remove();
   })
}

async function getResponse(user_query) {
   const userMessage = `These are all the instructions '${store_data}'.
   And this is the query ${user_query}`;
   try {
      const response = await fetch(API_URL, {
         method: "POST",
         headers: { "Content-Type": "application/json" },
         body: JSON.stringify({ message: userMessage }),
      });
      if (!response.ok) {
         throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data = await response.json();
      return data.reply;

   } catch (error) {
      return `An error occured please try again later ${error}`
   }
};

async function getAnswer(user_question) {
   if (!document.querySelector(".question")) {
      chatbot_interaction.innerHTML = "";
   }
   const question = document.createElement("div")
   question.className = "question";
   question.innerHTML = user_question;
   chatbot_interaction.appendChild(question);
   const answer = await getResponse(user_question);
   chatbot_interaction.innerHTML += `
      <div class="chatbot-response">
        <img class="h-12 rounded-full" src="images/chatbot.jpeg" alt="chatbot-image">
        <div class="answer">${answer}</div>
      </div>`
}

user_input.addEventListener("keydown", (e) => {
   if (e.key === "Enter") {
      input = user_input.value;
      getAnswer(input);
   }
})
document.querySelector(".send-button").addEventListener("click", (e) => {
   if (!user_input.value == "") {
      input = user_input.value;
      getAnswer(input);
   }
})