import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '../../constants/colors';
import { usePersonalColorStore } from '../../store/personalColorStore';
import { useBodyTypeStore } from '../../store/bodyTypeStore';
import { SEASON_INFO, BODY_SHAPE_INFO } from '../../constants/data';

export default function ProfileScreen() {
  const router = useRouter();
  const { result: colorResult } = usePersonalColorStore();
  const { result: bodyResult } = useBodyTypeStore();

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>내 프로필</Text>
          <TouchableOpacity><Text style={styles.settingsIcon}>⚙️</Text></TouchableOpacity>
        </View>

        {/* 프로필 카드 */}
        <LinearGradient colors={[Colors.primary + '22', Colors.secondary + '22']} style={styles.profileCard}>
          <View style={styles.avatarLarge}>
            <LinearGradient colors={[Colors.primary, Colors.secondary]} style={styles.avatarGrad}>
              <Text style={styles.avatarIcon}>👤</Text>
            </LinearGradient>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.userName}>후알유 사용자</Text>
            <Text style={styles.userDesc}>
              {colorResult ? `${SEASON_INFO[colorResult.season].label} • ` : ''}
              {bodyResult ? BODY_SHAPE_INFO[bodyResult.bodyShape].label : '분석을 시작해 보세요'}
            </Text>
            <View style={styles.statsRow}>
              <StatItem label="진단" value={String((colorResult ? 1 : 0) + (bodyResult ? 1 : 0))} />
              <StatItem label="저장" value="12" />
              <StatItem label="게시글" value="3" />
            </View>
          </View>
        </LinearGradient>

        <View style={styles.content}>
          {/* 내 분석 결과 */}
          <Text style={styles.sectionTitle}>내 분석 결과</Text>
          <View style={styles.resultsRow}>
            <TouchableOpacity
              style={[styles.resultCard, { borderColor: Colors.primary + '40', backgroundColor: Colors.primary + '0D' }]}
              onPress={() => router.push('/personal-color')}
            >
              <Text style={styles.resultIcon}>🎨</Text>
              <Text style={styles.resultLabel}>퍼스널컬러</Text>
              {colorResult ? (
                <>
                  <Text style={styles.resultValue}>{SEASON_INFO[colorResult.season].emoji} {SEASON_INFO[colorResult.season].label}</Text>
                  <Text style={styles.resultDate}>진단 완료</Text>
                </>
              ) : (
                <Text style={styles.resultEmpty}>진단하기 →</Text>
              )}
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.resultCard, { borderColor: Colors.secondary + '40', backgroundColor: Colors.secondary + '0D' }]}
              onPress={() => router.push('/body-type')}
            >
              <Text style={styles.resultIcon}>👗</Text>
              <Text style={styles.resultLabel}>체형</Text>
              {bodyResult ? (
                <>
                  <Text style={styles.resultValue}>{BODY_SHAPE_INFO[bodyResult.bodyShape].emoji} {BODY_SHAPE_INFO[bodyResult.bodyShape].label}</Text>
                  <Text style={styles.resultDate}>진단 완료</Text>
                </>
              ) : (
                <Text style={styles.resultEmpty}>진단하기 →</Text>
              )}
            </TouchableOpacity>
          </View>

          {/* 빠른 메뉴 */}
          <Text style={styles.sectionTitle}>메뉴</Text>
          <View style={styles.menuCard}>
            {[
              { icon: '🎨', label: '퍼스널컬러 재진단', route: '/personal-color' },
              { icon: '👗', label: '체형 재분석', route: '/body-type' },
              { icon: '💬', label: '커뮤니티', route: '/community' },
            ].map((item, i) => (
              <TouchableOpacity
                key={i}
                style={[styles.menuItem, i < 2 && { borderBottomWidth: 1, borderBottomColor: Colors.border }]}
                onPress={() => router.push(item.route as any)}
              >
                <Text style={styles.menuItemIcon}>{item.icon}</Text>
                <Text style={styles.menuItemLabel}>{item.label}</Text>
                <Text style={styles.menuItemArrow}>›</Text>
              </TouchableOpacity>
            ))}
          </View>

          <Text style={styles.sectionTitle}>앱 설정</Text>
          <View style={styles.menuCard}>
            {[
              { icon: '🔔', label: '알림 설정' },
              { icon: '🔒', label: '개인정보 처리방침' },
              { icon: 'ℹ️', label: `앱 버전 1.0.0` },
              { icon: '⭐', label: '앱 평가하기' },
            ].map((item, i, arr) => (
              <TouchableOpacity
                key={i}
                style={[styles.menuItem, i < arr.length - 1 && { borderBottomWidth: 1, borderBottomColor: Colors.border }]}
              >
                <Text style={styles.menuItemIcon}>{item.icon}</Text>
                <Text style={styles.menuItemLabel}>{item.label}</Text>
                <Text style={styles.menuItemArrow}>›</Text>
              </TouchableOpacity>
            ))}
          </View>

          <View style={{ height: 40 }} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function StatItem({ label, value }: { label: string; value: string }) {
  return (
    <View style={{ alignItems: 'center' }}>
      <Text style={{ fontSize: 16, fontWeight: '700', color: Colors.textPrimary }}>{value}</Text>
      <Text style={{ fontSize: 10, color: Colors.textSecondary }}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.background },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingTop: 8, paddingBottom: 8, backgroundColor: Colors.surface },
  headerTitle: { fontSize: 18, fontWeight: '700', color: Colors.textPrimary },
  settingsIcon: { fontSize: 22 },
  profileCard: { margin: 16, borderRadius: 20, padding: 20, flexDirection: 'row', gap: 16, alignItems: 'center' },
  avatarLarge: { width: 64, height: 64 },
  avatarGrad: { width: 64, height: 64, borderRadius: 32, alignItems: 'center', justifyContent: 'center' },
  avatarIcon: { fontSize: 30 },
  userName: { fontSize: 16, fontWeight: '700', color: Colors.textPrimary, marginBottom: 4 },
  userDesc: { fontSize: 12, color: Colors.textSecondary, marginBottom: 10 },
  statsRow: { flexDirection: 'row', gap: 16 },
  content: { paddingHorizontal: 16 },
  sectionTitle: { fontSize: 16, fontWeight: '700', color: Colors.textPrimary, marginBottom: 10, marginTop: 4 },
  resultsRow: { flexDirection: 'row', gap: 12, marginBottom: 20 },
  resultCard: { flex: 1, borderRadius: 16, padding: 16, borderWidth: 1 },
  resultIcon: { fontSize: 24, marginBottom: 6 },
  resultLabel: { fontSize: 11, color: Colors.textSecondary, marginBottom: 4 },
  resultValue: { fontSize: 13, fontWeight: '700', color: Colors.textPrimary },
  resultDate: { fontSize: 10, color: Colors.textSecondary, marginTop: 2 },
  resultEmpty: { fontSize: 12, color: Colors.primary, fontWeight: '600', marginTop: 4 },
  menuCard: { backgroundColor: Colors.surface, borderRadius: 16, marginBottom: 20, borderWidth: 1, borderColor: Colors.border, overflow: 'hidden' },
  menuItem: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 14, gap: 12 },
  menuItemIcon: { fontSize: 18 },
  menuItemLabel: { flex: 1, fontSize: 14, color: Colors.textPrimary },
  menuItemArrow: { fontSize: 18, color: Colors.textSecondary },
});
