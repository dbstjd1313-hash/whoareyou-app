import { useState, useRef, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Animated, Easing } from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { useRouter } from 'expo-router';
import { Colors } from '../../constants/colors';
import { useBodyTypeStore } from '../../store/bodyTypeStore';

type Status = 'positioning' | 'scanning' | 'detected' | 'counting' | 'capturing';

export default function BodyScanScreen() {
  const router = useRouter();
  const [permission, requestPermission] = useCameraPermissions();
  const [facing, setFacing] = useState<'back' | 'front'>('back');
  const [status, setStatus] = useState<Status>('positioning');
  const [count, setCount] = useState(3);
  const cameraRef = useRef<CameraView>(null);
  const { result, analyzeImage, isAnalyzing } = useBodyTypeStore();
  const pulseAnim = useRef(new Animated.Value(1)).current;
  const borderAnim = useRef(new Animated.Value(0)).current;

  // 이미 결과 있으면 결과 화면으로
  useEffect(() => {
    if (result) router.replace('/body-type/result');
  }, []);

  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, { toValue: 1.06, duration: 800, easing: Easing.inOut(Easing.ease), useNativeDriver: true }),
        Animated.timing(pulseAnim, { toValue: 1, duration: 800, easing: Easing.inOut(Easing.ease), useNativeDriver: true }),
      ])
    );
    loop.start();
    return () => loop.stop();
  }, []);

  useEffect(() => {
    Animated.timing(borderAnim, {
      toValue: status === 'detected' || status === 'counting' ? 1 : 0,
      duration: 400, useNativeDriver: false,
    }).start();
  }, [status]);

  const borderColor = borderAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['rgba(255,255,255,0.75)', '#4ADE80'],
  });

  const startAutoCapture = async () => {
    if (status !== 'positioning') return;
    // 2초 스캔 후 감지
    setStatus('scanning');
    await new Promise((r) => setTimeout(r, 2000));
    setStatus('detected');
    await new Promise((r) => setTimeout(r, 500));
    // 카운트다운
    setStatus('counting');
    for (let i = 5; i >= 1; i--) {
      setCount(i);
      await new Promise((r) => setTimeout(r, 1000));
    }
    setStatus('capturing');
    await handleCapture();
  };

  const handleCapture = async () => {
    if (!cameraRef.current || isAnalyzing) return;
    try {
      const photo = await cameraRef.current.takePictureAsync({ quality: 0.8 });
      if (photo) {
        await analyzeImage(photo.uri);
        router.replace('/body-type/result');
      }
    } catch { setStatus('positioning'); }
  };

  if (!permission) return <View style={styles.container} />;

  if (!permission.granted) {
    return (
      <View style={styles.permContainer}>
        <Text style={styles.permEmoji}>📸</Text>
        <Text style={styles.permTitle}>카메라 권한이 필요합니다</Text>
        <Text style={styles.permDesc}>체형 분석을 위해 카메라 접근을 허용해주세요</Text>
        <TouchableOpacity style={styles.permBtn} onPress={requestPermission}>
          <Text style={styles.permBtnText}>권한 허용하기</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.cancelText}>취소</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const guideMsg = status === 'positioning' ? (facing === 'front' ? '전신이 프레임에 들어오면 시작 버튼을 누르세요' : '촬영자가 전신이 보이도록 거리를 맞추세요')
    : status === 'scanning' ? '전신을 인식하는 중...'
    : status === 'detected' || status === 'counting' ? '✓ 전신 감지 완료!'
    : '촬영 중...';

  return (
    <View style={styles.container}>
      <CameraView ref={cameraRef} style={styles.camera} facing={facing} zoom={0}>
        <View style={styles.overlay}>
          <View style={styles.overlayTop} />
          <View style={styles.overlayMiddle}>
            <View style={styles.overlaySide} />
            <Animated.View style={[styles.bodyGuide, { borderColor }]}>
              <View style={styles.guideLine} />
              <View style={[styles.guideLine, { top: '50%' }]} />
            </Animated.View>
            <View style={styles.overlaySide} />
          </View>
          <View style={styles.overlayBottom} />
        </View>

        {/* 상단 바 */}
        <View style={styles.topBar}>
          <TouchableOpacity onPress={() => router.back()} style={styles.closeBtn}>
            <Text style={styles.closeText}>✕</Text>
          </TouchableOpacity>
          <View style={[styles.guideChip, (status === 'detected' || status === 'counting') && styles.guideChipGreen]}>
            <Text style={styles.guideText}>{guideMsg}</Text>
          </View>
          <TouchableOpacity
            style={styles.flipBtn}
            onPress={() => { setFacing(f => f === 'back' ? 'front' : 'back'); setStatus('positioning'); }}
          >
            <Text style={styles.flipText}>🔄</Text>
          </TouchableOpacity>
        </View>

        {/* 모드 표시 */}
        <View style={styles.modeLabel}>
          <Text style={styles.modeLabelText}>
            {facing === 'front' ? '📱 셀카 모드 (혼자 찍기)' : '📷 후면 모드 (누군가 찍어줄 때)'}
          </Text>
        </View>

        {/* 카운트다운 */}
        {status === 'counting' && (
          <View style={styles.countdownOverlay}>
            <Animated.View style={[styles.countdownCircle, { transform: [{ scale: pulseAnim }] }]}>
              <Text style={styles.countdownText}>{count}</Text>
            </Animated.View>
          </View>
        )}

        {/* 분석 중 */}
        {isAnalyzing && (
          <View style={styles.analyzingOverlay}>
            <View style={styles.analyzingBox}>
              <Text style={styles.analyzingEmoji}>🤖</Text>
              <Text style={styles.analyzingTitle}>AI 체형 분석 중...</Text>
              <Text style={styles.analyzingDesc}>신체 비율과 실루엣을 분석하고 있습니다{'\n'}잠시만 기다려주세요</Text>
              {['신체 키포인트 인식', '어깨/허리/힙 비율 계산', '체형 분류 매칭', '나이 대비 비율 분석', '패션 추천 생성'].map((s, i) => (
                <View key={i} style={styles.stepRow}>
                  <Text style={styles.stepCheck}>✓</Text>
                  <Text style={styles.stepText}>{s}</Text>
                </View>
              ))}
            </View>
          </View>
        )}

        {/* 하단 버튼 */}
        {!isAnalyzing && status === 'positioning' && (
          <View style={styles.bottomControls}>
            <Text style={styles.hintText}>
              {facing === 'front'
                ? '📌 폰을 선반/테이블에 세우고\n1.5~2m 뒤로 물러선 후 시작'
                : '📌 상대방이 1.5~2m 거리에서\n전신이 나오도록 찍어주세요'}
            </Text>
            <TouchableOpacity style={styles.startBtn} onPress={startAutoCapture}>
              <Text style={styles.startBtnText}>
                {facing === 'front' ? '📸 촬영 시작 (5초 후 자동)' : '📸 촬영 시작'}
              </Text>
            </TouchableOpacity>
          </View>
        )}

        {status === 'scanning' && (
          <View style={styles.scanningMsg}>
            <Text style={styles.scanningText}>전신을 감지하는 중... 움직이지 마세요</Text>
          </View>
        )}
      </CameraView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
  camera: { flex: 1 },
  overlay: { ...StyleSheet.absoluteFillObject },
  overlayTop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.45)' },
  overlayMiddle: { flexDirection: 'row', height: 450 },
  overlaySide: { flex: 1, backgroundColor: 'rgba(0,0,0,0.45)' },
  bodyGuide: { width: 220, height: 450, borderWidth: 2, borderRadius: 16 },
  guideLine: { position: 'absolute', top: '12%', left: 10, right: 10, height: 1, backgroundColor: 'rgba(255,255,255,0.3)' },
  overlayBottom: { flex: 1, backgroundColor: 'rgba(0,0,0,0.45)' },
  topBar: { position: 'absolute', top: 60, left: 0, right: 0, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 20 },
  closeBtn: { width: 40, height: 40, borderRadius: 20, backgroundColor: 'rgba(0,0,0,0.5)', alignItems: 'center', justifyContent: 'center' },
  closeText: { color: '#fff', fontSize: 18 },
  guideChip: { flex: 1, marginHorizontal: 10, backgroundColor: 'rgba(0,0,0,0.6)', borderRadius: 20, paddingVertical: 8, paddingHorizontal: 6, alignItems: 'center' },
  guideChipGreen: { backgroundColor: 'rgba(74,222,128,0.3)', borderWidth: 1, borderColor: '#4ADE80' },
  guideText: { color: '#fff', fontSize: 11, fontWeight: '600', textAlign: 'center' },
  flipBtn: { width: 40, height: 40, borderRadius: 20, backgroundColor: 'rgba(0,0,0,0.5)', alignItems: 'center', justifyContent: 'center' },
  flipText: { fontSize: 20 },
  modeLabel: { position: 'absolute', top: 118, left: 0, right: 0, alignItems: 'center' },
  modeLabelText: { color: 'rgba(255,255,255,0.9)', fontSize: 12, backgroundColor: 'rgba(0,0,0,0.45)', paddingHorizontal: 12, paddingVertical: 4, borderRadius: 12 },
  countdownOverlay: { ...StyleSheet.absoluteFillObject, alignItems: 'center', justifyContent: 'center' },
  countdownCircle: { width: 120, height: 120, borderRadius: 60, backgroundColor: 'rgba(123,110,141,0.9)', alignItems: 'center', justifyContent: 'center' },
  countdownText: { color: '#fff', fontSize: 64, fontWeight: '800' },
  bottomControls: { position: 'absolute', bottom: 60, left: 0, right: 0, alignItems: 'center', gap: 14 },
  hintText: { color: 'rgba(255,255,255,0.7)', fontSize: 12, textAlign: 'center', paddingHorizontal: 30 },
  startBtn: { backgroundColor: Colors.secondary, paddingHorizontal: 32, paddingVertical: 14, borderRadius: 30 },
  startBtnText: { color: '#fff', fontWeight: '700', fontSize: 15 },
  scanningMsg: { position: 'absolute', bottom: 80, left: 0, right: 0, alignItems: 'center' },
  scanningText: { color: '#4ADE80', fontSize: 13, fontWeight: '600', backgroundColor: 'rgba(0,0,0,0.6)', paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20 },
  analyzingOverlay: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(0,0,0,0.88)', alignItems: 'center', justifyContent: 'center' },
  analyzingBox: { alignItems: 'center', padding: 30 },
  analyzingEmoji: { fontSize: 48, marginBottom: 16 },
  analyzingTitle: { color: '#fff', fontSize: 22, fontWeight: '700', marginBottom: 8 },
  analyzingDesc: { color: 'rgba(255,255,255,0.6)', fontSize: 13, textAlign: 'center', lineHeight: 20, marginBottom: 24 },
  stepRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 6 },
  stepCheck: { color: '#4ADE80', fontSize: 14 },
  stepText: { color: 'rgba(255,255,255,0.7)', fontSize: 12 },
  permContainer: { flex: 1, backgroundColor: Colors.background, alignItems: 'center', justifyContent: 'center', padding: 40 },
  permEmoji: { fontSize: 60, marginBottom: 20 },
  permTitle: { fontSize: 18, fontWeight: '700', color: Colors.textPrimary, marginBottom: 8, textAlign: 'center' },
  permDesc: { fontSize: 14, color: Colors.textSecondary, textAlign: 'center', lineHeight: 22, marginBottom: 30 },
  permBtn: { backgroundColor: Colors.secondary, paddingHorizontal: 32, paddingVertical: 14, borderRadius: 14, marginBottom: 16 },
  permBtnText: { color: '#fff', fontWeight: '700', fontSize: 15 },
  cancelText: { color: Colors.textSecondary, fontSize: 14 },
});
