import React, { useState } from 'react';
import styled from 'styled-components';
import { Chatbot } from './features/Chatbot';
import { useChat } from '../hooks/useChat';

const DemoContainer = styled.div`
  padding: 2rem;
  min-height: 100vh;
  background: ${props => props.theme.colors.background};
  color: ${props => props.theme.colors.text};
  position: relative;
`;

const DemoContent = styled.div`
  max-width: 800px;
  margin: 0 auto;
`;

const Title = styled.h1`
  font-family: ${props => props.theme.typography.headingFont};
  font-size: 2.5rem;
  margin-bottom: 1rem;
  text-align: center;
`;

const Description = styled.p`
  font-size: 1.1rem;
  line-height: 1.6;
  margin-bottom: 2rem;
  text-align: center;
`;

const ControlsSection = styled.div`
  background: rgba(255, 255, 255, 0.05);
  padding: 1.5rem;
  border-radius: 12px;
  margin-bottom: 2rem;
`;

const ControlGroup = styled.div`
  margin-bottom: 1rem;
`;

const Label = styled.label`
  display: block;
  margin-bottom: 0.5rem;
  font-weight: 600;
`;

const Select = styled.select`
  padding: 0.5rem;
  border-radius: 6px;
  border: 1px solid ${props => props.theme.colors.primary};
  background: ${props => props.theme.colors.background};
  color: ${props => props.theme.colors.text};
  font-size: 1rem;
  width: 200px;
`;

const Button = styled.button`
  padding: 0.75rem 1.5rem;
  border: none;
  border-radius: 6px;
  background: ${props => props.theme.colors.primary};
  color: white;
  font-size: 1rem;
  cursor: pointer;
  margin-right: 1rem;
  margin-bottom: 0.5rem;
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
  }
`;

const StatusText = styled.p`
  margin-top: 1rem;
  padding: 1rem;
  background: rgba(0, 0, 0, 0.1);
  border-radius: 6px;
  font-family: monospace;
`;

export const ChatbotDemo: React.FC = () => {
  const [personality, setPersonality] = useState<'angel' | 'devil' | 'neutral'>('neutral');
  const [position, setPosition] = useState<'bottom-right' | 'bottom-left'>('bottom-right');
  const [isOpen, setIsOpen] = useState(false);
  
  const { messages, isTyping, sendMessage, clearHistory } = useChat({
    personality,
    persistHistory: true
  });

  const handleToggle = () => {
    setIsOpen(!isOpen);
  };

  const handleSendMessage = (message: string) => {
    sendMessage(message);
  };

  return (
    <DemoContainer>
      <DemoContent>
        <Title>Nyra Chatbot Avatar Demo</Title>
        <Description>
          Meet Nyra, our brand chatbot that embodies the "devilish style meets angelic elegance" 
          philosophy. Watch as she transforms between her angel and devil personalities!
        </Description>

        <ControlsSection>
          <h3>Chatbot Controls</h3>
          
          <ControlGroup>
            <Label htmlFor="personality-select">Personality:</Label>
            <Select
              id="personality-select"
              value={personality}
              onChange={(e) => setPersonality(e.target.value as 'angel' | 'devil' | 'neutral')}
            >
              <option value="neutral">Auto-Transform (Angel ↔ Devil)</option>
              <option value="angel">Angel Mode</option>
              <option value="devil">Devil Mode</option>
            </Select>
          </ControlGroup>

          <ControlGroup>
            <Label htmlFor="position-select">Position:</Label>
            <Select
              id="position-select"
              value={position}
              onChange={(e) => setPosition(e.target.value as 'bottom-right' | 'bottom-left')}
            >
              <option value="bottom-right">Bottom Right</option>
              <option value="bottom-left">Bottom Left</option>
            </Select>
          </ControlGroup>

          <Button onClick={handleToggle}>
            {isOpen ? 'Close Chat' : 'Open Chat'}
          </Button>
          
          <Button onClick={clearHistory}>
            Clear Chat History
          </Button>

          <StatusText>
            Current State: {isOpen ? 'Open' : 'Closed'} | 
            Personality: {personality === 'neutral' ? 'Auto-transforming' : personality} | 
            Position: {position} | 
            Messages: {messages.length} | 
            Typing: {isTyping ? 'Yes' : 'No'}
          </StatusText>
        </ControlsSection>

        <div>
          <h3>Features Demonstrated:</h3>
          <ul>
            <li>✅ Floating chatbot icon with consistent positioning</li>
            <li>✅ Angel/devil transformation animations using CSS transforms</li>
            <li>✅ Automatic 2-second cycling between personality states (when in neutral mode)</li>
            <li>✅ Hover and click interaction effects</li>
            <li>✅ Chat window with brand personality-driven design</li>
            <li>✅ Message handling system with typing indicators</li>
            <li>✅ Personality-based response variations (angel vs devil)</li>
            <li>✅ Chat history persistence and state management</li>
            <li>✅ Responsive design for mobile and desktop</li>
            <li>✅ Accessibility support with keyboard navigation</li>
            <li>✅ Smooth animations and visual feedback</li>
          </ul>
          
          <h3>Try These Commands:</h3>
          <ul>
            <li>"Hello" - Get a personality-based greeting</li>
            <li>"Help me find a dress" - Product assistance</li>
            <li>"What's your price range?" - Pricing information</li>
            <li>"I love thrifting" - Contextual responses</li>
            <li>"Thank you" - Farewell messages</li>
          </ul>
        </div>
      </DemoContent>

      <Chatbot
        isOpen={isOpen}
        position={position}
        personality={personality}
        onToggle={handleToggle}
        onSendMessage={handleSendMessage}
        messages={messages}
      />
    </DemoContainer>
  );
};