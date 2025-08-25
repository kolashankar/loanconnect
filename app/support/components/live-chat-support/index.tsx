'use client';

import React, { useState, useEffect, useRef } from 'react';
import { useUser } from '@clerk/nextjs';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { 
  MessageCircle, 
  Send, 
  Phone, 
  Mail, 
  Clock,
  User,
  Bot,
  Star,
  CheckCircle,
  HelpCircle,
  Zap
} from 'lucide-react';

interface ChatMessage {
  id: string;
  sender: 'user' | 'agent' | 'bot';
  message: string;
  timestamp: Date;
  senderName?: string;
}

interface SupportAgent {
  id: string;
  name: string;
  avatar: string;
  status: 'online' | 'busy' | 'offline';
  rating: number;
  specialty: string;
}

export function LiveChatSupport() {
  const { user } = useUser();
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [chatStarted, setChatStarted] = useState(false);
  const [connectedAgent, setConnectedAgent] = useState<SupportAgent | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const supportAgents: SupportAgent[] = [
    {
      id: '1',
      name: 'Sarah Johnson',
      avatar: 'SJ',
      status: 'online',
      rating: 4.9,
      specialty: 'Personal Loans'
    },
    {
      id: '2',
      name: 'Mike Chen',
      avatar: 'MC',
      status: 'online',
      rating: 4.8,
      specialty: 'Business Loans'
    },
    {
      id: '3',
      name: 'Emily Davis',
      avatar: 'ED',
      status: 'busy',
      rating: 4.9,
      specialty: 'Mortgage Specialist'
    }
  ];

  const quickQuestions = [
    "What documents do I need for a loan application?",
    "How long does the approval process take?",
    "What interest rates do you offer?",
    "Can I check my application status?",
    "How do I upload documents?"
  ];

  const faqItems = [
    {
      question: "How quickly can I get approved?",
      answer: "Most applications are processed within 24-48 hours. Emergency loans can be approved within 2-4 hours."
    },
    {
      question: "What credit score do I need?",
      answer: "We work with borrowers of all credit scores. Minimum requirements vary by loan type."
    },
    {
      question: "Are there any hidden fees?",
      answer: "No hidden fees. All costs are clearly outlined before you sign any agreement."
    },
    {
      question: "Can I pay off my loan early?",
      answer: "Yes, you can pay off your loan early without prepayment penalties."
    }
  ];

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const startChat = () => {
    setChatStarted(true);
    const availableAgent = supportAgents.find(agent => agent.status === 'online');
    if (availableAgent) {
      setConnectedAgent(availableAgent);
      const welcomeMessage: ChatMessage = {
        id: Math.random().toString(36).substr(2, 9),
        sender: 'agent',
        message: `Hi ${user?.firstName || 'there'}! I'm ${availableAgent.name}, your loan specialist. How can I help you today?`,
        timestamp: new Date(),
        senderName: availableAgent.name
      };
      setMessages([welcomeMessage]);
    }
  };

  const sendMessage = (messageText?: string) => {
    const messageToSend = messageText || newMessage.trim();
    if (!messageToSend) return;

    const userMessage: ChatMessage = {
      id: Math.random().toString(36).substr(2, 9),
      sender: 'user',
      message: messageToSend,
      timestamp: new Date(),
      senderName: user?.firstName || 'You'
    };

    setMessages(prev => [...prev, userMessage]);
    setNewMessage('');

    // Simulate agent typing
    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      const agentResponse: ChatMessage = {
        id: Math.random().toString(36).substr(2, 9),
        sender: 'agent',
        message: `Thank you for your question about "${messageToSend}". Let me help you with that. Our team will provide detailed information shortly.`,
        timestamp: new Date(),
        senderName: connectedAgent?.name || 'Support Agent'
      };
      setMessages(prev => [...prev, agentResponse]);
    }, 2000);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'online': return 'bg-green-500';
      case 'busy': return 'bg-yellow-500';
      case 'offline': return 'bg-gray-500';
      default: return 'bg-gray-500';
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Chat Interface */}
      <div className="lg:col-span-2">
        <Card className="h-[600px] flex flex-col">
          <CardHeader className="border-b">
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center space-x-2">
                <MessageCircle className="h-5 w-5 text-blue-600" />
                <span>Live Chat Support</span>
              </CardTitle>
              {connectedAgent && (
                <div className="flex items-center space-x-2">
                  <div className="relative">
                    <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white text-sm font-medium">
                      {connectedAgent.avatar}
                    </div>
                    <div className={`absolute -bottom-1 -right-1 w-3 h-3 rounded-full border-2 border-white ${getStatusColor(connectedAgent.status)}`}></div>
                  </div>
                  <div>
                    <p className="font-medium text-sm">{connectedAgent.name}</p>
                    <p className="text-xs text-gray-600">{connectedAgent.specialty}</p>
                  </div>
                </div>
              )}
            </div>
          </CardHeader>

          <CardContent className="flex-1 flex flex-col p-0">
            {!chatStarted ? (
              <div className="flex-1 flex items-center justify-center p-8">
                <div className="text-center">
                  <MessageCircle className="h-16 w-16 text-blue-600 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    Start a conversation
                  </h3>
                  <p className="text-gray-600 mb-6">
                    Connect with our loan experts for personalized assistance
                  </p>
                  <Button onClick={startChat} className="mb-4">
                    <MessageCircle className="h-4 w-4 mr-2" />
                    Start Live Chat
                  </Button>
                  
                  <div className="mt-6">
                    <p className="text-sm text-gray-600 mb-3">Or ask a quick question:</p>
                    <div className="space-y-2">
                      {quickQuestions.slice(0, 3).map((question, index) => (
                        <button
                          key={index}
                          onClick={() => {
                            startChat();
                            setTimeout(() => sendMessage(question), 1000);
                          }}
                          className="block w-full text-left p-2 text-sm text-blue-600 hover:bg-blue-50 rounded border border-blue-200"
                        >
                          {question}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <>
                {/* Messages */}
                <div className="flex-1 overflow-y-auto p-4 space-y-4">
                  {messages.map((message) => (
                    <div
                      key={message.id}
                      className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                      <div className={`max-w-xs lg:max-w-md ${message.sender === 'user' ? 'order-2' : 'order-1'}`}>
                        <div className={`px-4 py-2 rounded-lg ${
                          message.sender === 'user' 
                            ? 'bg-blue-600 text-white' 
                            : 'bg-gray-100 text-gray-900'
                        }`}>
                          {message.sender !== 'user' && (
                            <p className="text-xs font-medium mb-1 opacity-75">
                              {message.senderName}
                            </p>
                          )}
                          <p className="text-sm">{message.message}</p>
                          <p className={`text-xs mt-1 ${
                            message.sender === 'user' ? 'text-blue-100' : 'text-gray-500'
                          }`}>
                            {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </p>
                        </div>
                      </div>
                      
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-medium ${
                        message.sender === 'user' ? 'order-1 ml-2 bg-blue-600 text-white' : 'order-2 mr-2 bg-gray-300 text-gray-700'
                      }`}>
                        {message.sender === 'user' ? 'You' : (connectedAgent?.avatar || 'A')}
                      </div>
                    </div>
                  ))}
                  
                  {isTyping && (
                    <div className="flex justify-start">
                      <div className="max-w-xs lg:max-w-md">
                        <div className="px-4 py-2 rounded-lg bg-gray-100 text-gray-900">
                          <div className="flex space-x-1">
                            <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                            <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                            <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                  <div ref={messagesEndRef} />
                </div>

                {/* Message Input */}
                <div className="border-t p-4">
                  <div className="flex space-x-2">
                    <Input
                      value={newMessage}
                      onChange={(e) => setNewMessage(e.target.value)}
                      placeholder="Type your message..."
                      onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                      className="flex-1"
                    />
                    <Button onClick={() => sendMessage()}>
                      <Send className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Support Info & FAQ */}
      <div className="space-y-6">
        {/* Available Agents */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <User className="h-5 w-5 text-blue-600" />
              <span>Available Agents</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {supportAgents.map((agent) => (
                <div key={agent.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="relative">
                      <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white font-medium">
                        {agent.avatar}
                      </div>
                      <div className={`absolute -bottom-1 -right-1 w-3 h-3 rounded-full border-2 border-white ${getStatusColor(agent.status)}`}></div>
                    </div>
                    <div>
                      <p className="font-medium text-sm">{agent.name}</p>
                      <p className="text-xs text-gray-600">{agent.specialty}</p>
                      <div className="flex items-center space-x-1 mt-1">
                        <Star className="h-3 w-3 text-yellow-500 fill-current" />
                        <span className="text-xs text-gray-600">{agent.rating}</span>
                      </div>
                    </div>
                  </div>
                  <Badge 
                    className={`text-xs ${
                      agent.status === 'online' ? 'bg-green-100 text-green-800' :
                      agent.status === 'busy' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-gray-100 text-gray-800'
                    }`}
                  >
                    {agent.status}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Contact Options */}
        <Card>
          <CardHeader>
            <CardTitle>Other Ways to Reach Us</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
              <Phone className="h-5 w-5 text-blue-600" />
              <div>
                <p className="font-medium text-sm">Phone Support</p>
                <p className="text-sm text-gray-600">1-800-LOANPRO</p>
                <p className="text-xs text-gray-500">Mon-Fri 8AM-8PM EST</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
              <Mail className="h-5 w-5 text-blue-600" />
              <div>
                <p className="font-medium text-sm">Email Support</p>
                <p className="text-sm text-gray-600">support@loanpro.com</p>
                <p className="text-xs text-gray-500">Response within 24 hours</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* FAQ */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <HelpCircle className="h-5 w-5 text-blue-600" />
              <span>Frequently Asked Questions</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {faqItems.map((item, index) => (
                <div key={index} className="border-b border-gray-200 pb-3 last:border-b-0">
                  <h4 className="font-medium text-sm text-gray-900 mb-2">
                    {item.question}
                  </h4>
                  <p className="text-sm text-gray-600">{item.answer}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}