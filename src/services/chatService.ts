import { ChatMessage } from '../types/user';

export interface ChatResponse {
  message: string;
  personality: 'angel' | 'devil' | 'neutral';
  delay?: number;
}

// Personality-based response templates
const angelResponses = {
  greetings: [
    "Hello, beautiful soul! ✨ How can I help you find something divine today?",
    "Welcome to our heavenly collection! 😇 What angelic piece are you looking for?",
    "Greetings, darling! I'm here to help you discover something truly blessed! 🌟"
  ],
  products: [
    "Oh, what a wonderful choice! This piece has such pure, elegant energy. ✨",
    "This item speaks to the angels - it's absolutely divine! 😇",
    "You have such blessed taste! This piece will bring you so much joy! 🤍"
  ],
  help: [
    "Of course, sweet soul! I'm here to guide you with love and light. ✨",
    "I'd be delighted to help you, darling! What can I do for you? 😇",
    "Let me assist you with all the grace I can offer! 🌟"
  ],
  compliments: [
    "You have such divine taste! Your style is truly blessed! ✨",
    "What an angelic choice! You're going to look absolutely radiant! 😇",
    "Your fashion sense is heaven-sent, darling! 🤍"
  ],
  farewell: [
    "May your style journey be blessed with beauty and grace! ✨ Farewell, angel!",
    "Go forth and shine, beautiful soul! 😇 Until we meet again!",
    "Blessings on your fashion adventures, darling! 🌟"
  ]
};

const devilResponses = {
  greetings: [
    "Well, well... look who's ready to unleash their dark side! 😈 What wicked style are we hunting today?",
    "Welcome to the dark side of fashion, gorgeous! 🔥 Ready to be dangerously stylish?",
    "Mmm, I can sense your desire for something... sinfully chic! 😈 What's calling to you?"
  ],
  products: [
    "Oh, you naughty thing! This piece is absolutely sinful - I LOVE it! 🔥",
    "Now THAT'S what I'm talking about! This will make hearts stop and heads turn! 😈",
    "Deliciously dangerous choice! You're going to be absolutely irresistible! 💋"
  ],
  help: [
    "Of course, darling! I live to corrupt... I mean, help with your style! 😈",
    "Anything for a fellow fashion rebel! What mischief are we planning? 🔥",
    "I'm here to enable all your most wicked fashion desires! 💋"
  ],
  compliments: [
    "Your taste is absolutely wicked - and I mean that in the BEST way! 😈",
    "Damn, you've got style! You're going to be dangerously gorgeous! 🔥",
    "Such deliciously dark taste! You're my kind of fashion rebel! 💋"
  ],
  farewell: [
    "Go forth and be wickedly stylish, you gorgeous devil! 😈 Cause some chaos!",
    "Until next time, fashion rebel! Keep being dangerously chic! 🔥",
    "Stay wicked, stay stylish, stay absolutely irresistible! 💋"
  ]
};

const neutralResponses = {
  greetings: [
    "Hi there! I'm Nyra, your personal style companion. How can I help you today?",
    "Welcome! I'm here to help you discover amazing pieces. What are you looking for?",
    "Hello! Ready to explore some fantastic fashion finds together?"
  ],
  products: [
    "Great choice! This piece has such unique character and style.",
    "I love this selection! It's got that perfect blend of edge and elegance.",
    "Excellent taste! This item really captures our brand's aesthetic."
  ],
  help: [
    "Absolutely! I'm here to help you find exactly what you're looking for.",
    "Of course! What can I assist you with today?",
    "I'd be happy to help! What do you need to know?"
  ],
  compliments: [
    "You have wonderful style! I can tell you appreciate quality pieces.",
    "Great eye for fashion! You really know what works.",
    "I love your taste! You understand the perfect balance of style and substance."
  ],
  farewell: [
    "Thanks for chatting! Hope you find some amazing pieces!",
    "It was great helping you today! Happy shopping!",
    "Enjoy exploring our collection! Feel free to chat anytime!"
  ]
};

// Keywords for response categorization
const keywords = {
  greetings: ['hello', 'hi', 'hey', 'good morning', 'good afternoon', 'good evening'],
  products: ['product', 'item', 'piece', 'clothing', 'dress', 'shirt', 'pants', 'jacket', 'buy', 'purchase', 'price'],
  help: ['help', 'assist', 'support', 'question', 'how', 'what', 'where', 'when', 'why'],
  compliments: ['love', 'like', 'beautiful', 'gorgeous', 'amazing', 'perfect', 'great', 'awesome'],
  farewell: ['bye', 'goodbye', 'see you', 'thanks', 'thank you', 'farewell']
};

export class ChatService {
  private messageHistory: ChatMessage[] = [];

  // Generate a unique message ID
  private generateMessageId(): string {
    return `msg_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }

  // Categorize user message based on keywords
  private categorizeMessage(message: string): keyof typeof keywords {
    const lowerMessage = message.toLowerCase();
    
    for (const [category, categoryKeywords] of Object.entries(keywords)) {
      if (categoryKeywords.some(keyword => lowerMessage.includes(keyword))) {
        return category as keyof typeof keywords;
      }
    }
    
    return 'help'; // Default category
  }

  // Get random response from category
  private getRandomResponse(responses: string[]): string {
    return responses[Math.floor(Math.random() * responses.length)];
  }

  // Generate personality-based response
  public generateResponse(
    userMessage: string, 
    personality: 'angel' | 'devil' | 'neutral'
  ): ChatResponse {
    const category = this.categorizeMessage(userMessage);
    let responseText: string;
    let delay = 1000 + Math.random() * 2000; // 1-3 seconds

    switch (personality) {
      case 'angel':
        responseText = this.getRandomResponse(angelResponses[category]);
        break;
      case 'devil':
        responseText = this.getRandomResponse(devilResponses[category]);
        break;
      default:
        responseText = this.getRandomResponse(neutralResponses[category]);
        break;
    }

    // Add some contextual responses based on message content
    if (userMessage.toLowerCase().includes('thrift')) {
      const thriftResponses = {
        angel: "Thrifting is such a blessed way to shop! ✨ You're saving the planet and looking divine!",
        devil: "Thrifting? Oh, you clever little eco-warrior! 😈 Sustainable AND stylish - I'm impressed!",
        neutral: "I love that you're into thrifting! It's such a great way to find unique pieces with character."
      };
      responseText = thriftResponses[personality];
    }

    if (userMessage.toLowerCase().includes('price') || userMessage.toLowerCase().includes('cost')) {
      const priceResponses = {
        angel: "Our pieces are priced with love and fairness in mind! ✨ Quality and ethics come first!",
        devil: "Darling, good style is priceless... but our prices are surprisingly wicked! 😈",
        neutral: "Our pricing reflects the quality and uniqueness of each curated piece!"
      };
      responseText = priceResponses[personality];
    }

    return {
      message: responseText,
      personality,
      delay
    };
  }

  // Create a user message
  public createUserMessage(content: string): ChatMessage {
    return {
      id: this.generateMessageId(),
      content,
      sender: 'user',
      timestamp: new Date()
    };
  }

  // Create a Nyra message
  public createNyraMessage(content: string, personality: 'angel' | 'devil' | 'neutral'): ChatMessage {
    return {
      id: this.generateMessageId(),
      content,
      sender: 'nyra',
      timestamp: new Date(),
      personality
    };
  }

  // Add message to history
  public addToHistory(message: ChatMessage): void {
    this.messageHistory.push(message);
  }

  // Get message history
  public getHistory(): ChatMessage[] {
    return [...this.messageHistory];
  }

  // Clear message history
  public clearHistory(): void {
    this.messageHistory = [];
  }

  // Get welcome message based on personality
  public getWelcomeMessage(personality: 'angel' | 'devil' | 'neutral'): ChatMessage {
    const welcomeMessages = {
      angel: "Hello, beautiful soul! ✨ I'm Nyra in my angelic form. I'm here to help you find pieces that will make you shine with divine elegance! How can I bless your style journey today?",
      devil: "Well hello there, gorgeous! 😈 I'm Nyra, and I'm feeling deliciously wicked today. Ready to explore some sinfully stylish pieces that'll make you absolutely irresistible? Let's cause some fashion chaos!",
      neutral: "Hi! I'm Nyra, your personal style companion. I'm here to help you discover amazing thrifted treasures that perfectly capture that balance of devilish style and angelic elegance. What can I help you find today?"
    };

    return this.createNyraMessage(welcomeMessages[personality], personality);
  }

  // Simulate typing delay
  public async simulateTyping(delay: number = 2000): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, delay));
  }
}