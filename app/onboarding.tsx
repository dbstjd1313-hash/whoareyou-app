import { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, ScrollView, Platform } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '../constants/colors';
import { useUserStore, Gender } from '../store/userStore';

const CURRENT_YEAR = new Date().getFullYear();
const YEARS = Array.from({ length: 60 }, (_, i) => CURRENT_YEAR - 10 - i);
const MONTHS = Array.from({ length: 12 }, (_, i) => i + 1);

export default function OnboardingScreen() {
  const router = useRouter();
  const { setProfile } = useUserStore();

  const [step, setStep] = useState(0);
  const [name, setName] = useState('');
  const [birthYear, setBirthYear] = useState(1995);
  const [birthMonth, setBirthMonth] = useState(6);
  const [gender, setGender] = useState<Gender>('female');

  const handleDone = () => {
    setProfile({ name, birthYear, birthMonth, birthDay: 1, gender, isOnboarded: true });
    router.replace('/(tabs)');
  };

  const steps = [
    // Step 0: Welcome
    <View style={styles.stepWrap} key="welcome">
      {/* 로고 */}
      <LinearGradient colors={[Colors.primary, Colors.secondary, '#6A0DAD']} style={styles.logoBox} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}>
        <View style={styles.logoInner}>
          <Text style={styles.logoEmoji}>👁️</Text>
          <Text style={styles.logoLetters}>WHO</Text>
        </View>
      </LinearGradient>

      <View style={styles.titleWrap}>
        <Text style={styles.mainTitle}>당신,</Text>
        <Text style={styles.mainTitleAccent}>진짜 어울리는 게</Text>
        <Text style={styles.mainTitle}>뭔지 알아요?</Text>
      </View>
      <Text style={styles.subTitle}>
        {'지금까지 잘못된 색과 스타일로\n살아온 당신의 진짜 모습을\nAI가 낱낱이 파헤쳐드립니다 🔍'}
      </Text>
      <View style={styles.featureList}>
        {[
          { emoji: '🎨', text: '퍼스널컬러 · 피부나이 완전 분석' },
          { emoji: '📐', text: '체형 진단 · 맞춤 스타일 제안' },
          { emoji: '💥', text: '지금 당장 달라질 수 있어요' },
        ].map((f, i) => (
          <View key={i} style={styles.featureRow}>
            <Text style={styles.featureEmoji}>{f.emoji}</Text>
            <Text style={styles.featureText}>{f.text}</Text>
          </View>
        ))}
      </View>
    </View>,

    // Step 1: Name
    <View style={styles.stepWrap} key="name">
      <Text style={styles.stepEmoji}>👤</Text>
      <Text style={styles.stepTitle}>이름이 어떻게 되세요?</Text>
      <Text style={styles.stepSub}>분석 결과에 표시됩니다 (선택)</Text>
      <TextInput
        style={styles.nameInput}
        value={name}
        onChangeText={setName}
        placeholder="닉네임을 입력하세요"
        placeholderTextColor={Colors.textSecondary}
        maxLength={10}
        autoFocus
      />
    </View>,

    // Step 2: Birth year + month
    <View style={styles.stepWrap} key="birth">
      <Text style={styles.stepEmoji}>🎂</Text>
      <Text style={styles.stepTitle}>태어난 연도와 월을</Text>
      <Text style={styles.stepTitle}>알려주세요</Text>
      <Text style={styles.stepSub}>나이 대비 피부/체형 분석에 사용됩니다</Text>

      <Text style={styles.pickerLabel}>태어난 연도</Text>
      <View style={styles.yearInputRow}>
        <TouchableOpacity style={styles.yearArrow} onPress={() => setBirthYear(y => Math.max(1950, y - 1))}>
          <Text style={styles.yearArrowText}>◀</Text>
        </TouchableOpacity>
        <View style={styles.yearDisplay}>
          <Text style={styles.yearDisplayText}>{birthYear}년</Text>
        </View>
        <TouchableOpacity style={styles.yearArrow} onPress={() => setBirthYear(y => Math.min(CURRENT_YEAR - 10, y + 1))}>
          <Text style={styles.yearArrowText}>▶</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.decadeRow}>
        {[1970, 1980, 1990, 2000, 2005, 2010].map((d) => (
          <TouchableOpacity
            key={d}
            style={[styles.decadeChip, birthYear >= d && birthYear < d + 10 && styles.decadeChipActive]}
            onPress={() => setBirthYear(d + 5)}
          >
            <Text style={[styles.decadeText, birthYear >= d && birthYear < d + 10 && styles.decadeTextActive]}>{d}s</Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.pickerLabel}>태어난 월</Text>
      <View style={styles.monthGrid}>
        {MONTHS.map((m) => (
          <TouchableOpacity
            key={m}
            style={[styles.monthChip, birthMonth === m && styles.monthChipActive]}
            onPress={() => setBirthMonth(m)}
          >
            <Text style={[styles.monthChipText, birthMonth === m && styles.monthChipTextActive]}>{m}월</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>,

    // Step 3: Gender
    <View style={styles.stepWrap} key="gender">
      <Text style={styles.stepEmoji}>🌟</Text>
      <Text style={styles.stepTitle}>성별을 선택해 주세요</Text>
      <Text style={styles.stepSub}>맞춤 제품 추천에 활용됩니다</Text>
      <View style={styles.genderRow}>
        <TouchableOpacity
          style={[styles.genderCard, gender === 'female' && styles.genderCardActive]}
          onPress={() => setGender('female')}
        >
          <Text style={styles.genderEmoji}>👩</Text>
          <Text style={[styles.genderLabel, gender === 'female' && styles.genderLabelActive]}>여성</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.genderCard, gender === 'male' && styles.genderCardActiveMale]}
          onPress={() => setGender('male')}
        >
          <Text style={styles.genderEmoji}>👨</Text>
          <Text style={[styles.genderLabel, gender === 'male' && styles.genderLabelActiveMale]}>남성</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.summaryBox}>
        <Text style={styles.summaryText}>
          {name ? `${name}님, ` : ''}{CURRENT_YEAR - birthYear}세 {gender === 'female' ? '여성' : '남성'}으로 분석해 드릴게요!
        </Text>
      </View>
    </View>,
  ];

  return (
    <SafeAreaView style={styles.safe}>
      {/* Progress */}
      <View style={styles.progressRow}>
        {steps.map((_, i) => (
          <View key={i} style={[styles.progressDot, i <= step && styles.progressDotActive]} />
        ))}
      </View>

      <ScrollView contentContainerStyle={{ flexGrow: 1 }} keyboardShouldPersistTaps="handled">
        {steps[step]}
      </ScrollView>

      {/* Buttons */}
      <View style={styles.btnArea}>
        {step > 0 && (
          <TouchableOpacity style={styles.backBtn} onPress={() => setStep(s => s - 1)}>
            <Text style={styles.backBtnText}>← 이전</Text>
          </TouchableOpacity>
        )}
        {step < steps.length - 1 ? (
          <TouchableOpacity style={styles.nextBtn} onPress={() => setStep(s => s + 1)}>
            <LinearGradient colors={[Colors.primary, Colors.secondary]} style={styles.nextBtnGrad}>
              <Text style={styles.nextBtnText}>{step === 0 ? '시작하기' : '다음 →'}</Text>
            </LinearGradient>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity style={styles.nextBtn} onPress={handleDone}>
            <LinearGradient colors={[Colors.primary, Colors.secondary]} style={styles.nextBtnGrad}>
              <Text style={styles.nextBtnText}>분석 시작! ✨</Text>
            </LinearGradient>
          </TouchableOpacity>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.background },
  progressRow: { flexDirection: 'row', justifyContent: 'center', gap: 8, paddingTop: 16, paddingBottom: 8 },
  progressDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: Colors.border },
  progressDotActive: { backgroundColor: Colors.primary, width: 24 },
  stepWrap: { flex: 1, alignItems: 'center', paddingHorizontal: 32, paddingTop: 32, paddingBottom: 20 },
  logoBox: { width: 100, height: 100, borderRadius: 32, alignItems: 'center', justifyContent: 'center', marginBottom: 28, shadowColor: Colors.primary, shadowOpacity: 0.5, shadowRadius: 20, elevation: 12 },
  logoInner: { alignItems: 'center', gap: 2 },
  logoEmoji: { fontSize: 32 },
  logoLetters: { fontSize: 13, fontWeight: '900', color: '#fff', letterSpacing: 4 },
  titleWrap: { alignItems: 'center', marginBottom: 8 },
  mainTitle: { fontSize: 28, fontWeight: '800', color: Colors.textPrimary, textAlign: 'center', lineHeight: 38 },
  mainTitleAccent: { fontSize: 30, fontWeight: '900', color: Colors.primary, textAlign: 'center', lineHeight: 42 },
  subTitle: { fontSize: 14, color: Colors.textSecondary, textAlign: 'center', lineHeight: 24, marginTop: 4, marginBottom: 28 },
  featureList: { width: '100%', gap: 12 },
  featureRow: { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: Colors.surface, borderRadius: 14, padding: 14, borderWidth: 1, borderColor: Colors.border },
  featureEmoji: { fontSize: 22 },
  featureText: { fontSize: 14, color: Colors.textPrimary, fontWeight: '500' },
  stepEmoji: { fontSize: 56, marginBottom: 16 },
  stepTitle: { fontSize: 22, fontWeight: '800', color: Colors.textPrimary, textAlign: 'center' },
  stepSub: { fontSize: 13, color: Colors.textSecondary, textAlign: 'center', marginTop: 8, marginBottom: 32 },
  nameInput: { width: '100%', backgroundColor: Colors.surface, borderRadius: 16, paddingHorizontal: 20, paddingVertical: 16, fontSize: 18, color: Colors.textPrimary, borderWidth: 2, borderColor: Colors.primary + '40', textAlign: 'center' },
  pickerLabel: { alignSelf: 'flex-start', fontSize: 13, color: Colors.textSecondary, fontWeight: '600', marginBottom: 10, marginTop: 8 },
  yearInputRow: { flexDirection: 'row', alignItems: 'center', gap: 16, marginBottom: 12, width: '100%', justifyContent: 'center' },
  yearArrow: { width: 44, height: 44, borderRadius: 22, backgroundColor: Colors.surface, borderWidth: 1, borderColor: Colors.border, alignItems: 'center', justifyContent: 'center' },
  yearArrowText: { fontSize: 16, color: Colors.primary },
  yearDisplay: { flex: 1, maxWidth: 160, height: 52, backgroundColor: Colors.surface, borderRadius: 16, borderWidth: 2, borderColor: Colors.primary + '60', alignItems: 'center', justifyContent: 'center' },
  yearDisplayText: { fontSize: 24, fontWeight: '800', color: Colors.textPrimary },
  decadeRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, justifyContent: 'center', marginBottom: 4, width: '100%' },
  decadeChip: { paddingHorizontal: 14, paddingVertical: 7, borderRadius: 16, backgroundColor: Colors.surface, borderWidth: 1, borderColor: Colors.border },
  decadeChipActive: { backgroundColor: Colors.primary + '20', borderColor: Colors.primary },
  decadeText: { fontSize: 12, color: Colors.textSecondary, fontWeight: '600' },
  decadeTextActive: { color: Colors.primary },
  monthGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, width: '100%', justifyContent: 'center' },
  monthChip: { width: 60, paddingVertical: 10, borderRadius: 14, backgroundColor: Colors.surface, borderWidth: 1, borderColor: Colors.border, alignItems: 'center' },
  monthChipActive: { backgroundColor: Colors.primary, borderColor: Colors.primary },
  monthChipText: { fontSize: 13, color: Colors.textSecondary },
  monthChipTextActive: { color: '#fff', fontWeight: '700' },
  genderRow: { flexDirection: 'row', gap: 20, marginBottom: 24 },
  genderCard: { flex: 1, backgroundColor: Colors.surface, borderRadius: 20, padding: 28, alignItems: 'center', gap: 10, borderWidth: 2, borderColor: Colors.border },
  genderCardActive: { borderColor: Colors.primary, backgroundColor: Colors.primary + '12' },
  genderCardActiveMale: { borderColor: Colors.secondary, backgroundColor: Colors.secondary + '12' },
  genderEmoji: { fontSize: 48 },
  genderLabel: { fontSize: 18, fontWeight: '700', color: Colors.textSecondary },
  genderLabelActive: { color: Colors.primary },
  genderLabelActiveMale: { color: Colors.secondary },
  summaryBox: { backgroundColor: Colors.accent + '22', borderRadius: 14, paddingHorizontal: 20, paddingVertical: 14, width: '100%' },
  summaryText: { fontSize: 15, color: Colors.textPrimary, textAlign: 'center', fontWeight: '600' },
  btnArea: { flexDirection: 'row', paddingHorizontal: 24, paddingBottom: 24, paddingTop: 12, gap: 12 },
  backBtn: { paddingHorizontal: 20, paddingVertical: 16, justifyContent: 'center' },
  backBtnText: { color: Colors.textSecondary, fontSize: 15 },
  nextBtn: { flex: 1, borderRadius: 16, overflow: 'hidden' },
  nextBtnGrad: { paddingVertical: 16, alignItems: 'center' },
  nextBtnText: { color: '#fff', fontSize: 17, fontWeight: '800' },
});
