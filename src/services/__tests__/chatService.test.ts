import { describe, it, expect, beforeEach } from 'vitest';
import { ChatService } from '../chatService';

describe('ChatService', () => {
  let chatService: ChatService;

  beforeEach(() => {
    chatService = new ChatService();
  });

  describe('generateResponse', () => {
    it('generates angel responses for angel personality', () => {
      const response = chatService.generateResponse('hello', 'angel');
      
      expect(response.personality).toBe('angel');
      expect(response.message).toContain('✨');
      expect(response.delay).toBeGreaterThan(0);
    });

    it('generates devil responses for devil personality', () => {
      const response = chatService.generateResponse('hello', 'devil');
      
      expect(response.personality).toBe('devil');
      expect(response.message).toContain('😈');
      expect(response.delay).toBeGreaterThan(0);
    });

    it('generates neutral responses for neutral personality', () => {
      const response = chatService.generateResponse('hello', 'neutral');
      
      expect(response.personality).toBe('neutral');
      expect(typeof response.message).toBe('string');
      expect(response.delay).toBeGreaterThan(0);
    });

    it('categorizes greetings correctly', () => {
      const greetings = ['hello', 'hi', 'hey', 'good morning'];
      
      greetings.forEach(greeting => {
        const response = chatService.generateResponse(greeting, 'angel');
        expect(response.message.toLowerCase()).toMatch(/hello|welcome|greetings/);
      });
    });

    it('categorizes product queries correctly', () => {
      const productQueries = ['show me a dress', 'I want to buy something', 'what products do you have'];
      
      productQueries.forEach(query => {
        const response = chatService.generateResponse(query, 'angel');
        expect(response.message.toLowerCase()).toMatch(/choice|piece|item|blessed/);
      });
    });

    it('provides contextual responses for thrift mentions', () => {
      const response = chatService.generateResponse('I love thrifting', 'angel');
      expect(response.message.toLowerCase()).toContain('thrift');
    });

    it('provides contextual responses for price mentions', () => {
      const response = chatService.generateResponse('What are your prices?', 'devil');
      expect(response.message.toLowerCase()).toMatch(/price|cost|priceless/);
    });
  });

  describe('message creation', () => {
    it('creates user messages correctly', () => {
      const message = chatService.createUserMessage('Hello there!');
      
      expect(message.content).toBe('Hello there!');
      expect(message.sender).toBe('user');
      expect(message.timestamp).toBeInstanceOf(Date);
      expect(message.id).toMatch(/^msg_\d+_[a-z0-9]+$/);
    });

    it('creates Nyra messages correctly', () => {
      const message = chatService.createNyraMessage('Hello back!', 'angel');
      
      expect(message.content).toBe('Hello back!');
      expect(message.sender).toBe('nyra');
      expect(message.personality).toBe('angel');
      expect(message.timestamp).toBeInstanceOf(Date);
      expect(message.id).toMatch(/^msg_\d+_[a-z0-9]+$/);
    });

    it('generates unique message IDs', () => {
      const message1 = chatService.createUserMessage('Test 1');
      const message2 = chatService.createUserMessage('Test 2');
      
      expect(message1.id).not.toBe(message2.id);
    });
  });

  describe('history management', () => {
    it('adds messages to history', () => {
      const message = chatService.createUserMessage('Test message');
      chatService.addToHistory(message);
      
      const history = chatService.getHistory();
      expect(history).toContain(message);
      expect(history.length).toBe(1);
    });

    it('maintains message order in history', () => {
      const message1 = chatService.createUserMessage('First message');
      const message2 = chatService.createUserMessage('Second message');
      
      chatService.addToHistory(message1);
      chatService.addToHistory(message2);
      
      const history = chatService.getHistory();
      expect(history[0]).toBe(message1);
      expect(history[1]).toBe(message2);
    });

    it('clears history correctly', () => {
      const message = chatService.createUserMessage('Test message');
      chatService.addToHistory(message);
      
      expect(chatService.getHistory().length).toBe(1);
      
      chatService.clearHistory();
      expect(chatService.getHistory().length).toBe(0);
    });

    it('returns a copy of history to prevent external modification', () => {
      const message = chatService.createUserMessage('Test message');
      chatService.addToHistory(message);
      
      const history1 = chatService.getHistory();
      const history2 = chatService.getHistory();
      
      expect(history1).not.toBe(history2); // Different array instances
      expect(history1).toEqual(history2); // Same content
    });
  });

  describe('welcome messages', () => {
    it('generates angel welcome message', () => {
      const welcome = chatService.getWelcomeMessage('angel');
      
      expect(welcome.sender).toBe('nyra');
      expect(welcome.personality).toBe('angel');
      expect(welcome.content).toContain('✨');
      expect(welcome.content.toLowerCase()).toContain('angel');
    });

    it('generates devil welcome message', () => {
      const welcome = chatService.getWelcomeMessage('devil');
      
      expect(welcome.sender).toBe('nyra');
      expect(welcome.personality).toBe('devil');
      expect(welcome.content).toContain('😈');
      expect(welcome.content.toLowerCase()).toContain('devil');
    });

    it('generates neutral welcome message', () => {
      const welcome = chatService.getWelcomeMessage('neutral');
      
      expect(welcome.sender).toBe('nyra');
      expect(welcome.personality).toBe('neutral');
      expect(welcome.content.toLowerCase()).toContain('nyra');
    });
  });

  describe('typing simulation', () => {
    it('simulates typing delay', async () => {
      const startTime = Date.now();
      await chatService.simulateTyping(100);
      const endTime = Date.now();
      
      expect(endTime - startTime).toBeGreaterThanOrEqual(90); // Allow for some timing variance
    });

    it('uses default delay when none provided', async () => {
      const startTime = Date.now();
      await chatService.simulateTyping();
      const endTime = Date.now();
      
      expect(endTime - startTime).toBeGreaterThanOrEqual(1900); // Default is 2000ms
    });
  });

  describe('personality consistency', () => {
    it('maintains personality consistency in responses', () => {
      const angelResponse = chatService.generateResponse('help me', 'angel');
      const devilResponse = chatService.generateResponse('help me', 'devil');
      
      expect(angelResponse.personality).toBe('angel');
      expect(devilResponse.personality).toBe('devil');
      
      // Angel responses should be more gentle/positive
      expect(angelResponse.message).toMatch(/✨|😇|blessed|divine|grace|light/);
      
      // Devil responses should be more edgy/playful
      expect(devilResponse.message).toMatch(/😈|🔥|💋|wicked|devil|gorgeous|damn/);
    });

    it('provides different response styles for same input', () => {
      const input = 'I need help finding something';
      
      const angelResponse = chatService.generateResponse(input, 'angel');
      const devilResponse = chatService.generateResponse(input, 'devil');
      const neutralResponse = chatService.generateResponse(input, 'neutral');
      
      expect(angelResponse.message).not.toBe(devilResponse.message);
      expect(angelResponse.message).not.toBe(neutralResponse.message);
      expect(devilResponse.message).not.toBe(neutralResponse.message);
    });
  });
});