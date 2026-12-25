import React, { useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { BRAND, LIGHT_CARD_SHADOW } from './theme';

interface Group {
  id: string;
  emoji: string;
  name: string;
  meta: string;
}

interface Post {
  id: string;
  emoji: string;
  author: string;
  time: string;
  text: string;
  likes: number;
}

const GROUPS: Group[] = [
  {
    id: 'foodies',
    emoji: '🍲',
    name: 'Kumasi Foodies',
    meta: '12.4k members · Food & dining',
  },
  {
    id: 'boadi',
    emoji: '🏘️',
    name: 'Boadi Neighbours',
    meta: '3.1k members · Local community',
  },
  {
    id: 'riders',
    emoji: '🛣️',
    name: 'Lunara Riders Club',
    meta: '5.8k members · Rides & travel',
  },
];

const POSTS: Post[] = [
  {
    id: 'waakye-wednesday',
    emoji: '🍚',
    author: 'Mama Gold',
    time: '2h ago',
    text: 'Waakye Wednesday is back! Fresh waakye with egg and shito — delivered hot to your door.',
    likes: 42,
  },
  {
    id: 'spice-hub',
    emoji: '🍛',
    author: 'Spice Hub',
    time: '5h ago',
    text: 'New party jollof platter just dropped. Who is trying it tonight?',
    likes: 27,
  },
];

export default function SocialScreen() {
  const [joined, setJoined] = useState<Record<string, boolean>>({});
  const [liked, setLiked] = useState<Record<string, boolean>>({});

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.header}>
        <Text style={styles.eyebrow}>LUNARA COMMUNITY</Text>
        <Text style={styles.title}>Social</Text>
        <Text style={styles.subtitle}>
          Good food, good people, good vibes in Kumasi.
        </Text>
      </View>

      <Text style={styles.sectionTitle}>Groups near you</Text>
      {GROUPS.map((group) => {
        const isJoined = Boolean(joined[group.id]);
        return (
          <View key={group.id} style={styles.groupCard}>
            <View style={styles.groupIconTile}>
              <Text style={styles.groupEmoji}>{group.emoji}</Text>
            </View>
            <View style={styles.groupInfo}>
              <Text style={styles.groupName}>{group.name}</Text>
              <Text style={styles.groupMeta}>{group.meta}</Text>
            </View>
            <TouchableOpacity
              style={[styles.joinButton, isJoined && styles.joinButtonJoined]}
              activeOpacity={0.8}
              onPress={() =>
                setJoined((previous) => ({
                  ...previous,
                  [group.id]: !previous[group.id],
                }))
              }
              accessibilityRole="button"
              accessibilityLabel={
                isJoined ? `Leave ${group.name}` : `Join ${group.name}`
              }
              accessibilityState={{ selected: isJoined }}
            >
              <Text
                style={[styles.joinText, isJoined && styles.joinTextJoined]}
              >
                {isJoined ? 'Joined' : 'Join'}
              </Text>
            </TouchableOpacity>
          </View>
        );
      })}

      <Text style={styles.sectionTitle}>Latest from the community</Text>
      {POSTS.map((post) => {
        const isLiked = Boolean(liked[post.id]);
        return (
          <View key={post.id} style={styles.postCard}>
            <View style={styles.postHeader}>
              <View style={styles.avatar}>
                <Text style={styles.avatarEmoji}>{post.emoji}</Text>
              </View>
              <View style={styles.postAuthorBlock}>
                <Text style={styles.postAuthor}>{post.author}</Text>
                <Text style={styles.postTime}>{post.time}</Text>
              </View>
            </View>
            <Text style={styles.postText}>{post.text}</Text>
            <TouchableOpacity
              style={styles.likeButton}
              activeOpacity={0.7}
              onPress={() =>
                setLiked((previous) => ({
                  ...previous,
                  [post.id]: !previous[post.id],
                }))
              }
              accessibilityRole="button"
              accessibilityLabel={
                isLiked
                  ? `Unlike post by ${post.author}`
                  : `Like post by ${post.author}`
              }
              accessibilityState={{ selected: isLiked }}
            >
              <Text style={[styles.likeText, isLiked && styles.likeTextActive]}>
                {isLiked ? '♥' : '♡'} {post.likes + (isLiked ? 1 : 0)}
              </Text>
            </TouchableOpacity>
          </View>
        );
      })}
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

  sectionTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: BRAND.navy,
    paddingHorizontal: 16,
    marginTop: 20,
    marginBottom: 10,
  },

  groupCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: BRAND.white,
    borderRadius: 16,
    padding: 12,
    marginHorizontal: 16,
    marginBottom: 10,
    ...LIGHT_CARD_SHADOW,
  },
  groupIconTile: {
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: BRAND.goldSoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  groupEmoji: { fontSize: 24 },
  groupInfo: { flex: 1, minWidth: 0 },
  groupName: { fontSize: 15, fontWeight: '700', color: BRAND.navy },
  groupMeta: { fontSize: 11, color: BRAND.muted, marginTop: 3 },
  joinButton: {
    backgroundColor: BRAND.navy,
    borderRadius: 99,
    paddingHorizontal: 14,
    paddingVertical: 7,
    marginLeft: 8,
  },
  joinButtonJoined: {
    backgroundColor: BRAND.page,
    borderWidth: 1,
    borderColor: BRAND.border,
  },
  joinText: { color: BRAND.white, fontSize: 12, fontWeight: '700' },
  joinTextJoined: { color: BRAND.muted },

  postCard: {
    backgroundColor: BRAND.white,
    borderRadius: 16,
    padding: 14,
    marginHorizontal: 16,
    marginBottom: 10,
    ...LIGHT_CARD_SHADOW,
  },
  postHeader: { flexDirection: 'row', alignItems: 'center' },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: BRAND.goldSoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  avatarEmoji: { fontSize: 20 },
  postAuthorBlock: { flex: 1, minWidth: 0 },
  postAuthor: { fontSize: 14, fontWeight: '700', color: BRAND.navy },
  postTime: { fontSize: 11, color: BRAND.muted, marginTop: 1 },
  postText: {
    fontSize: 13,
    lineHeight: 19,
    color: BRAND.ink,
    marginTop: 10,
  },
  likeButton: { alignSelf: 'flex-start', marginTop: 10, paddingVertical: 2 },
  likeText: { fontSize: 12, fontWeight: '700', color: BRAND.muted },
  likeTextActive: { color: BRAND.orange },
});
