import { useState, useRef, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Animated, Easing } from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { useRouter } from 'expo-router';
import { Colors } from '../../constants/colors';
import { usePersonalColorStore } from '../../store/personalColorStore';

type Status = 'idle' | 'scanning' | 'detected' | 'counting' | 'capturing';

export default function FaceScanScreen() {
  const router = useRouter();
  const [permission, requestPermission] = useCameraPermissions();
  const [status, setStatus] = useState<Status>('idle');
  const [count, setCount] = useState(3);
  const cameraRef = useRef<CameraView>(null);
  const { result, analyzeImage, isAnalyzing, clearResult } = usePersonalColorStore();
  const borderAnim = useRef(new Animated.Value(0)).current;
  const pulseAnim = useRef(new Animated.Value(1)).current;

  // 이미 결과가 있으면 결과 화면으로
  useEffect(() => {
    if (result) router.replace('/personal-color/result');
  }, []);

  useEffect(() => {
    if (!permission?.granted) return;
    // 1.5초 후 "스캔 중" 시작
    const t1 = setTimeout(() => setStatus('scanning'), 1500);
    // 3초 후 "감지 완료"
    const t2 = setTimeout(() => setStatus('detected'), 3000);
    // 감지 완료 후 카운트다운
    const t3 = setTimeout(() => startCountdown(), 3500);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
  }, [permission?.granted]);

  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, { toValue: 1.04, duration: 700, easing: Easing.inOut(Easing.ease), useNativeDriver: true }),
        Animated.timing(pulseAnim, { toValue: 1, duration: 700, easing: Easing.inOut(Easing.ease), useNativeDriver: true }),
      ])
    );
    loop.start();
    return () => loop.stop();
  }, []);

  useEffect(() => {
    if (status === 'detected') {
      Animated.timing(borderAnim, { toValue: 1, duration: 400, useNativeDriver: false }).start();
    } else {
      Animated.timing(borderAnim, { toValue: 0, duration: 400, useNativeDriver: false }).start();
    }
  }, [status]);

  const borderColor = borderAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['rgba(255,255,255,0.8)', '#4ADE80'],
  });

  const startCountdown = async () => {
    setStatus('counting');
    for (let i = 3; i >= 1; i--) {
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
        router.replace('/personal-color/result');
      }
    } catch {
      setStatus('idle');
    }
  };

  if (!permission) return <View style={styles.container} />;

  if (!permission.granted) {
    return (
      <View style={styles.permContainer}>
        <Text style={styles.permEmoji}>📸</Text>
        <Text style={styles.permTitle}>카메라 권한이 필요합니다</Text>
        <Text style={styles.permDesc}>퍼스널컬러 진단을 위해 카메라 접근을 허용해주세요</Text>
        <TouchableOpacity style={styles.permBtn} onPress={requestPermission}>
          <Text style={styles.permBtnText}>권한 허용하기</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.cancelText}>취소</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const guideMsg = status === 'idle' ? '얼굴을 타원 안에 맞춰주세요'
    : status === 'scanning' ? '얼굴을 인식하는 중...'
    : status === 'detected' || status === 'counting' ? '✓ 얼굴 감지 완료!'
    : '촬영 중...';

  return (
    <View style={styles.container}>
      <CameraView ref={cameraRef} style={styles.camera} facing="front">
        <View style={styles.overlay}>
          <View style={styles.overlayTop} />
          <View style={styles.overlayMiddle}>
            <View style={styles.overlaySide} />
            <Animated.View style={[styles.faceGuide, { borderColor }]}>
              {status === 'scanning' && (
                <View style={styles.scanLineWrap}>
                  <Animated.View style={[styles.scanLine, { transform: [{ scaleX: pulseAnim }] }]} />
                </View>
              )}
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
          <View style={[styles.guideChip, status === 'detected' || status === 'counting' ? styles.guideChipGreen : {}]}>
            <Text style={styles.guideText}>{guideMsg}</Text>
          </View>
          <View style={{ width: 40 }} />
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
              <Text style={styles.analyzingEmoji}>🔍</Text>
              <Text style={styles.analyzingTitle}>AI 분석 중...</Text>
              <Text style={styles.analyzingDesc}>피부 톤과 색조를 분석하고 있습니다{'\n'}잠시만 기다려주세요</Text>
              {['얼굴 윤곽 인식', '피부 색조 분석', '퍼스널컬러 매칭', '피부나이 계산', '제품 추천 생성'].map((s, i) => (
                <View key={i} style={styles.stepRow}>
                  <Text style={styles.stepCheck}>✓</Text>
                  <Text style={styles.stepText}>{s}</Text>
                </View>
              ))}
            </View>
          </View>
        )}

        {/* 수동 촬영 버튼 (언제든 가능) */}
        {!isAnalyzing && status !== 'counting' && status !== 'capturing' && (
          <View style={styles.bottomControls}>
            <Text style={styles.hintText}>
              {status === 'detected' ? '자동 촬영됩니다. 움직이지 마세요!' : '밝은 곳에서 정면을 바라봐 주세요'}
            </Text>
            <TouchableOpacity style={styles.captureBtn} onPress={handleCapture}>
              <View style={styles.captureBtnInner}>
                <Text style={styles.captureIcon}>📸</Text>
              </View>
            </TouchableOpacity>
            <Text style={styles.manualHint}>수동 촬영</Text>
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
  overlayTop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)' },
  overlayMiddle: { flexDirection: 'row', height: 320 },
  overlaySide: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)' },
  faceGuide: { width: 240, height: 320, borderRadius: 120, borderWidth: 2.5, overflow: 'hidden' },
  scanLineWrap: { ...StyleSheet.absoluteFillObject, alignItems: 'center', justifyContent: 'center' },
  scanLine: { width: '80%', height: 2, backgroundColor: Colors.primary, opacity: 0.9 },
  overlayBottom: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)' },
  topBar: { position: 'absolute', top: 60, left: 0, right: 0, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 20 },
  closeBtn: { width: 40, height: 40, borderRadius: 20, backgroundColor: 'rgba(0,0,0,0.5)', alignItems: 'center', justifyContent: 'center' },
  closeText: { color: '#fff', fontSize: 18 },
  guideChip: { flex: 1, marginHorizontal: 10, backgroundColor: 'rgba(0,0,0,0.6)', borderRadius: 20, paddingVertical: 8, alignItems: 'center' },
  guideChipGreen: { backgroundColor: 'rgba(74,222,128,0.3)', borderWidth: 1, borderColor: '#4ADE80' },
  guideText: { color: '#fff', fontSize: 13, fontWeight: '600' },
  countdownOverlay: { ...StyleSheet.absoluteFillObject, alignItems: 'center', justifyContent: 'center' },
  countdownCircle: { width: 120, height: 120, borderRadius: 60, backgroundColor: 'rgba(232,165,152,0.9)', alignItems: 'center', justifyContent: 'center' },
  countdownText: { color: '#fff', fontSize: 64, fontWeight: '800' },
  bottomControls: { position: 'absolute', bottom: 60, left: 0, right: 0, alignItems: 'center', gap: 10 },
  hintText: { color: 'rgba(255,255,255,0.8)', fontSize: 12 },
  captureBtn: { width: 70, height: 70, borderRadius: 35, backgroundColor: 'rgba(255,255,255,0.3)', padding: 4 },
  captureBtnInner: { flex: 1, borderRadius: 32, backgroundColor: 'rgba(255,255,255,0.6)', alignItems: 'center', justifyContent: 'center' },
  captureIcon: { fontSize: 26 },
  manualHint: { color: 'rgba(255,255,255,0.5)', fontSize: 10 },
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
  permBtn: { backgroundColor: Colors.primary, paddingHorizontal: 32, paddingVertical: 14, borderRadius: 14, marginBottom: 16 },
  permBtnText: { color: '#fff', fontWeight: '700', fontSize: 15 },
  cancelText: { color: Colors.textSecondary, fontSize: 14 },
});
