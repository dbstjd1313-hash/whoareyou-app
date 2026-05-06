import { ScrollView, View, Text, StyleSheet, TouchableOpacity, Pressable, Alert } from 'react-native';
import * as WebBrowser from 'expo-web-browser';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { Colors } from '../../constants/colors';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function HomeScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        {/* 헤더 */}
        <View style={styles.header}>
          <View style={styles.logoRow}>
            <LinearGradient colors={[Colors.primary, Colors.secondary, '#6A0DAD']} style={styles.logoBox} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}>
              <Text style={styles.logoIcon}>👁️</Text>
            </LinearGradient>
            <View>
              <Text style={styles.logoText}>후알유</Text>
              <Text style={styles.logoSub}>WHO ARE YOU</Text>
            </View>
          </View>
          <TouchableOpacity onPress={() => Alert.alert('알림', '새로운 알림이 없습니다 😊')}>
            <Text style={styles.bellIcon}>🔔</Text>
          </TouchableOpacity>
        </View>

        {/* 히어로 배너 */}
        <LinearGradient colors={['#E8A598', '#9B8BB4']} style={styles.heroBanner} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}>
          <View style={styles.heroCircle1} />
          <View style={styles.heroCircle2} />
          <Text style={styles.heroTitle}>AI가 분석하는{'\n'}나만의 스타일</Text>
          <TouchableOpacity style={styles.heroBtn} onPress={() => router.push('/personal-color')}>
            <Text style={styles.heroBtnText}>지금 분석하기 →</Text>
          </TouchableOpacity>
        </LinearGradient>

        {/* AI 분석 카드 */}
        <Text style={styles.sectionTitle}>AI 분석</Text>
        <View style={styles.cardRow}>
          <Pressable style={styles.analysisCard} onPress={() => router.push('/personal-color')}>
            <LinearGradient colors={['#FFB7B2', '#E8A598']} style={styles.analysisCardGrad}>
              <View style={styles.analysisIconBox}>
                <Text style={styles.analysisIcon}>🎨</Text>
              </View>
              <Text style={styles.analysisCardTitle}>퍼스널컬러{'\n'}진단</Text>
              <Text style={styles.analysisCardSub}>얼굴 스캔으로{'\n'}나의 컬러 찾기</Text>
            </LinearGradient>
          </Pressable>
          <Pressable style={styles.analysisCard} onPress={() => router.push('/body-type')}>
            <LinearGradient colors={['#9B8BB4', '#7B6E8D']} style={styles.analysisCardGrad}>
              <View style={styles.analysisIconBox}>
                <Text style={styles.analysisIcon}>👗</Text>
              </View>
              <Text style={styles.analysisCardTitle}>체형 분석{'\n'}진단</Text>
              <Text style={styles.analysisCardSub}>전신 스캔으로{'\n'}내 체형 파악</Text>
            </LinearGradient>
          </Pressable>
        </View>

        {/* 오늘의 추천 */}
        <Text style={styles.sectionTitle}>오늘의 추천</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.hScroll}>
          {[
            { name: '봄웜 립스틱', brand: 'ROMAND', price: '18,000원', tag: '#봄웜톤', emoji: '💄', url: 'https://www.coupang.com/np/search?q=롬앤+코랄+립스틱' },
            { name: '쿨톤 파운데이션', brand: 'LANEIGE', price: '42,000원', tag: '#여름쿨톤', emoji: '🧴', url: 'https://www.coupang.com/np/search?q=라네즈+쿨톤+파운데이션' },
            { name: '모래시계 원피스', brand: 'MANGO', price: '89,000원', tag: '#모래시계', emoji: '👗', url: 'https://www.coupang.com/np/search?q=랩+미디+원피스+허리' },
            { name: '세라마이드 크림', brand: 'Dr.Jart+', price: '52,000원', tag: '#건성피부', emoji: '🌿', url: 'https://www.coupang.com/np/search?q=닥터자르트+세라마이드+크림' },
          ].map((item, i) => (
            <TouchableOpacity key={i} style={styles.productCard} onPress={() => WebBrowser.openBrowserAsync(item.url)}>
              <View style={styles.productImageBox}>
                <Text style={styles.productEmoji}>{item.emoji}</Text>
              </View>
              <View style={styles.productInfo}>
                <Text style={styles.productTag}>{item.tag}</Text>
                <Text style={styles.productName} numberOfLines={1}>{item.name}</Text>
                <Text style={styles.productBrand}>{item.brand}</Text>
                <Text style={styles.productPrice}>{item.price}</Text>
              </View>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* 커뮤니티 미리보기 */}
        <View style={styles.sectionHeaderRow}>
          <Text style={styles.sectionTitle}>커뮤니티 인기글</Text>
          <TouchableOpacity onPress={() => router.push('/community')}>
            <Text style={styles.moreBtn}>전체보기</Text>
          </TouchableOpacity>
        </View>
        {[
          { author: '봄봄이', content: '봄웜톤 확인받고 싶어요! 제가 맞나요?', likes: '234', tag: '퍼스널컬러' },
          { author: '패션니스타', content: '모래시계 체형을 위한 데일리 코디 공유해요~', likes: '189', tag: '패션' },
        ].map((post, i) => (
          <TouchableOpacity key={i} style={styles.communityCard} onPress={() => router.push('/community')}>
            <View style={styles.communityCardHeader}>
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>{post.author[0]}</Text>
              </View>
              <Text style={styles.authorName}>{post.author}</Text>
              <View style={styles.categoryBadge}>
                <Text style={styles.categoryBadgeText}>{post.tag}</Text>
              </View>
            </View>
            <Text style={styles.communityContent}>{post.content}</Text>
            <View style={styles.communityFooter}>
              <Text style={styles.communityLike}>❤️ {post.likes}</Text>
            </View>
          </TouchableOpacity>
        ))}

        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.background },
  container: { flex: 1, paddingHorizontal: 20 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 16 },
  logoRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  logoBox: { width: 36, height: 36, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  logoIcon: { fontSize: 18 },
  logoText: { fontSize: 18, fontWeight: '900', color: Colors.textPrimary, lineHeight: 20 },
  logoSub: { fontSize: 8, fontWeight: '600', color: Colors.textSecondary, letterSpacing: 1.5 },
  bellIcon: { fontSize: 22 },
  heroBanner: { borderRadius: 20, padding: 24, marginBottom: 24, overflow: 'hidden', minHeight: 160 },
  heroCircle1: { position: 'absolute', right: -20, bottom: -20, width: 140, height: 140, borderRadius: 70, backgroundColor: 'rgba(255,255,255,0.1)' },
  heroCircle2: { position: 'absolute', right: 30, top: -15, width: 80, height: 80, borderRadius: 40, backgroundColor: 'rgba(255,255,255,0.08)' },
  heroTitle: { fontSize: 22, fontWeight: '700', color: '#fff', lineHeight: 30, marginBottom: 16 },
  heroBtn: { backgroundColor: '#fff', paddingHorizontal: 20, paddingVertical: 10, borderRadius: 10, alignSelf: 'flex-start' },
  heroBtnText: { color: Colors.primaryDark, fontWeight: '600', fontSize: 13 },
  sectionTitle: { fontSize: 18, fontWeight: '700', color: Colors.textPrimary, marginBottom: 12, marginTop: 4 },
  sectionHeaderRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 4 },
  moreBtn: { fontSize: 12, color: Colors.primary, fontWeight: '500' },
  cardRow: { flexDirection: 'row', gap: 12, marginBottom: 24 },
  analysisCard: { flex: 1, borderRadius: 16, overflow: 'hidden' },
  analysisCardGrad: { padding: 16, minHeight: 160, justifyContent: 'space-between' },
  analysisIconBox: { width: 38, height: 38, borderRadius: 10, backgroundColor: 'rgba(255,255,255,0.25)', alignItems: 'center', justifyContent: 'center' },
  analysisIcon: { fontSize: 20 },
  analysisCardTitle: { fontSize: 15, fontWeight: '700', color: '#fff', lineHeight: 22 },
  analysisCardSub: { fontSize: 11, color: 'rgba(255,255,255,0.85)', lineHeight: 16 },
  hScroll: { marginBottom: 24 },
  productCard: { width: 140, backgroundColor: Colors.surface, borderRadius: 14, borderWidth: 1, borderColor: Colors.border, marginRight: 12, overflow: 'hidden' },
  productImageBox: { height: 100, backgroundColor: Colors.accent + '44', alignItems: 'center', justifyContent: 'center' },
  productEmoji: { fontSize: 40 },
  productInfo: { padding: 10 },
  productTag: { fontSize: 10, color: Colors.primary, fontWeight: '500', marginBottom: 2 },
  productName: { fontSize: 12, fontWeight: '600', color: Colors.textPrimary, marginBottom: 1 },
  productBrand: { fontSize: 10, color: Colors.textSecondary, marginBottom: 2 },
  productPrice: { fontSize: 13, fontWeight: '700', color: Colors.textPrimary },
  communityCard: { backgroundColor: Colors.surface, borderRadius: 14, padding: 14, marginBottom: 10, borderWidth: 1, borderColor: Colors.border },
  communityCardHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  avatar: { width: 32, height: 32, borderRadius: 16, backgroundColor: Colors.accent + '66', alignItems: 'center', justifyContent: 'center', marginRight: 8 },
  avatarText: { fontSize: 13, fontWeight: '700', color: Colors.primaryDark },
  authorName: { flex: 1, fontSize: 13, fontWeight: '600', color: Colors.textPrimary },
  categoryBadge: { backgroundColor: Colors.accent + '44', paddingHorizontal: 8, paddingVertical: 2, borderRadius: 8 },
  categoryBadgeText: { fontSize: 10, color: Colors.primaryDark, fontWeight: '600' },
  communityContent: { fontSize: 13, color: Colors.textPrimary, lineHeight: 20 },
  communityFooter: { marginTop: 8 },
  communityLike: { fontSize: 12, color: Colors.textSecondary },
});
