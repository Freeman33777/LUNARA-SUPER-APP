import React, { useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { BRAND, LIGHT_CARD_SHADOW } from './theme';

interface Conversation {
  id: string;
  emoji: string;
  name: string;
  preview: string;
  time: string;
  unread: number;
}

const INITIAL_CONVERSATIONS: Conversation[] = [
  {
    id: 'support',
    emoji: '🌙',
    name: 'Lunara Support',
    preview: 'Your refund of GH₵118.00 has been processed.',
    time: 'Just now',
    unread: 2,
  },
  {
    id: 'asanka',
    emoji: '🍲',
    name: 'Asanka Local Kitchen',
    preview:
      "Your order is being prepared. We'll let you know when it's on the way.",
    time: '12 min',
    unread: 1,
  },
  {
    id: 'rider',
    emoji: '🛺',
    name: 'Kwame · Pragya rider',
    preview: "I'm 3 minutes away. See you outside the main gate.",
    time: '1:24 PM',
    unread: 0,
  },
  {
    id: 'boadi',
    emoji: '🏘️',
    name: 'Boadi Neighbours',
    preview: 'Mama Gold: Waakye Wednesday is here! GH₵18 delivered.',
    time: 'Yesterday',
    unread: 0,
  },
];

export default function MessagesScreen() {
  const [conversations, setConversations] = useState(INITIAL_CONVERSATIONS);
  const totalUnread = conversations.reduce(
    (sum, conversation) => sum + conversation.unread,
    0,
  );

  const markAsRead = (id: string) => {
    setConversations((previous) =>
      previous.map((conversation) =>
        conversation.id === id ? { ...conversation, unread: 0 } : conversation,
      ),
    );
  };

  const markAllAsRead = () => {
    setConversations((previous) =>
      previous.map((conversation) => ({ ...conversation, unread: 0 })),
    );
  };

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.header}>
        <Text style={styles.eyebrow}>LUNARA INBOX</Text>
        <Text style={styles.title}>Messages</Text>
        <Text style={styles.subtitle}>
          Chats with riders, kitchens and support.
        </Text>
      </View>

      <View style={styles.summaryRow}>
        <Text style={styles.sectionTitle}>Conversations</Text>
        <TouchableOpacity
          onPress={markAllAsRead}
          disabled={totalUnread === 0}
          accessibilityRole="button"
          accessibilityLabel="Mark all conversations as read"
          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
        >
          <Text
            style={[
              styles.markAllText,
              totalUnread === 0 && styles.markAllTextDisabled,
            ]}
          >
            Mark all read
          </Text>
        </TouchableOpacity>
      </View>
      <Text style={styles.unreadLine}>
        {totalUnread === 0
          ? "You're all caught up."
          : `${totalUnread} unread message${totalUnread === 1 ? '' : 's'}`}
      </Text>

      {conversations.map((conversation) => {
        const hasUnread = conversation.unread > 0;
        return (
          <TouchableOpacity
            key={conversation.id}
            style={[styles.card, hasUnread && styles.cardUnread]}
            activeOpacity={0.8}
            onPress={() => markAsRead(conversation.id)}
            accessibilityRole="button"
            accessibilityLabel={`${conversation.name}${
              hasUnread ? `, ${conversation.unread} unread` : ''
            }. Tap to mark as read.`}
          >
            <View style={styles.avatar}>
              <Text style={styles.avatarEmoji}>{conversation.emoji}</Text>
            </View>
            <View style={styles.info}>
              <View style={styles.topLine}>
                <Text style={styles.name} numberOfLines={1}>
                  {conversation.name}
                </Text>
                <Text style={styles.time}>{conversation.time}</Text>
              </View>
              <View style={styles.bottomLine}>
                <Text
                  style={[styles.preview, hasUnread && styles.previewUnread]}
                  numberOfLines={2}
                >
                  {conversation.preview}
                </Text>
                {hasUnread ? (
                  <View style={styles.badge}>
                    <Text style={styles.badgeText}>{conversation.unread}</Text>
                  </View>
                ) : null}
              </View>
            </View>
          </TouchableOpacity>
        );
      })}

      <Text style={styles.footnote}>
        Tap a conversation to mark its messages as read.
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: BRAND.page },
  content: { paddingBottom: 40 },
  header: {
    backgroundColor: BRAND.navy,
    paddingTop: 60,
    paddingBottom: 22,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  eyebrow: {
    color: BRAND.onNavyMuted,
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1.5,
    marginBottom: 6,
  },
  title: { fontSize: 32, fontWeight: '800', color: BRAND.white },
  subtitle: { color: BRAND.onNavyMuted, fontSize: 14, marginTop: 8 },

  summaryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    marginTop: 20,
  },
  sectionTitle: { fontSize: 15, fontWeight: '700', color: BRAND.navy },
  markAllText: { fontSize: 12, fontWeight: '700', color: BRAND.orange },
  markAllTextDisabled: { color: BRAND.muted },
  unreadLine: {
    fontSize: 11,
    color: BRAND.muted,
    paddingHorizontal: 16,
    marginTop: 3,
    marginBottom: 10,
  },

  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: BRAND.white,
    borderRadius: 16,
    padding: 12,
    marginHorizontal: 16,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: 'transparent',
    ...LIGHT_CARD_SHADOW,
  },
  cardUnread: { borderColor: BRAND.navy },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: BRAND.goldSoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  avatarEmoji: { fontSize: 23 },
  info: { flex: 1, minWidth: 0 },
  topLine: { flexDirection: 'row', alignItems: 'center' },
  name: { flex: 1, fontSize: 14, fontWeight: '700', color: BRAND.navy },
  time: { fontSize: 11, color: BRAND.muted, marginLeft: 8 },
  bottomLine: { flexDirection: 'row', alignItems: 'center', marginTop: 3 },
  preview: { flex: 1, fontSize: 12, lineHeight: 17, color: BRAND.muted },
  previewUnread: { color: BRAND.ink, fontWeight: '600' },
  badge: {
    minWidth: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: BRAND.navy,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 5,
    marginLeft: 8,
  },
  badgeText: { color: BRAND.white, fontSize: 11, fontWeight: '800' },

  footnote: {
    fontSize: 11,
    color: BRAND.muted,
    paddingHorizontal: 18,
    marginTop: 4,
  },
});
