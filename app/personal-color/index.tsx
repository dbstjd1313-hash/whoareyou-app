import { ScrollView, View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '../../constants/colors';
import { SEASON_INFO } from '../../constants/data';

export default function PersonalColorHome() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <LinearGradient colors={['#FFB7B2', '#E8A598', '#9B8BB4']} style={styles.header}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
            <Text style={styles.backText}>← 뒤로</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>🎨 퍼스널컬러 진단</Text>
          <Text style={styles.headerSub}>AI가 얼굴을 분석해 나만의{'\n'}퍼스널컬러를 찾아드립니다</Text>
        </LinearGradient>

        <View style={styles.content}>
          {/* 시작 카드 */}
          <View style={styles.card}>
            <Text style={styles.cardTitle}>무엇을 알 수 있나요?</Text>
            {[
              ['🎨', '퍼스널컬러 시즌 & 톤 분석'],
              ['🧴', '피부 타입 진단 (지성/건성/복합)'],
              ['💄', '나에게 맞는 기초/색조 제품 추천'],
              ['🛍️', '쿠팡/올리브영 구매 링크 제공'],
            ].map(([icon, text], i) => (
              <View key={i} style={styles.featureRow}>
                <View style={styles.featureIconBox}><Text>{icon}</Text></View>
                <Text style={styles.featureText}>{text}</Text>
              </View>
            ))}
            <TouchableOpacity style={styles.startBtn} onPress={() => router.push('/personal-color/scan')}>
              <LinearGradient colors={[Colors.primary, Colors.primaryDark]} style={styles.startBtnGrad}>
                <Text style={styles.startBtnText}>📸  얼굴 스캔 시작하기</Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>

          {/* 4시즌 */}
          <Text style={styles.sectionTitle}>4가지 퍼스널컬러 시즌</Text>
          <View style={styles.seasonGrid}>
            {(Object.keys(SEASON_INFO) as Array<keyof typeof SEASON_INFO>).map((key) => {
              const info = SEASON_INFO[key];
              return (
                <View key={key} style={styles.seasonCard}>
                  <Text style={styles.seasonEmoji}>{info.emoji}</Text>
                  <Text style={styles.seasonLabel}>{info.label}</Text>
                  <View style={styles.paletteRow}>
                    {info.palette.slice(0, 4).map((color, i) => (
                      <View key={i} style={[styles.colorDot, { backgroundColor: color }]} />
                    ))}
                  </View>
                </View>
              );
            })}
          </View>

          {/* 촬영 가이드 */}
          <View style={styles.tipsCard}>
            <Text style={styles.tipsTitle}>💡 정확한 진단을 위한 팁</Text>
            {['밝은 자연광 아래에서 촬영하세요', '정면을 바라보고 머리카락은 뒤로 넘겨주세요', '진한 화장은 지우고 촬영하면 더 정확해요', '안경은 벗고 촬영해 주세요'].map((tip, i) => (
              <Text key={i} style={styles.tipText}>✓  {tip}</Text>
            ))}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.background },
  header: { paddingTop: 20, paddingBottom: 32, paddingHorizontal: 24 },
  backBtn: { marginBottom: 20 },
  backText: { color: 'rgba(255,255,255,0.9)', fontSize: 15 },
  headerTitle: { fontSize: 26, fontWeight: '700', color: '#fff', marginBottom: 8 },
  headerSub: { fontSize: 14, color: 'rgba(255,255,255,0.9)', lineHeight: 22 },
  content: { padding: 20 },
  card: { backgroundColor: Colors.surface, borderRadius: 20, padding: 20, marginBottom: 24, borderWidth: 1, borderColor: Colors.border },
  cardTitle: { fontSize: 16, fontWeight: '700', color: Colors.textPrimary, marginBottom: 14 },
  featureRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  featureIconBox: { width: 32, height: 32, borderRadius: 8, backgroundColor: Colors.accent + '44', alignItems: 'center', justifyContent: 'center', marginRight: 10 },
  featureText: { fontSize: 13, color: Colors.textPrimary },
  startBtn: { marginTop: 16, borderRadius: 14, overflow: 'hidden' },
  startBtnGrad: { paddingVertical: 14, alignItems: 'center' },
  startBtnText: { color: '#fff', fontWeight: '700', fontSize: 16 },
  sectionTitle: { fontSize: 16, fontWeight: '700', color: Colors.textPrimary, marginBottom: 12 },
  seasonGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginBottom: 24 },
  seasonCard: { width: '47%', backgroundColor: Colors.surface, borderRadius: 14, padding: 14, borderWidth: 1, borderColor: Colors.border },
  seasonEmoji: { fontSize: 22, marginBottom: 4 },
  seasonLabel: { fontSize: 13, fontWeight: '700', color: Colors.textPrimary, marginBottom: 8 },
  paletteRow: { flexDirection: 'row', gap: 4 },
  colorDot: { width: 18, height: 18, borderRadius: 9, borderWidth: 1.5, borderColor: '#fff' },
  tipsCard: { backgroundColor: Colors.secondary + '15', borderRadius: 14, padding: 16, borderWidth: 1, borderColor: Colors.secondary + '30' },
  tipsTitle: { fontSize: 14, fontWeight: '600', color: Colors.secondary, marginBottom: 10 },
  tipText: { fontSize: 12, color: Colors.textPrimary, marginBottom: 6, lineHeight: 18 },
});
