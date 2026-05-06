import { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, KeyboardAvoidingView, Platform, Share, Image } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors } from '../../constants/colors';
import { useCommunityStore } from '../../store/communityStore';

export default function PostDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { posts, toggleLike, addComment } = useCommunityStore();
  const [commentText, setCommentText] = useState('');

  const post = posts.find((p) => p.id === id);

  if (!post) {
    return (
      <SafeAreaView style={styles.safe}>
        <View style={styles.empty}>
          <Text style={styles.emptyText}>게시글을 찾을 수 없습니다</Text>
          <TouchableOpacity onPress={() => router.back()}>
            <Text style={styles.emptyBtn}>뒤로 가기</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  const handleComment = () => {
    if (!commentText.trim()) return;
    addComment(post.id, commentText.trim());
    setCommentText('');
  };

  const timeAgo = (date: Date) => {
    const diff = Date.now() - new Date(date).getTime();
    const mins = Math.floor(diff / 60000);
    if (mins < 60) return `${mins}분 전`;
    const hours = Math.floor(mins / 60);
    if (hours < 24) return `${hours}시간 전`;
    return `${Math.floor(hours / 24)}일 전`;
  };

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        {/* 헤더 */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
            <Text style={styles.backText}>← 뒤로</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>{post.category}</Text>
          <TouchableOpacity onPress={() => Share.share({ message: post.content })}>
            <Text style={styles.shareIcon}>↑</Text>
          </TouchableOpacity>
        </View>

        <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
          {/* 게시글 */}
          <View style={styles.postCard}>
            <View style={styles.postHeader}>
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>{post.authorName[0]}</Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.authorName}>{post.authorName}</Text>
                <Text style={styles.timeAgo}>{timeAgo(post.createdAt)}</Text>
              </View>
              <View style={styles.categoryBadge}>
                <Text style={styles.categoryBadgeText}>{post.category}</Text>
              </View>
            </View>
            <Text style={styles.postContent}>{post.content}</Text>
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
          </View>

          {/* 액션 */}
          <View style={styles.actionsRow}>
            <TouchableOpacity style={styles.actionBtn} onPress={() => toggleLike(post.id)}>
              <Text style={styles.actionBtnText}>{post.isLiked ? '❤️' : '🤍'}  좋아요 {post.likeCount}</Text>
            </TouchableOpacity>
            <View style={styles.actionBtn}>
              <Text style={styles.actionBtnText}>💬  댓글 {post.commentCount}</Text>
            </View>
          </View>

          <View style={styles.divider} />

          {/* 댓글 */}
          <Text style={styles.commentsTitle}>댓글 {post.comments.length}</Text>
          {post.comments.length === 0 ? (
            <View style={styles.noComments}>
              <Text style={styles.noCommentsText}>첫 댓글을 작성해 보세요! 😊</Text>
            </View>
          ) : (
            post.comments.map((comment) => (
              <View key={comment.id} style={styles.commentCard}>
                <View style={styles.commentAvatar}>
                  <Text style={styles.commentAvatarText}>{comment.authorName[0]}</Text>
                </View>
                <View style={{ flex: 1 }}>
                  <View style={styles.commentHeader}>
                    <Text style={styles.commentAuthor}>{comment.authorName}</Text>
                    <Text style={styles.commentTime}>{timeAgo(comment.createdAt)}</Text>
                  </View>
                  <Text style={styles.commentContent}>{comment.content}</Text>
                </View>
                <Text style={styles.commentLike}>🤍 {comment.likeCount}</Text>
              </View>
            ))
          )}
          <View style={{ height: 80 }} />
        </ScrollView>

        {/* 댓글 입력 */}
        <View style={styles.commentInputArea}>
          <TextInput
            style={styles.commentInput}
            placeholder="댓글을 입력하세요..."
            placeholderTextColor={Colors.textSecondary}
            value={commentText}
            onChangeText={setCommentText}
            multiline
          />
          <TouchableOpacity
            style={[styles.sendBtn, !commentText.trim() && styles.sendBtnDisabled]}
            onPress={handleComment}
            disabled={!commentText.trim()}
          >
            <Text style={styles.sendBtnText}>↑</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.background },
  empty: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  emptyText: { fontSize: 15, color: Colors.textSecondary, marginBottom: 16 },
  emptyBtn: { color: Colors.primary, fontWeight: '600' },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingVertical: 14, backgroundColor: Colors.surface, borderBottomWidth: 1, borderBottomColor: Colors.border },
  backBtn: {}, backText: { color: Colors.textPrimary, fontSize: 15 },
  headerTitle: { fontSize: 16, fontWeight: '600', color: Colors.textPrimary },
  shareIcon: { fontSize: 20, color: Colors.textSecondary },
  content: { flex: 1, padding: 16 },
  postCard: { backgroundColor: Colors.surface, borderRadius: 16, padding: 16, marginBottom: 12, borderWidth: 1, borderColor: Colors.border },
  postHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  avatar: { width: 38, height: 38, borderRadius: 19, backgroundColor: Colors.accent + '55', alignItems: 'center', justifyContent: 'center', marginRight: 10 },
  avatarText: { fontSize: 15, fontWeight: '700', color: Colors.primaryDark },
  authorName: { fontSize: 14, fontWeight: '600', color: Colors.textPrimary },
  timeAgo: { fontSize: 11, color: Colors.textSecondary },
  categoryBadge: { backgroundColor: Colors.accent + '44', paddingHorizontal: 8, paddingVertical: 3, borderRadius: 8 },
  categoryBadgeText: { fontSize: 10, color: Colors.primaryDark, fontWeight: '600' },
  postContent: { fontSize: 14, color: Colors.textPrimary, lineHeight: 22 },
  postImage: { width: '100%', height: 220, borderRadius: 12, marginTop: 12 },
  analysisCard: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 14, borderRadius: 14, marginTop: 12 },
  acEmoji: { fontSize: 30 },
  acLabel: { fontSize: 14, fontWeight: '800', color: '#fff' },
  acSub: { fontSize: 12, color: 'rgba(255,255,255,0.8)', marginTop: 2 },
  tagsRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginTop: 10 },
  tag: { fontSize: 12, color: Colors.primary, fontWeight: '500' },
  actionsRow: { flexDirection: 'row', gap: 12, marginBottom: 16 },
  actionBtn: { flexDirection: 'row', alignItems: 'center', backgroundColor: Colors.surface, borderRadius: 12, paddingHorizontal: 16, paddingVertical: 10, borderWidth: 1, borderColor: Colors.border },
  actionBtnText: { fontSize: 14, color: Colors.textSecondary },
  divider: { height: 1, backgroundColor: Colors.border, marginBottom: 16 },
  commentsTitle: { fontSize: 14, fontWeight: '600', color: Colors.textPrimary, marginBottom: 12 },
  noComments: { paddingVertical: 24, alignItems: 'center' },
  noCommentsText: { fontSize: 13, color: Colors.textSecondary },
  commentCard: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 14, gap: 10 },
  commentAvatar: { width: 30, height: 30, borderRadius: 15, backgroundColor: Colors.accent + '44', alignItems: 'center', justifyContent: 'center' },
  commentAvatarText: { fontSize: 12, fontWeight: '700', color: Colors.primaryDark },
  commentHeader: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 4 },
  commentAuthor: { fontSize: 12, fontWeight: '600', color: Colors.textPrimary },
  commentTime: { fontSize: 10, color: Colors.textSecondary },
  commentContent: { fontSize: 13, color: Colors.textPrimary, lineHeight: 19 },
  commentLike: { fontSize: 12, color: Colors.textSecondary, marginTop: 4 },
  commentInputArea: { flexDirection: 'row', alignItems: 'flex-end', gap: 8, padding: 12, backgroundColor: Colors.surface, borderTopWidth: 1, borderTopColor: Colors.border },
  commentInput: { flex: 1, backgroundColor: Colors.background, borderRadius: 22, paddingHorizontal: 16, paddingVertical: 10, fontSize: 14, color: Colors.textPrimary, maxHeight: 100 },
  sendBtn: { width: 44, height: 44, borderRadius: 22, backgroundColor: Colors.primary, alignItems: 'center', justifyContent: 'center' },
  sendBtnDisabled: { backgroundColor: Colors.border },
  sendBtnText: { color: '#fff', fontSize: 18, fontWeight: '700' },
});
