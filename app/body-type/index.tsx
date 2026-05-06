import { ScrollView, View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '../../constants/colors';
import { BODY_SHAPE_INFO } from '../../constants/data';

export default function BodyTypeHome() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <LinearGradient colors={['#9B8BB4', '#7B6E8D', '#4A4A8A']} style={styles.header}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
            <Text style={styles.backText}>← 뒤로</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>👗 체형 분석</Text>
          <Text style={styles.headerSub}>AI가 전신을 분석해 나에게 맞는{'\n'}패션 스타일을 찾아드립니다</Text>
        </LinearGradient>

        <View style={styles.content}>
          <View style={styles.card}>
            <Text style={styles.cardTitle}>무엇을 알 수 있나요?</Text>
            {[
              ['👗', '6가지 체형 분석 (모래시계/역삼각형 등)'],
              ['✅', '내 체형에 맞는 패션 스타일 추천'],
              ['🚫', '피해야 할 스타일 가이드'],
              ['🛍️', '체형별 맞춤 의류 쇼핑 링크'],
            ].map(([icon, text], i) => (
              <View key={i} style={styles.featureRow}>
                <View style={styles.featureIconBox}><Text>{icon}</Text></View>
                <Text style={styles.featureText}>{text}</Text>
              </View>
            ))}
            <TouchableOpacity style={styles.startBtn} onPress={() => router.push('/body-type/scan')}>
              <LinearGradient colors={[Colors.secondary, '#4A4A8A']} style={styles.startBtnGrad}>
                <Text style={styles.startBtnText}>📸  전신 스캔 시작하기</Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>

          <Text style={styles.sectionTitle}>6가지 체형</Text>
          <View style={styles.bodyGrid}>
            {(Object.keys(BODY_SHAPE_INFO) as Array<keyof typeof BODY_SHAPE_INFO>).map((key) => {
              const info = BODY_SHAPE_INFO[key];
              return (
                <View key={key} style={styles.bodyCard}>
                  <Text style={styles.bodyEmoji}>{info.emoji}</Text>
                  <Text style={styles.bodyLabel}>{info.label}</Text>
                </View>
              );
            })}
          </View>

          <View style={styles.tipsCard}>
            <Text style={styles.tipsTitle}>💡 정확한 분석을 위한 팁</Text>
            {[
              '밝은 배경 앞에 서주세요',
              '전신이 보이도록 2m 이상 거리를 두세요',
              '몸에 딱 맞는 옷을 입어주세요',
              '정면을 바라보고 팔은 약간 벌려주세요',
            ].map((tip, i) => (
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
  featureIconBox: { width: 32, height: 32, borderRadius: 8, backgroundColor: Colors.secondary + '25', alignItems: 'center', justifyContent: 'center', marginRight: 10 },
  featureText: { fontSize: 13, color: Colors.textPrimary },
  startBtn: { marginTop: 16, borderRadius: 14, overflow: 'hidden' },
  startBtnGrad: { paddingVertical: 14, alignItems: 'center' },
  startBtnText: { color: '#fff', fontWeight: '700', fontSize: 16 },
  sectionTitle: { fontSize: 16, fontWeight: '700', color: Colors.textPrimary, marginBottom: 12 },
  bodyGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginBottom: 24 },
  bodyCard: { width: '30%', backgroundColor: Colors.surface, borderRadius: 14, padding: 14, borderWidth: 1, borderColor: Colors.border, alignItems: 'center' },
  bodyEmoji: { fontSize: 28, marginBottom: 6 },
  bodyLabel: { fontSize: 12, fontWeight: '600', color: Colors.textPrimary, textAlign: 'center' },
  tipsCard: { backgroundColor: Colors.secondary + '15', borderRadius: 14, padding: 16, borderWidth: 1, borderColor: Colors.secondary + '30' },
  tipsTitle: { fontSize: 14, fontWeight: '600', color: Colors.secondary, marginBottom: 10 },
  tipText: { fontSize: 12, color: Colors.textPrimary, marginBottom: 6, lineHeight: 18 },
});
