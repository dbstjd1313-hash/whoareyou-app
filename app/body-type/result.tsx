import { useRef } from 'react';
import { ScrollView, View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import * as WebBrowser from 'expo-web-browser';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import ViewShot from 'react-native-view-shot';
import * as ExpoSharing from 'expo-sharing';
import { Colors } from '../../constants/colors';
import { useBodyTypeStore } from '../../store/bodyTypeStore';
import { useUserStore } from '../../store/userStore';
import { BODY_SHAPE_INFO } from '../../constants/data';
import type { Product } from '../../constants/data';

export default function BodyTypeResult() {
  const router = useRouter();
  const { result, clearResult } = useBodyTypeStore();
  const { name, gender } = useUserStore();
  const shareCardRef = useRef<ViewShot>(null);

  if (!result) {
    return (
      <View style={styles.empty}>
        <Text style={styles.emptyText}>결과가 없습니다</Text>
        <TouchableOpacity onPress={() => router.replace('/body-type')}>
          <Text style={styles.emptyBtn}>다시 진단하기</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const info = BODY_SHAPE_INFO[result.bodyShape];
  const displayName = name || '나';
  const bodyAgeDiff = result.actualAge - result.bodyAge;

  const handleShareImage = async () => {
    try {
      const uri = await (shareCardRef.current as any)?.capture();
      if (!uri) throw new Error();
      const canShare = await ExpoSharing.isAvailableAsync();
      if (canShare) {
        await ExpoSharing.shareAsync(uri, { mimeType: 'image/png', dialogTitle: '체형 분석 결과 공유' });
      }
    } catch {
      Alert.alert('공유 실패', '잠시 후 다시 시도해주세요.');
    }
  };

  const handleRetry = () => {
    clearResult();
    router.replace('/body-type/scan');
  };

  const fashionEmoji = (category: string) => {
    if (category.includes('원피스')) return '👗';
    if (category.includes('팬츠') || category.includes('바지')) return '👖';
    if (category.includes('스커트')) return '🩱';
    if (category.includes('아우터') || category.includes('재킷')) return '🧥';
    if (category.includes('셔츠') || category.includes('블라우스')) return '👔';
    return '👕';
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <LinearGradient colors={['#9B8BB4', '#7B6E8D', '#4A4A8A']} style={styles.header}>
          <View style={styles.headerTop}>
            <TouchableOpacity onPress={() => router.replace('/')} style={styles.backBtn}>
              <Text style={styles.backText}>← 홈으로</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={handleShareImage} style={styles.shareBtn}>
              <Text style={styles.shareBtnText}>공유 ↑</Text>
            </TouchableOpacity>
          </View>
          <Text style={styles.shapeEmoji}>{info.emoji}</Text>
          <Text style={styles.shapeLabel}>{info.label}</Text>
          <Text style={styles.shapeSubtitle}>체형 분석 완료</Text>
        </LinearGradient>

        <View style={styles.content}>
          {/* 몸매 나이 카드 */}
          <LinearGradient colors={['#9B8BB422', '#4A4A8A22']} style={styles.ageCard}>
            <View style={styles.ageRow}>
              <View style={styles.ageBlock}>
                <Text style={styles.ageLabel}>실제 나이</Text>
                <Text style={styles.ageValue}>{result.actualAge}살</Text>
              </View>
              <Text style={styles.ageArrow}>→</Text>
              <View style={styles.ageBlock}>
                <Text style={styles.ageLabel}>몸매 나이</Text>
                <Text style={[styles.ageValue, { color: bodyAgeDiff >= 0 ? Colors.success : Colors.error }]}>
                  {result.bodyAge}살
                </Text>
              </View>
            </View>
            <Text style={styles.ageBadge}>
              {bodyAgeDiff > 0
                ? `🎉 실제보다 ${bodyAgeDiff}살 젊어 보여요!`
                : bodyAgeDiff === 0
                ? '😊 나이에 딱 맞는 체형이에요!'
                : `💪 꾸준한 관리로 개선할 수 있어요!`}
            </Text>
            <View style={styles.percentileRow}>
              <Text style={styles.percentileEmoji}>🏆</Text>
              <Text style={styles.percentileText}>
                동 연령대 상위 <Text style={styles.percentileNum}>{result.percentile}%</Text>
              </Text>
            </View>
          </LinearGradient>

          {/* 공유 카드 (ViewShot 대상) */}
          <ViewShot ref={shareCardRef} options={{ format: 'png', quality: 1 }} style={styles.shareCardWrap}>
            <LinearGradient colors={['#9B8BB4', '#7B6E8D', '#2C2C54']} style={styles.shareCard}>
              <Text style={styles.scAppName}>✨ 후알유 · AI 체형 분석</Text>
              <Text style={styles.scHook}>
                {`"${displayName}의 몸매 나이는 ${result.bodyAge}살?!"`}
              </Text>
              <Text style={styles.scRealAge}>
                실제 나이 {result.actualAge}살 · 동 연령대 상위 {result.percentile}%
              </Text>
              <Text style={styles.scEmoji}>{info.emoji}</Text>
              <Text style={styles.scShape}>{info.label}</Text>
              <View style={styles.scTags}>
                {result.fashionStyles.slice(0, 4).map((s, i) => (
                  <View key={i} style={styles.scTag}>
                    <Text style={styles.scTagText}>{s}</Text>
                  </View>
                ))}
              </View>
              <View style={styles.scCta}>
                <Text style={styles.scCtaText}>📱 나도 분석하기 → 후알유 무료 다운로드</Text>
              </View>
              <Text style={styles.scSub}>내 몸매 나이는 몇 살일까? 지금 바로 확인해보세요!</Text>
            </LinearGradient>
          </ViewShot>

          {/* 체형 설명 */}
          <View style={styles.card}>
            <View style={styles.cardTitleRow}>
              <Text style={styles.cardEmoji}>{info.emoji}</Text>
              <Text style={styles.cardTitle}>{info.label}</Text>
            </View>
            <Text style={styles.description}>{result.description}</Text>
          </View>

          {/* 추천 스타일 */}
          <View style={styles.card}>
            <Text style={styles.cardTitleGreen}>✅ 추천 스타일</Text>
            <View style={styles.styleTagsWrap}>
              {result.fashionStyles.map((style, i) => (
                <View key={i} style={styles.styleTagGreen}>
                  <Text style={styles.styleTagGreenText}>{style}</Text>
                </View>
              ))}
            </View>
          </View>

          {/* 피해야 할 스타일 */}
          <View style={styles.avoidCard}>
            <Text style={styles.avoidTitle}>🚫 피해야 할 스타일</Text>
            <View style={styles.styleTagsWrap}>
              {result.avoidStyles.map((style, i) => (
                <View key={i} style={styles.styleTagRed}>
                  <Text style={styles.styleTagRedText}>{style}</Text>
                </View>
              ))}
            </View>
          </View>

          {/* 스타일 팁 */}
          <View style={styles.tipsCard}>
            <Text style={styles.tipsTitle}>💡 스타일 팁</Text>
            <Text style={styles.tipsText}>{result.tips}</Text>
          </View>

          {/* 패션 추천 */}
          <Text style={styles.sectionTitle}>
            {gender === 'male' ? '👔 체형 맞춤 패션 추천' : '👗 체형 맞춤 패션 추천'}
          </Text>
          <Text style={styles.sectionSub}>{info.label}에 딱 맞는 스타일</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: 20 }}>
            {result.fashionProducts.map((product: Product) => (
              <TouchableOpacity
                key={product.id}
                style={styles.productCard}
                onPress={() => WebBrowser.openBrowserAsync(product.affiliateUrl)}
              >
                <View style={styles.productImageBox}>
                  <Text style={styles.productEmoji}>{fashionEmoji(product.category)}</Text>
                  <View style={styles.categoryBadge}>
                    <Text style={styles.categoryBadgeText}>{product.category}</Text>
                  </View>
                  <View style={styles.ratingBadge}>
                    <Text style={styles.ratingText}>⭐ {product.rating}</Text>
                  </View>
                </View>
                <View style={styles.productInfo}>
                  <Text style={styles.productBrand}>{product.brand}</Text>
                  <Text style={styles.productName} numberOfLines={2}>{product.name}</Text>
                  <Text style={styles.productPrice}>{product.price}</Text>
                  <View style={styles.buyBtn}>
                    <Text style={styles.buyBtnText}>🛒 구매하기</Text>
                  </View>
                </View>
              </TouchableOpacity>
            ))}
          </ScrollView>

          {/* 공유 버튼 */}
          <View style={styles.shareActionCard}>
            <Text style={styles.shareCardTitle}>📤 결과 공유하기</Text>
            <Text style={styles.shareCardSub}>이미지 카드 + "내 몸매나이는 몇살?" 문구로 공유돼요!</Text>
            <TouchableOpacity style={styles.shareBtn2} onPress={handleShareImage}>
              <Text style={styles.shareBtn2Text}>🖼️  이미지로 공유하기 (카카오톡, 인스타 등)</Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity style={styles.retryBtn} onPress={handleRetry}>
            <Text style={styles.retryText}>🔄  다시 진단하기</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.crossBtn} onPress={() => router.replace('/personal-color')}>
            <Text style={styles.crossBtnText}>🎨  퍼스널컬러 진단하러 가기 →</Text>
          </TouchableOpacity>
          <View style={{ height: 40 }} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.background },
  empty: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  emptyText: { fontSize: 16, color: Colors.textSecondary, marginBottom: 16 },
  emptyBtn: { color: Colors.secondary, fontWeight: '600' },
  header: { paddingTop: 20, paddingBottom: 32, paddingHorizontal: 24 },
  headerTop: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 24 },
  backBtn: {}, backText: { color: 'rgba(255,255,255,0.9)', fontSize: 15 },
  shareBtn: { backgroundColor: 'rgba(255,255,255,0.2)', paddingHorizontal: 14, paddingVertical: 6, borderRadius: 12 },
  shareBtnText: { color: '#fff', fontSize: 13, fontWeight: '600' },
  shapeEmoji: { fontSize: 40, marginBottom: 6 },
  shapeLabel: { fontSize: 28, fontWeight: '800', color: '#fff', marginBottom: 4 },
  shapeSubtitle: { fontSize: 13, color: 'rgba(255,255,255,0.8)' },
  content: { padding: 20 },
  ageCard: { borderRadius: 20, padding: 20, marginBottom: 20 },
  ageRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 16, marginBottom: 12 },
  ageBlock: { alignItems: 'center' },
  ageLabel: { fontSize: 11, color: Colors.textSecondary, marginBottom: 4 },
  ageValue: { fontSize: 28, fontWeight: '800', color: Colors.textPrimary },
  ageArrow: { fontSize: 20, color: Colors.textSecondary },
  ageBadge: { textAlign: 'center', fontSize: 14, fontWeight: '600', color: Colors.textPrimary, marginBottom: 10 },
  percentileRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6 },
  percentileEmoji: { fontSize: 16 },
  percentileText: { fontSize: 14, color: Colors.textSecondary },
  percentileNum: { fontSize: 16, fontWeight: '800', color: Colors.secondary },
  shareCardWrap: { borderRadius: 20, overflow: 'hidden', marginBottom: 20 },
  shareCard: { padding: 24, alignItems: 'center' },
  scAppName: { fontSize: 11, color: 'rgba(255,255,255,0.7)', marginBottom: 10, letterSpacing: 1 },
  scHook: { fontSize: 18, fontWeight: '800', color: '#fff', textAlign: 'center', marginBottom: 4, lineHeight: 26 },
  scRealAge: { fontSize: 11, color: 'rgba(255,255,255,0.75)', marginBottom: 16 },
  scEmoji: { fontSize: 44, marginBottom: 6 },
  scShape: { fontSize: 22, fontWeight: '800', color: '#fff', marginBottom: 12 },
  scTags: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, justifyContent: 'center', marginBottom: 16 },
  scTag: { backgroundColor: 'rgba(255,255,255,0.2)', borderRadius: 12, paddingHorizontal: 10, paddingVertical: 4 },
  scTagText: { fontSize: 11, color: '#fff', fontWeight: '500' },
  scCta: { backgroundColor: 'rgba(255,255,255,0.25)', borderRadius: 20, paddingHorizontal: 20, paddingVertical: 10, marginBottom: 8, borderWidth: 1, borderColor: 'rgba(255,255,255,0.4)' },
  scCtaText: { color: '#fff', fontSize: 13, fontWeight: '700', textAlign: 'center' },
  scSub: { fontSize: 10, color: 'rgba(255,255,255,0.6)', textAlign: 'center' },
  card: { backgroundColor: Colors.surface, borderRadius: 16, padding: 18, marginBottom: 16, borderWidth: 1, borderColor: Colors.border },
  cardTitleRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 10 },
  cardEmoji: { fontSize: 22 },
  cardTitle: { fontSize: 16, fontWeight: '700', color: Colors.textPrimary },
  cardTitleGreen: { fontSize: 14, fontWeight: '700', color: Colors.success, marginBottom: 10 },
  description: { fontSize: 13, color: Colors.textPrimary, lineHeight: 22 },
  styleTagsWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  styleTagGreen: { backgroundColor: Colors.success + '18', borderRadius: 20, paddingHorizontal: 12, paddingVertical: 5, borderWidth: 1, borderColor: Colors.success + '40' },
  styleTagGreenText: { fontSize: 12, color: Colors.success, fontWeight: '500' },
  avoidCard: { backgroundColor: '#FFF3F3', borderRadius: 14, padding: 16, marginBottom: 16, borderWidth: 1, borderColor: Colors.error + '25' },
  avoidTitle: { fontSize: 14, fontWeight: '600', color: Colors.error, marginBottom: 10 },
  styleTagRed: { backgroundColor: Colors.error + '15', borderRadius: 12, paddingHorizontal: 10, paddingVertical: 4 },
  styleTagRedText: { fontSize: 12, color: Colors.error },
  tipsCard: { backgroundColor: Colors.secondary + '12', borderRadius: 14, padding: 16, marginBottom: 20, borderWidth: 1, borderColor: Colors.secondary + '25' },
  tipsTitle: { fontSize: 14, fontWeight: '600', color: Colors.secondary, marginBottom: 6 },
  tipsText: { fontSize: 13, color: Colors.textPrimary, lineHeight: 20 },
  sectionTitle: { fontSize: 16, fontWeight: '700', color: Colors.textPrimary, marginBottom: 2 },
  sectionSub: { fontSize: 11, color: Colors.textSecondary, marginBottom: 12 },
  productCard: { width: 160, backgroundColor: Colors.surface, borderRadius: 16, marginRight: 12, borderWidth: 1, borderColor: Colors.border, overflow: 'hidden' },
  productImageBox: { height: 130, backgroundColor: Colors.secondary + '20', alignItems: 'center', justifyContent: 'center' },
  productEmoji: { fontSize: 48 },
  categoryBadge: { position: 'absolute', top: 8, left: 8, backgroundColor: Colors.secondary, borderRadius: 6, paddingHorizontal: 6, paddingVertical: 2 },
  categoryBadgeText: { color: '#fff', fontSize: 9 },
  ratingBadge: { position: 'absolute', top: 8, right: 8, backgroundColor: Colors.primary, borderRadius: 6, paddingHorizontal: 6, paddingVertical: 2 },
  ratingText: { color: '#fff', fontSize: 9 },
  productInfo: { padding: 12 },
  productBrand: { fontSize: 10, color: Colors.textSecondary },
  productName: { fontSize: 12, fontWeight: '600', color: Colors.textPrimary, marginTop: 2, marginBottom: 4, lineHeight: 17 },
  productPrice: { fontSize: 14, fontWeight: '700', color: Colors.secondary, marginBottom: 8 },
  buyBtn: { backgroundColor: Colors.secondary, borderRadius: 8, paddingVertical: 6, alignItems: 'center' },
  buyBtnText: { color: '#fff', fontSize: 11, fontWeight: '600' },
  shareActionCard: { backgroundColor: '#F0ECFF', borderRadius: 18, padding: 20, marginBottom: 12, borderWidth: 1, borderColor: Colors.secondary + '40' },
  shareCardTitle: { fontSize: 15, fontWeight: '700', marginBottom: 4, color: Colors.textPrimary },
  shareCardSub: { fontSize: 12, color: Colors.textSecondary, marginBottom: 14, lineHeight: 18 },
  shareBtn2: { backgroundColor: Colors.secondary, borderRadius: 14, paddingVertical: 14, alignItems: 'center' },
  shareBtn2Text: { color: '#fff', fontWeight: '700', fontSize: 13 },
  retryBtn: { borderWidth: 1.5, borderColor: Colors.secondary, borderRadius: 14, paddingVertical: 14, alignItems: 'center', marginBottom: 10 },
  retryText: { color: Colors.secondary, fontWeight: '600', fontSize: 15 },
  crossBtn: { backgroundColor: Colors.primary, borderRadius: 14, paddingVertical: 14, alignItems: 'center', marginBottom: 8 },
  crossBtnText: { color: '#fff', fontWeight: '700', fontSize: 15 },
});
