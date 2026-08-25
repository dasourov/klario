import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { Sparkles, Send, FileText, Bot, User, HelpCircle } from 'lucide-react-native';
import { AppHeaderMobile } from '../../src/components/mobile/AppHeaderMobile';
import { useAuth } from '../../src/context/AuthContext';
import { colors } from '../../src/theme/colors';

interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  docTitle?: string;
  time: string;
}

export default function AssistantScreen() {
  const { user } = useAuth();
  const firstName = user?.full_name?.trim()?.split(' ')[0] || user?.email?.split('@')[0] || 'there';

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      sender: 'assistant',
      text: `Guten Tag, ${firstName}! I am your Klario Document AI Assistant. I can answer questions, summarize notices, or translate legal terms across all your saved documents.`,
      time: '12:00 PM',
    },
    {
      id: '2',
      sender: 'user',
      text: 'What do I need to do for my residence permit extension?',
      time: '12:01 PM',
    },
    {
      id: '3',
      sender: 'assistant',
      text: 'According to your notice from Ausländerbehörde München (Doc #2), you must submit 3 recent payslips, your rental contract, and health insurance certificate by August 25, 2026.',
      docTitle: 'Aufenthaltstitel Extension Notice',
      time: '12:01 PM',
    },
  ]);

  const [input, setInput] = useState('');

  const suggestedPrompts = [
    'What is my utility refund amount?',
    'Summarize residence registration details',
    'Do I have any TK insurance tasks?',
  ];

  const handleSend = (textToSend?: string) => {
    const query = textToSend || input;
    if (!query.trim()) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: 'user',
      text: query,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInput('');

    // Simulate AI response
    setTimeout(() => {
      let aiText = 'I scanned your stored documents. ';
      let docTitle = 'Anmeldung Bestätigung';

      if (query.toLowerCase().includes('utility') || query.toLowerCase().includes('refund')) {
        aiText = 'Your 2025 Nebenkostenabrechnung confirms a credit balance of €142.50. SüdHaus Immobilien will transfer it to your bank account by August 31, 2026.';
        docTitle = 'Nebenkostenabrechnung 2025';
      } else if (query.toLowerCase().includes('tk') || query.toLowerCase().includes('insurance')) {
        aiText = 'Your Techniker Krankenkasse policy confirms your contribution rate remains unchanged at 1.2%. No payment adjustment is required.';
        docTitle = 'Techniker Krankenkasse Policy';
      } else {
        aiText = 'Your residence registration (Anmeldung) was completed at KVR Munich for Leopoldstraße 42 under reference KVR-2026-89412.';
      }

      const assistantMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'assistant',
        text: aiText,
        docTitle,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, assistantMsg]);
    }, 1000);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <AppHeaderMobile title="AI Assistant" subtitle="Document Q&A & Copilot" />

      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          style={styles.chatScroll}
          contentContainerStyle={styles.chatContent}
          showsVerticalScrollIndicator={false}
        >
          {messages.map((msg) => (
            <View
              key={msg.id}
              style={[
                styles.messageRow,
                msg.sender === 'user' ? styles.userRow : styles.assistantRow,
              ]}
            >
              {msg.sender === 'assistant' && (
                <View style={styles.avatarAssistant}>
                  <Sparkles size={14} color="#ffffff" />
                </View>
              )}

              <View
                style={[
                  styles.messageBubble,
                  msg.sender === 'user' ? styles.userBubble : styles.assistantBubble,
                ]}
              >
                <Text
                  style={[
                    styles.messageText,
                    msg.sender === 'user' ? styles.userText : styles.assistantText,
                  ]}
                >
                  {msg.text}
                </Text>

                {msg.docTitle && (
                  <View style={styles.docBadge}>
                    <FileText size={12} color={colors.primary} />
                    <Text style={styles.docBadgeText}>{msg.docTitle}</Text>
                  </View>
                )}

                <Text
                  style={[
                    styles.timeText,
                    msg.sender === 'user' ? styles.userTime : styles.assistantTime,
                  ]}
                >
                  {msg.time}
                </Text>
              </View>

              {msg.sender === 'user' && (
                <View style={styles.avatarUser}>
                  <User size={14} color={colors.textSecondary} />
                </View>
              )}
            </View>
          ))}
        </ScrollView>

        {/* Suggested Prompts */}
        <View style={styles.promptsContainer}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {suggestedPrompts.map((prompt, idx) => (
              <TouchableOpacity
                key={idx}
                style={styles.promptPill}
                onPress={() => handleSend(prompt)}
                activeOpacity={0.7}
              >
                <HelpCircle size={12} color={colors.primary} />
                <Text style={styles.promptText}>{prompt}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Input Bar */}
        <View style={styles.inputContainer}>
          <TextInput
            style={styles.textInput}
            placeholder="Ask a question about your documents..."
            placeholderTextColor={colors.textMuted}
            value={input}
            onChangeText={setInput}
            onSubmitEditing={() => handleSend()}
          />
          <TouchableOpacity
            style={[styles.sendButton, !input.trim() && styles.sendButtonDisabled]}
            onPress={() => handleSend()}
            disabled={!input.trim()}
            activeOpacity={0.8}
          >
            <Send size={16} color="#ffffff" />
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.surface,
  },
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  chatScroll: {
    flex: 1,
  },
  chatContent: {
    padding: 16,
    gap: 14,
  },
  messageRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 8,
  },
  userRow: {
    justifyContent: 'flex-end',
  },
  assistantRow: {
    justifyContent: 'flex-start',
  },
  avatarAssistant: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
  },
  avatarUser: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: colors.borderLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
  },
  messageBubble: {
    maxWidth: '80%',
    borderRadius: 16,
    padding: 12,
  },
  userBubble: {
    backgroundColor: colors.primary,
    borderBottomRightRadius: 4,
  },
  assistantBubble: {
    backgroundColor: colors.surface,
    borderBottomLeftRadius: 4,
    borderWidth: 1,
    borderColor: colors.borderLight,
  },
  messageText: {
    fontSize: 14,
    lineHeight: 20,
  },
  userText: {
    color: '#ffffff',
  },
  assistantText: {
    color: colors.text,
  },
  docBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: colors.primaryLight,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    marginTop: 8,
    alignSelf: 'flex-start',
  },
  docBadgeText: {
    fontSize: 11,
    fontWeight: '600',
    color: colors.primary,
  },
  timeText: {
    fontSize: 10,
    marginTop: 4,
    alignSelf: 'flex-end',
  },
  userTime: {
    color: 'rgba(255, 255, 255, 0.7)',
  },
  assistantTime: {
    color: colors.textMuted,
  },
  promptsContainer: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: colors.surface,
    borderTopWidth: 1,
    borderTopColor: colors.borderLight,
  },
  promptPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: colors.primaryLight,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    marginRight: 8,
  },
  promptText: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.primary,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
    backgroundColor: colors.surface,
    borderTopWidth: 1,
    borderTopColor: colors.borderLight,
    gap: 10,
  },
  textInput: {
    flex: 1,
    backgroundColor: colors.background,
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 10,
    fontSize: 14,
    color: colors.text,
    maxHeight: 100,
  },
  sendButton: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sendButtonDisabled: {
    backgroundColor: colors.textMuted,
  },
});
