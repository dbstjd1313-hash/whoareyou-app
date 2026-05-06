import { useRef } from 'react';
import { ScrollView, View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import * as WebBrowser from 'expo-web-browser';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import ViewShot from 'react-native-view-shot';
import * as ExpoSharing from 'expo-sharing';
import { Colors } from '../../constants/colors';
import { usePersonalColorStore } from '../../store/personalColorStore';
import { useUserStore } from '../../store/userStore';
import { SEASON_INFO, SKIN_TYPE_LABELS } from '../../constants/data';
import type { Product } from '../../constants/data';

export default function PersonalColorResult() {
  const router = useRouter();
  const { result, clearResult } = usePersonalColorStore();
  const { name, gender } = useUserStore();
  const shareCardRef = useRef<ViewShot>(null);

  if (!result) {
    return (
      <View style={styles.empty}>
        <Text style={styles.emptyText}>결과가 없습니다</Text>
        <TouchableOpacity onPress={() => router.replace('/personal-color')}>
          <Text style={styles.emptyBtn}>다시 진단하기</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const info = SEASON_INFO[result.season];
  const displayName = name || '나';
  const skinAgeDiff = result.actualAge - result.skinAge;

  const handleShareImage = async () => {
    try {
      const uri = await (shareCardRef.current as any)?.capture();
      if (!uri) throw new Error();
      const canShare = await ExpoSharing.isAvailableAsync();
      if (canShare) {
        await ExpoSharing.shareAsync(uri, { mimeType: 'image/png', dialogTitle: '퍼스널컬러 결과 공유' });
      }
    } catch {
      Alert.alert('공유 실패', '잠시 후 다시 시도해주세요.');
    }
  };

  const handleRetry = () => {
    clearResult();
    router.replace('/personal-color/scan');
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <LinearGradient colors={[info.color, Colors.secondary]} style={styles.header}>
          <View style={styles.headerTop}>
            <TouchableOpacity onPress={() => router.replace('/')} style={styles.backBtn}>
              <Text style={styles.backText}>← 홈으로</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={handleShareImage} style={styles.shareBtn}>
              <Text style={styles.shareBtnText}>공유 ↑</Text>
            </TouchableOpacity>
          </View>
          <Text style={styles.seasonEmoji}>{info.emoji}</Text>
          <Text style={styles.seasonLabel}>{info.label}</Text>
          <Text style={styles.skinTone}>{info.skinTone}</Text>
        </LinearGradient>

        <View style={styles.content}>
          {/* 피부나이 카드 */}
          <LinearGradient colors={[Colors.primary + '22', Colors.secondary + '22']} style={styles.ageCard}>
            <View style={styles.ageRow}>
              <View style={styles.ageBlock}>
                <Text style={styles.ageLabel}>실제 나이</Text>
                <Text style={styles.ageValue}>{result.actualAge}살</Text>
              </View>
              <Text style={styles.ageArrow}>→</Text>
              <View style={styles.ageBlock}>
                <Text style={styles.ageLabel}>피부 나이</Text>
                <Text style={[styles.ageValue, { color: skinAgeDiff >= 0 ? Colors.success : Colors.error }]}>
                  {result.skinAge}살
                </Text>
              </View>
            </View>
            <Text style={styles.ageBadge}>
              {skinAgeDiff > 0 ? `🎉 실제보다 ${skinAgeDiff}살 어려보여요!` : skinAgeDiff === 0 ? '😊 나이에 딱 맞는 피부예요!' : `💪 관리하면 금방 좋아질 수 있어요!`}
            </Text>
            <View style={styles.percentileRow}>
              <Text style={styles.percentileEmoji}>🏆</Text>
              <Text style={styles.percentileText}>동 연령대 상위 <Text style={styles.percentileNum}>{result.percentile}%</Text></Text>
            </View>
          </LinearGradient>

          {/* 공유 카드 (ViewShot 대상) */}
          <ViewShot ref={shareCardRef} options={{ format: 'png', quality: 1 }} style={styles.shareCardWrap}>
            <LinearGradient colors={[info.color, Colors.secondary, '#2C2C54']} style={styles.shareCard}>
              <Text style={styles.scAppName}>✨ 후알유 · AI 퍼스널컬러</Text>
              <Text style={styles.scHook}>
                {`"${displayName}의 피부나이는 ${result.skinAge}살?!"`}
              </Text>
              <Text style={styles.scRealAge}>실제 나이 {result.actualAge}살 · 동 연령대 상위 {result.percentile}%</Text>
              <Text style={styles.scEmoji}>{info.emoji}</Text>
              <Text style={styles.scSeason}>{info.label}</Text>
              <View style={styles.scPalette}>
                {info.palette.map((c, i) => (
                  <View key={i} style={[styles.scDot, { backgroundColor: c }]} />
                ))}
              </View>
              <View style={styles.scKeywords}>
                {info.keywords.slice(0, 4).map((kw, i) => (
                  <View key={i} style={styles.scKw}>
                    <Text style={styles.scKwText}>{kw}</Text>
                  </View>
                ))}
              </View>
              <View style={styles.scCta}>
                <Text style={styles.scCtaText}>📱 나도 분석하기 → 후알유 무료 다운로드</Text>
              </View>
              <Text style={styles.scSub}>내 피부나이는 몇 살일까? 지금 바로 확인해보세요!</Text>
            </LinearGradient>
          </ViewShot>

          {/* 진단 결과 */}
          <View style={styles.card}>
            <Text style={styles.cardTitle}>진단 결과</Text>
            <Text style={styles.description}>{info.description}</Text>
          </View>

          {/* 컬러 팔레트 */}
          <View style={styles.card}>
            <Text style={styles.cardTitle}>내 퍼스널컬러 팔레트</Text>
            <View style={styles.paletteBar}>
              {info.palette.map((color, i) => (
                <View key={i} style={[styles.paletteSegment, { backgroundColor: color, borderTopLeftRadius: i === 0 ? 10 : 0, borderBottomLeftRadius: i === 0 ? 10 : 0, borderTopRightRadius: i === info.palette.length - 1 ? 10 : 0, borderBottomRightRadius: i === info.palette.length - 1 ? 10 : 0 }]} />
              ))}
            </View>
            <View style={styles.paletteCircles}>
              {info.palette.map((color, i) => (
                <View key={i} style={[styles.paletteCircle, { backgroundColor: color }]} />
              ))}
            </View>
          </View>

          {/* 피부 타입 */}
          <View style={styles.skinTypeCard}>
            <Text style={styles.skinTypeEmoji}>🧴</Text>
            <View style={{ flex: 1 }}>
              <Text style={styles.skinTypeLabel}>피부 타입</Text>
              <Text style={styles.skinTypeValue}>{SKIN_TYPE_LABELS[result.skinType]}</Text>
            </View>
          </View>

          {/* 키워드 */}
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: 16 }}>
            {info.keywords.map((kw, i) => (
              <View key={i} style={[styles.keyword, { borderColor: info.color }]}>
                <Text style={[styles.keywordText, { color: info.color }]}>{kw}</Text>
              </View>
            ))}
          </ScrollView>

          {/* 피해야 할 컬러 */}
          <View style={styles.avoidCard}>
            <Text style={styles.avoidTitle}>🚫 피해야 할 컬러</Text>
            <View style={styles.avoidColors}>
              {info.avoidColors.map((color, i) => (
                <View key={i} style={[styles.avoidCircle, { backgroundColor: color }]} />
              ))}
            </View>
          </View>

          <Text style={styles.sectionTitle}>{gender === 'male' ? '🧴 맞춤 스킨케어 추천' : '🧴 맞춤 기초 추천'}</Text>
          <ProductList products={result.skincareProducts} />

          <Text style={styles.sectionTitle}>{gender === 'male' ? '💈 맞춤 그루밍 추천' : '💄 맞춤 색조 추천'}</Text>
          <ProductList products={result.makeupProducts} />

          {/* 공유 버튼 */}
          <View style={styles.shareActionCard}>
            <Text style={styles.shareCardTitle}>📤 결과 공유하기</Text>
            <Text style={styles.shareCardSub}>이미지 카드 + "내 피부나이는 몇살?" 문구로 공유돼요!</Text>
            <TouchableOpacity style={styles.shareBtn2} onPress={handleShareImage}>
              <Text style={styles.shareBtn2Text}>🖼️  이미지로 공유하기 (카카오톡, 인스타 등)</Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity style={styles.retryBtn} onPress={handleRetry}>
            <Text style={styles.retryText}>🔄  다시 진단하기</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.crossBtn} onPress={() => router.replace('/body-type')}>
            <Text style={styles.crossBtnText}>👗  체형 분석하러 가기 →</Text>
          </TouchableOpacity>
          <View style={{ height: 40 }} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function ProductList({ products }: { products: Product[] }) {
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: 20 }}>
      {products.map((product) => (
        <TouchableOpacity key={product.id} style={styles.productCard} onPress={() => WebBrowser.openBrowserAsync(product.affiliateUrl)}>
          <View style={styles.productImageBox}>
            <Text style={styles.productEmoji}>{product.category.includes('립') ? '💄' : product.category.includes('파운데이션') || product.category.includes('BB') ? '🫙' : product.category.includes('세럼') || product.category.includes('앰플') ? '💧' : product.category.includes('크림') ? '🧴' : '✨'}</Text>
            <View style={styles.ratingBadge}><Text style={styles.ratingText}>⭐ {product.rating}</Text></View>
          </View>
          <View style={styles.productInfo}>
            <Text style={styles.productBrand}>{product.brand}</Text>
            <Text style={styles.productName} numberOfLines={2}>{product.name}</Text>
            <Text style={styles.productPrice}>{product.price}</Text>
            <View style={styles.buyBtn}><Text style={styles.buyBtnText}>🛒 구매하기</Text></View>
          </View>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.background },
  empty: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  emptyText: { fontSize: 16, color: Colors.textSecondary, marginBottom: 16 },
  emptyBtn: { color: Colors.primary, fontWeight: '600' },
  header: { paddingTop: 20, paddingBottom: 32, paddingHorizontal: 24 },
  headerTop: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 24 },
  backBtn: {}, backText: { color: 'rgba(255,255,255,0.9)', fontSize: 15 },
  shareBtn: { backgroundColor: 'rgba(255,255,255,0.2)', paddingHorizontal: 14, paddingVertical: 6, borderRadius: 12 },
  shareBtnText: { color: '#fff', fontSize: 13, fontWeight: '600' },
  seasonEmoji: { fontSize: 40, marginBottom: 6 },
  seasonLabel: { fontSize: 28, fontWeight: '800', color: '#fff', marginBottom: 4 },
  skinTone: { fontSize: 13, color: 'rgba(255,255,255,0.85)' },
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
  percentileNum: { fontSize: 16, fontWeight: '800', color: Colors.primary },
  shareCardWrap: { borderRadius: 20, overflow: 'hidden', marginBottom: 20 },
  shareCard: { padding: 24, alignItems: 'center' },
  scAppName: { fontSize: 11, color: 'rgba(255,255,255,0.7)', marginBottom: 10, letterSpacing: 1 },
  scHook: { fontSize: 18, fontWeight: '800', color: '#fff', textAlign: 'center', marginBottom: 4, lineHeight: 26 },
  scRealAge: { fontSize: 11, color: 'rgba(255,255,255,0.75)', marginBottom: 16 },
  scEmoji: { fontSize: 44, marginBottom: 6 },
  scSeason: { fontSize: 22, fontWeight: '800', color: '#fff', marginBottom: 12 },
  scPalette: { flexDirection: 'row', gap: 8, marginBottom: 12 },
  scDot: { width: 26, height: 26, borderRadius: 13, borderWidth: 2, borderColor: 'rgba(255,255,255,0.5)' },
  scKeywords: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, justifyContent: 'center', marginBottom: 16 },
  scKw: { backgroundColor: 'rgba(255,255,255,0.2)', borderRadius: 12, paddingHorizontal: 10, paddingVertical: 4 },
  scKwText: { fontSize: 11, color: '#fff', fontWeight: '500' },
  scCta: { backgroundColor: 'rgba(255,255,255,0.25)', borderRadius: 20, paddingHorizontal: 20, paddingVertical: 10, marginBottom: 8, borderWidth: 1, borderColor: 'rgba(255,255,255,0.4)' },
  scCtaText: { color: '#fff', fontSize: 13, fontWeight: '700', textAlign: 'center' },
  scSub: { fontSize: 10, color: 'rgba(255,255,255,0.6)', textAlign: 'center' },
  card: { backgroundColor: Colors.surface, borderRadius: 16, padding: 18, marginBottom: 16, borderWidth: 1, borderColor: Colors.border },
  cardTitle: { fontSize: 15, fontWeight: '700', marginBottom: 10, color: Colors.textPrimary },
  description: { fontSize: 13, color: Colors.textPrimary, lineHeight: 22 },
  paletteBar: { flexDirection: 'row', height: 56, borderRadius: 10, overflow: 'hidden', marginBottom: 12 },
  paletteSegment: { flex: 1 },
  paletteCircles: { flexDirection: 'row', justifyContent: 'space-around' },
  paletteCircle: { width: 24, height: 24, borderRadius: 12, borderWidth: 2, borderColor: '#fff' },
  skinTypeCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: Colors.surface, borderRadius: 16, padding: 16, marginBottom: 16, borderWidth: 1, borderColor: Colors.border, gap: 14 },
  skinTypeEmoji: { fontSize: 32 },
  skinTypeLabel: { fontSize: 11, color: Colors.textSecondary },
  skinTypeValue: { fontSize: 16, fontWeight: '700', color: Colors.textPrimary },
  keyword: { borderWidth: 1.5, borderRadius: 20, paddingHorizontal: 14, paddingVertical: 6, marginRight: 8 },
  keywordText: { fontSize: 12, fontWeight: '500' },
  avoidCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFF3F3', borderRadius: 14, padding: 14, marginBottom: 20, borderWidth: 1, borderColor: Colors.error + '30', gap: 12 },
  avoidTitle: { fontSize: 13, fontWeight: '600', color: Colors.error, flex: 1 },
  avoidColors: { flexDirection: 'row', gap: 6 },
  avoidCircle: { width: 24, height: 24, borderRadius: 12, borderWidth: 2, borderColor: '#fff' },
  sectionTitle: { fontSize: 16, fontWeight: '700', color: Colors.textPrimary, marginBottom: 12 },
  productCard: { width: 160, backgroundColor: Colors.surface, borderRadius: 16, marginRight: 12, borderWidth: 1, borderColor: Colors.border, overflow: 'hidden' },
  productImageBox: { height: 120, backgroundColor: Colors.accent + '33', alignItems: 'center', justifyContent: 'center' },
  productEmoji: { fontSize: 44 },
  ratingBadge: { position: 'absolute', top: 8, right: 8, backgroundColor: Colors.primary, borderRadius: 6, paddingHorizontal: 6, paddingVertical: 2 },
  ratingText: { color: '#fff', fontSize: 10 },
  productInfo: { padding: 12 },
  productBrand: { fontSize: 10, color: Colors.textSecondary },
  productName: { fontSize: 12, fontWeight: '600', color: Colors.textPrimary, marginTop: 2, marginBottom: 4, lineHeight: 17 },
  productPrice: { fontSize: 14, fontWeight: '700', color: Colors.primaryDark, marginBottom: 8 },
  buyBtn: { backgroundColor: Colors.primary, borderRadius: 8, paddingVertical: 6, alignItems: 'center' },
  buyBtnText: { color: '#fff', fontSize: 11, fontWeight: '600' },
  shareActionCard: { backgroundColor: '#FFF0EE', borderRadius: 18, padding: 20, marginBottom: 12, borderWidth: 1, borderColor: Colors.accent + '80' },
  shareCardTitle: { fontSize: 15, fontWeight: '700', marginBottom: 4, color: Colors.textPrimary },
  shareCardSub: { fontSize: 12, color: Colors.textSecondary, marginBottom: 14, lineHeight: 18 },
  shareBtn2: { backgroundColor: Colors.primary, borderRadius: 14, paddingVertical: 14, alignItems: 'center' },
  shareBtn2Text: { color: '#fff', fontWeight: '700', fontSize: 13 },
  retryBtn: { borderWidth: 1.5, borderColor: Colors.primary, borderRadius: 14, paddingVertical: 14, alignItems: 'center', marginBottom: 10 },
  retryText: { color: Colors.primary, fontWeight: '600', fontSize: 15 },
  crossBtn: { backgroundColor: Colors.secondary, borderRadius: 14, paddingVertical: 14, alignItems: 'center', marginBottom: 8 },
  crossBtnText: { color: '#fff', fontWeight: '700', fontSize: 15 },
});
