import { View, Text, StyleSheet, ScrollView, TouchableOpacity, FlatList, Image } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors } from '../../constants/colors';
import { useCommunityStore, Post } from '../../store/communityStore';
import { COMMUNITY_CATEGORIES } from '../../constants/data';

export default function CommunityScreen() {
  const router = useRouter();
  const { posts, selectedCategory, setCategory, toggleLike } = useCommunityStore();

  const filtered = selectedCategory === '전체' ? posts : posts.filter((p) => p.category === selectedCategory);

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.push('/')} style={styles.backBtn}>
          <Text style={styles.backText}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>커뮤니티</Text>
        <TouchableOpacity><Text style={styles.searchIcon}>🔍</Text></TouchableOpacity>
      </View>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoryScroll} contentContainerStyle={{ paddingHorizontal: 16, paddingVertical: 10 }}>
        {COMMUNITY_CATEGORIES.map((cat) => (
          <TouchableOpacity
            key={cat}
            onPress={() => setCategory(cat)}
            style={[styles.categoryChip, selectedCategory === cat && styles.categoryChipActive]}
          >
            <Text style={[styles.categoryChipText, selectedCategory === cat && styles.categoryChipTextActive]}>{cat}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: 16, paddingBottom: 100 }}
        ItemSeparatorComponent={() => <View style={{ height: 12 }} />}
        renderItem={({ item }) => (
          <TouchableOpacity onPress={() => router.push(`/community/${item.id}`)}>
            <PostCard post={item} onLike={() => toggleLike(item.id)} />
          </TouchableOpacity>
        )}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.emptyEmoji}>💬</Text>
            <Text style={styles.emptyText}>아직 게시글이 없어요</Text>
            <Text style={styles.emptySubText}>첫 글을 작성해 보세요!</Text>
          </View>
        }
      />

      <TouchableOpacity style={styles.fab} onPress={() => router.push('/community/create')}>
        <Text style={styles.fabIcon}>✏️</Text>
        <Text style={styles.fabText}>글쓰기</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

function PostCard({ post, onLike }: { post: Post; onLike: () => void }) {
  const CATEGORY_COLORS: Record<string, string> = {
    '퍼스널컬러': Colors.primary, '패션': Colors.secondary,
    '스킨케어': Colors.success, '메이크업': '#EC4899', '체형': '#3B82F6',
  };
  const catColor = CATEGORY_COLORS[post.category] ?? Colors.primary;
  const timeAgo = getTimeAgo(post.createdAt);

  return (
    <View style={styles.postCard}>
      <View style={styles.postHeader}>
        <View style={[styles.avatar, { backgroundColor: catColor + '33' }]}>
          <Text style={[styles.avatarText, { color: catColor }]}>{post.authorName[0]}</Text>
        </View>
        <View style={{ flex: 1 }}>
          <Text style={styles.authorName}>{post.authorName}</Text>
          <Text style={styles.timeAgo}>{timeAgo}</Text>
        </View>
        <View style={[styles.categoryBadge, { backgroundColor: catColor + '18' }]}>
          <Text style={[styles.categoryBadgeText, { color: catColor }]}>{post.category}</Text>
        </View>
      </View>
      <Text style={styles.postContent} numberOfLines={3}>{post.content}</Text>
      {post.imageUri && (
        <Image source={{ uri: post.imageUri }} style={styles.postImage} resizeMode="cover" />
      )}
      {post.analysisCard && (
        <LinearGradient
          colors={[post.analysisCard.color, post.analysisCard.type === 'bodyType' ? '#4A4A8A' : Colors.secondary]}
          style={styles.analysisCard}
          start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}
        >
          <Text style={styles.acEmoji}>{post.analysisCard.emoji}</Text>
          <View>
            <Text style={styles.acLabel}>{post.analysisCard.label}</Text>
            <Text style={styles.acSub}>{post.analysisCard.subLabel}</Text>
          </View>
        </LinearGradient>
      )}
      {post.tags.length > 0 && (
        <View style={styles.tagsRow}>
          {post.tags.map((tag, i) => (
            <Text key={i} style={styles.tag}>#{tag}</Text>
          ))}
        </View>
      )}
      <View style={styles.postFooter}>
        <TouchableOpacity style={styles.footerBtn} onPress={onLike}>
          <Text style={styles.footerBtnText}>{post.isLiked ? '❤️' : '🤍'} {post.likeCount}</Text>
        </TouchableOpacity>
        <View style={styles.footerBtn}>
          <Text style={styles.footerBtnText}>💬 {post.commentCount}</Text>
        </View>
        <View style={{ flex: 1 }} />
        <Text style={styles.shareIcon}>↑</Text>
      </View>
    </View>
  );
}

function getTimeAgo(date: Date): string {
  const diff = Date.now() - new Date(date).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 60) return `${mins}분 전`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}시간 전`;
  return `${Math.floor(hours / 24)}일 전`;
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.background },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingTop: 8, paddingBottom: 4, backgroundColor: Colors.surface },
  backBtn: { width: 32 },
  backText: { fontSize: 22, color: Colors.textPrimary },
  headerTitle: { fontSize: 18, fontWeight: 'bold', color: Colors.textPrimary },
  searchIcon: { fontSize: 22 },
  categoryScroll: { backgroundColor: Colors.surface, borderBottomWidth: 1, borderBottomColor: Colors.border },
  categoryChip: { height: 34, paddingHorizontal: 16, borderRadius: 17, marginRight: 8, borderWidth: 1, borderColor: Colors.border, alignItems: 'center', justifyContent: 'center' },
  categoryChipActive: { backgroundColor: Colors.primary, borderColor: Colors.primary },
  categoryChipText: { fontSize: 13, color: Colors.textSecondary, lineHeight: 18 },
  categoryChipTextActive: { color: '#fff', fontWeight: 'bold', lineHeight: 18 },
  postCard: { backgroundColor: Colors.surface, borderRadius: 16, padding: 16, borderWidth: 1, borderColor: Colors.border },
  postHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  avatar: { width: 36, height: 36, borderRadius: 18, alignItems: 'center', justifyContent: 'center', marginRight: 10 },
  avatarText: { fontSize: 14, fontWeight: 'bold' },
  authorName: { fontSize: 13, fontWeight: 'bold', color: Colors.textPrimary },
  timeAgo: { fontSize: 11, color: Colors.textSecondary },
  categoryBadge: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 8 },
  categoryBadgeText: { fontSize: 10, fontWeight: 'bold' },
  postContent: { fontSize: 13, color: Colors.textPrimary, lineHeight: 22, marginBottom: 8 },
  postImage: { width: '100%', height: 180, borderRadius: 12, marginBottom: 10 },
  analysisCard: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 12, borderRadius: 12, marginBottom: 10 },
  acEmoji: { fontSize: 28 },
  acLabel: { fontSize: 13, fontWeight: '800', color: '#fff' },
  acSub: { fontSize: 11, color: 'rgba(255,255,255,0.8)', marginTop: 2 },
  tagsRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginBottom: 10 },
  tag: { fontSize: 11, color: Colors.primary },
  postFooter: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  footerBtn: { flexDirection: 'row', alignItems: 'center' },
  footerBtnText: { fontSize: 13, color: Colors.textSecondary },
  shareIcon: { fontSize: 16, color: Colors.textSecondary },
  empty: { alignItems: 'center', paddingTop: 60 },
  emptyEmoji: { fontSize: 48, marginBottom: 12 },
  emptyText: { fontSize: 15, color: Colors.textSecondary },
  emptySubText: { fontSize: 12, color: Colors.textSecondary, marginTop: 4 },
  fab: { position: 'absolute', bottom: 24, right: 20, backgroundColor: Colors.primary, flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 20, paddingVertical: 12, borderRadius: 30, shadowColor: Colors.primary, shadowOpacity: 0.4, shadowRadius: 12, elevation: 8 },
  fabIcon: { fontSize: 16 },
  fabText: { color: '#fff', fontWeight: 'bold', fontSize: 14 },
});
