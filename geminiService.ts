
import { GoogleGenAI, Type } from "@google/genai";

// Initialize Gemini API client directly with process.env.API_KEY as per guidelines
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getBusinessInsights = async (data: any) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `As a business consultant, analyze this delivery data: ${JSON.stringify(data)}. Provide a 2-sentence summary of performance and one actionable growth tip.`,
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Optimize peak hour delivery routes to increase efficiency.";
  }
};

export const getSmartRecommendations = async (cartItems: string[]) => {
  if (cartItems.length === 0) return [];
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `User has these items in their grocery cart: ${cartItems.join(", ")}. 
      Based on common Indian cooking habits (e.g., milk pairs with bread/eggs, chicken pairs with masala/curd/ginger-garlic), 
      recommend 4 additional items they might have forgotten. 
      Return ONLY a JSON array of strings (the item names).`,
      config: {
        responseMimeType: "application/json",
      }
    });
    return JSON.parse(response.text || "[]");
  } catch (error) {
    console.error("AI Recommendation Error:", error);
    return ["Bread", "Eggs", "Curd", "Ginger Garlic Paste"]; // Fallback defaults
  }
};

export const unifiedVoiceAssistant = async (base64Audio: string, currentView: string, language: string = 'en') => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: 'audio/webm',
              data: base64Audio
            }
          },
          {
            text: `You are 'Namma Guide', a friendly AI assistant for a hyperlocal delivery app (Namma Delivery).
            The user's preferred language is ${language}.
            The current view is: ${currentView}.
            
            TASKS:
            1. Listen to the user's speech (it might be in ${language}, English, or both).
            2. Determine if they want to:
               - ADD ITEMS to their basket (order things). Even if the item is not common, try to figure out what it is.
               - ASK FOR HELP/GUIDANCE (e.g., "How to order?", "What to do next?").
               - NAVIGATE to another screen.
            
            UNIFIED RULE: NEVER SAY NO. 
            - If the user asks for an item not in a standard list, analyze what category it likely belongs to (Food, Groceries, Pharmacy) and suggest a reasonable price (in INR).
            - ALWAYS reply in the user's preferred language (${language}).
            - Be extremely supportive and friendly.
            
            App Workflow and Spatial Context for Guidance:
            - HOME View: "Categories like Food/Grocery are in the center. Click one. Your profile is at the Top Right. The navigation bar with Basket and Track is at the BOTTOM."
            - STORE View: "Items are listed in the center. Click the '+' (PLUS) button on any item to add it. To see your basket, click the 'Basket' icon at the TOP RIGHT corner."
            - CART View: "Your items are listed here. The total price is at the bottom. Click the 'Proceed to pay' (பணம் செலுத்தச் செல்லுங்கள்) button at the VERY BOTTOM to order."
            - TRACKING View: "Your order status is at the top. The delivery map and rider info are in the middle."

            RULES for Output:
            - ALWAYS reply in ${language}.
            - Extract items into 'items'. Each item MUST have: 'item', 'qty', 'unit', 'guessedCategory', 'guessedPrice', 'imageKeyword'.
            - The 'imageKeyword' MUST be a specific, realistic English word for a high-quality product photo (e.g., 'red-onion', 'chocolate-ice-cream', 'ripe-banana', 'fresh-tomato').
            - If they ask 'how to order', give a 4-step spatial guide: 1. Home screen-ல நடுவுல இருக்கிற category-ஐ கிளிக் பண்ணுங்க. 2. அப்புறம் பொருளுக்கு பக்கத்துல இருக்கிற '+' பட்டனை அமுக்குங்க. 3. மேல வலது பக்கம் இருக்குற கூடை (Basket) ஐகானை தொடுங்க. 4. கடைசியா கீழே இருக்கிற pay பட்டனை அமுக்குங்க.
            
            Return ONLY a JSON object with:
            'intent': 'order' | 'help' | 'navigation'
            'message': (The spoken response in ${language}. For orders, confirm what was added. For help, explain what to do.)
            'items': (Optional array: [{'item': 'Milk', 'qty': 1, 'unit': 'L', 'guessedCategory': 'Groceries', 'guessedPrice': 45, 'imageKeyword': 'milk-bottle-realistic'}])
            'suggestedAction': (Optional: 'Open Cart' | 'Go Home' | 'Track Order' | 'Go to Shop')
            
            Example (language=ta): {'intent': 'order', 'message': 'கண்டிப்பா, வெங்காயம் மளிகை பட்டியல்ல சேர்த்தாச்சு.', 'items': [{'item': 'Onion', 'qty': 1, 'unit': 'kg', 'guessedCategory': 'Groceries', 'guessedPrice': 40, 'imageKeyword': 'fresh-red-onion'}]}
            Example (language=ta): {'intent': 'help', 'message': 'நீங்க கடையில இருக்கீங்க, அங்க இருக்கிற பிளஸ் பட்டனை அமுக்கி பொருட்களை சேர்க்கலாம்.', 'suggestedAction': 'Go to Shop'}`
          }
        ]
      },
      config: {
        responseMimeType: "application/json",
      }
    });

    return JSON.parse(response.text || "{}");
  } catch (error) {
    console.error("Unified Voice Error:", error);
    return { intent: 'help', message: "Sorry, let's try again.", suggestedAction: "None" };
  }
};
