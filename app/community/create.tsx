import { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, ScrollView,
  KeyboardAvoidingView, Platform, Image, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import * as ImagePicker from 'expo-image-picker';
import { Colors } from '../../constants/colors';
import { useCommunityStore, AnalysisCard } from '../../store/communityStore';
import { usePersonalColorStore } from '../../store/personalColorStore';
import { useBodyTypeStore } from '../../store/bodyTypeStore';
import { SEASON_INFO, BODY_SHAPE_INFO } from '../../constants/data';
import { COMMUNITY_CATEGORIES } from '../../constants/data';

const CATEGORIES = COMMUNITY_CATEGORIES.filter((c) => c !== '전체');

export default function CreatePost() {
  const router = useRouter();
  const { addPost } = useCommunityStore();
  const { result: pcResult } = usePersonalColorStore();
  const { result: btResult } = useBodyTypeStore();

  const [content, setContent] = useState('');
  const [category, setCategory] = useState('퍼스널컬러');
  const [tagInput, setTagInput] = useState('');
  const [tags, setTags] = useState<string[]>([]);
  const [isPosting, setIsPosting] = useState(false);
  const [imageUri, setImageUri] = useState<string | null>(null);
  const [attachedCard, setAttachedCard] = useState<AnalysisCard | null>(null);

  const pickImage = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('권한 필요', '갤러리 접근 권한이 필요합니다.');
      return;
    }
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.7,
    });
    if (!result.canceled) setImageUri(result.assets[0].uri);
  };

  const addTag = (tag: string) => {
    const clean = tag.trim().replace('#', '');
    if (clean && !tags.includes(clean) && tags.length < 5) {
      setTags([...tags, clean]);
      setTagInput('');
    }
  };

  const handleSubmit = async () => {
    if (!content.trim()) return;
    setIsPosting(true);
    await new Promise((r) => setTimeout(r, 400));
    addPost({
      authorName: '나',
      content: content.trim(),
      category,
      tags,
      imageUri: imageUri ?? undefined,
      analysisCard: attachedCard ?? undefined,
    });
    router.back();
  };

  // 분석 결과 카드 생성
  const pcCard: AnalysisCard | null = pcResult
    ? {
        type: 'personalColor',
        label: SEASON_INFO[pcResult.season].label,
        emoji: SEASON_INFO[pcResult.season].emoji,
        color: SEASON_INFO[pcResult.season].color,
        subLabel: `피부나이 ${pcResult.skinAge}살 · 상위 ${pcResult.percentile}%`,
      }
    : null;

  const btCard: AnalysisCard | null = btResult
    ? {
        type: 'bodyType',
        label: BODY_SHAPE_INFO[btResult.bodyShape].label,
        emoji: BODY_SHAPE_INFO[btResult.bodyShape].emoji,
        color: '#9B8BB4',
        subLabel: `몸매나이 ${btResult.bodyAge}살 · 상위 ${btResult.percentile}%`,
      }
    : null;

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()}>
            <Text style={styles.cancelText}>취소</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>글쓰기</Text>
          <TouchableOpacity onPress={handleSubmit} disabled={!content.trim() || isPosting}>
            <Text style={[styles.submitText, (!content.trim() || isPosting) && styles.submitDisabled]}>
              {isPosting ? '등록 중...' : '등록'}
            </Text>
          </TouchableOpacity>
        </View>

        <ScrollView style={styles.content} keyboardShouldPersistTaps="handled">
          {/* 카테고리 */}
          <Text style={styles.label}>카테고리</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: 20 }}>
            {CATEGORIES.map((cat) => (
              <TouchableOpacity
                key={cat}
                onPress={() => setCategory(cat)}
                style={[styles.chip, category === cat && styles.chipActive]}
              >
                <Text style={[styles.chipText, category === cat && styles.chipTextActive]}>{cat}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          {/* 내용 */}
          <Text style={styles.label}>내용</Text>
          <TextInput
            style={styles.contentInput}
            multiline
            numberOfLines={8}
            placeholder="패션, 퍼스널컬러, 스킨케어에 대한 이야기를 나눠보세요!"
            placeholderTextColor={Colors.textSecondary}
            value={content}
            onChangeText={setContent}
            maxLength={500}
            textAlignVertical="top"
          />
          <Text style={styles.charCount}>{content.length}/500</Text>

          {/* 사진 첨부 */}
          <Text style={styles.label}>사진 첨부</Text>
          {imageUri ? (
            <View style={styles.imagePreviewWrap}>
              <Image source={{ uri: imageUri }} style={styles.imagePreview} />
              <TouchableOpacity style={styles.imageRemove} onPress={() => setImageUri(null)}>
                <Text style={styles.imageRemoveText}>✕</Text>
              </TouchableOpacity>
            </View>
          ) : (
            <TouchableOpacity style={styles.imagePickBtn} onPress={pickImage}>
              <Text style={styles.imagePickIcon}>🖼️</Text>
              <Text style={styles.imagePickText}>갤러리에서 사진 선택</Text>
            </TouchableOpacity>
          )}

          {/* 내 분석 결과 첨부 */}
          {(pcCard || btCard) && (
            <>
              <Text style={[styles.label, { marginTop: 20 }]}>내 분석 결과 첨부</Text>
              <Text style={styles.attachSub}>결과를 첨부하면 더 생생한 후기를 공유할 수 있어요!</Text>
              <View style={styles.cardRow}>
                {pcCard && (
                  <TouchableOpacity
                    style={[styles.analysisCardBtn, attachedCard?.type === 'personalColor' && styles.analysisCardBtnActive]}
                    onPress={() => setAttachedCard(attachedCard?.type === 'personalColor' ? null : pcCard)}
                  >
                    <LinearGradient colors={[pcCard.color, Colors.secondary]} style={styles.analysisCardGrad}>
                      <Text style={styles.acEmoji}>{pcCard.emoji}</Text>
                      <Text style={styles.acLabel}>{pcCard.label}</Text>
                      <Text style={styles.acSub}>{pcCard.subLabel}</Text>
                    </LinearGradient>
                    {attachedCard?.type === 'personalColor' && (
                      <View style={styles.checkBadge}><Text style={styles.checkText}>✓</Text></View>
                    )}
                  </TouchableOpacity>
                )}
                {btCard && (
                  <TouchableOpacity
                    style={[styles.analysisCardBtn, attachedCard?.type === 'bodyType' && styles.analysisCardBtnActive]}
                    onPress={() => setAttachedCard(attachedCard?.type === 'bodyType' ? null : btCard)}
                  >
                    <LinearGradient colors={[btCard.color, '#4A4A8A']} style={styles.analysisCardGrad}>
                      <Text style={styles.acEmoji}>{btCard.emoji}</Text>
                      <Text style={styles.acLabel}>{btCard.label}</Text>
                      <Text style={styles.acSub}>{btCard.subLabel}</Text>
                    </LinearGradient>
                    {attachedCard?.type === 'bodyType' && (
                      <View style={styles.checkBadge}><Text style={styles.checkText}>✓</Text></View>
                    )}
                  </TouchableOpacity>
                )}
              </View>
            </>
          )}

          {/* 태그 */}
          <Text style={[styles.label, { marginTop: 20 }]}>태그 (최대 5개)</Text>
          <View style={styles.tagInputRow}>
            <TextInput
              style={styles.tagInput}
              placeholder="태그 입력 후 추가"
              placeholderTextColor={Colors.textSecondary}
              value={tagInput}
              onChangeText={setTagInput}
              onSubmitEditing={() => addTag(tagInput)}
              returnKeyType="done"
            />
            <TouchableOpacity style={styles.tagAddBtn} onPress={() => addTag(tagInput)}>
              <Text style={styles.tagAddBtnText}>추가</Text>
            </TouchableOpacity>
          </View>
          {tags.length > 0 && (
            <View style={styles.tagsWrap}>
              {tags.map((tag, i) => (
                <TouchableOpacity key={i} style={styles.tagChip} onPress={() => setTags(tags.filter((t) => t !== tag))}>
                  <Text style={styles.tagChipText}>#{tag}</Text>
                  <Text style={styles.tagRemove}>  ✕</Text>
                </TouchableOpacity>
              ))}
            </View>
          )}

          <View style={{ height: 60 }} />
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.background },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingVertical: 14, backgroundColor: Colors.surface, borderBottomWidth: 1, borderBottomColor: Colors.border },
  cancelText: { fontSize: 15, color: Colors.textSecondary },
  headerTitle: { fontSize: 16, fontWeight: '700', color: Colors.textPrimary },
  submitText: { fontSize: 15, fontWeight: '700', color: Colors.primary },
  submitDisabled: { color: Colors.textSecondary },
  content: { flex: 1, padding: 20 },
  label: { fontSize: 14, fontWeight: '600', color: Colors.textPrimary, marginBottom: 8 },
  chip: { paddingHorizontal: 16, paddingVertical: 7, borderRadius: 20, marginRight: 8, borderWidth: 1, borderColor: Colors.border, backgroundColor: Colors.surface },
  chipActive: { backgroundColor: Colors.primary, borderColor: Colors.primary },
  chipText: { fontSize: 13, color: Colors.textSecondary },
  chipTextActive: { color: '#fff', fontWeight: '600' },
  contentInput: { backgroundColor: Colors.surface, borderRadius: 14, borderWidth: 1, borderColor: Colors.border, padding: 14, fontSize: 14, color: Colors.textPrimary, minHeight: 160, lineHeight: 22 },
  charCount: { fontSize: 11, color: Colors.textSecondary, textAlign: 'right', marginTop: 4, marginBottom: 20 },
  imagePickBtn: { flexDirection: 'row', alignItems: 'center', gap: 10, backgroundColor: Colors.surface, borderRadius: 14, borderWidth: 1.5, borderColor: Colors.border, borderStyle: 'dashed', padding: 16, justifyContent: 'center', marginBottom: 4 },
  imagePickIcon: { fontSize: 22 },
  imagePickText: { fontSize: 14, color: Colors.textSecondary, fontWeight: '500' },
  imagePreviewWrap: { position: 'relative', marginBottom: 4 },
  imagePreview: { width: '100%', height: 200, borderRadius: 14, backgroundColor: Colors.border },
  imageRemove: { position: 'absolute', top: 8, right: 8, width: 28, height: 28, borderRadius: 14, backgroundColor: 'rgba(0,0,0,0.6)', alignItems: 'center', justifyContent: 'center' },
  imageRemoveText: { color: '#fff', fontSize: 12, fontWeight: '700' },
  attachSub: { fontSize: 12, color: Colors.textSecondary, marginBottom: 12, marginTop: -4 },
  cardRow: { flexDirection: 'row', gap: 12 },
  analysisCardBtn: { flex: 1, borderRadius: 16, overflow: 'hidden', borderWidth: 2, borderColor: 'transparent' },
  analysisCardBtnActive: { borderColor: Colors.primary },
  analysisCardGrad: { padding: 16, alignItems: 'center', gap: 4 },
  acEmoji: { fontSize: 28 },
  acLabel: { fontSize: 14, fontWeight: '800', color: '#fff' },
  acSub: { fontSize: 10, color: 'rgba(255,255,255,0.8)', textAlign: 'center' },
  checkBadge: { position: 'absolute', top: 8, right: 8, width: 22, height: 22, borderRadius: 11, backgroundColor: Colors.primary, alignItems: 'center', justifyContent: 'center' },
  checkText: { color: '#fff', fontSize: 12, fontWeight: '800' },
  tagInputRow: { flexDirection: 'row', gap: 10, marginBottom: 10 },
  tagInput: { flex: 1, backgroundColor: Colors.surface, borderRadius: 12, borderWidth: 1, borderColor: Colors.border, paddingHorizontal: 14, paddingVertical: 10, fontSize: 14, color: Colors.textPrimary },
  tagAddBtn: { backgroundColor: Colors.primary, borderRadius: 12, paddingHorizontal: 16, justifyContent: 'center' },
  tagAddBtnText: { color: '#fff', fontWeight: '600', fontSize: 13 },
  tagsWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  tagChip: { flexDirection: 'row', alignItems: 'center', backgroundColor: Colors.accent + '44', borderRadius: 12, paddingHorizontal: 10, paddingVertical: 5 },
  tagChipText: { fontSize: 12, color: Colors.primaryDark, fontWeight: '500' },
  tagRemove: { fontSize: 10, color: Colors.primaryDark },
});
