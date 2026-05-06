export type PersonalColorSeason = 'springWarm' | 'summerCool' | 'autumnWarm' | 'winterCool';
export type SkinType = 'oily' | 'dry' | 'combination' | 'normal' | 'sensitive';
export type BodyShape = 'hourglass' | 'invertedTriangle' | 'rectangle' | 'apple' | 'pear' | 'oval';

export interface Product {
  id: string;
  name: string;
  brand: string;
  category: string;
  price: string;
  affiliateUrl: string;
  rating: number;
  description: string;
  tags: string[];
}

export interface PersonalColorResult {
  season: PersonalColorSeason;
  skinType: SkinType;
  palette: string[];
  avoidColors: string[];
  description: string;
  skinTone: string;
  keywords: string[];
  skincareProducts: Product[];
  makeupProducts: Product[];
  skinAge: number;
  actualAge: number;
  percentile: number;
}

export interface BodyTypeResult {
  bodyShape: BodyShape;
  fashionStyles: string[];
  avoidStyles: string[];
  description: string;
  tips: string;
  fashionProducts: Product[];
  bodyAge: number;
  actualAge: number;
  percentile: number;
}

export const SEASON_INFO: Record<PersonalColorSeason, {
  label: string; emoji: string; color: string; description: string; skinTone: string; keywords: string[];
  palette: string[]; avoidColors: string[];
}> = {
  springWarm: {
    label: '봄 웜톤', emoji: '🌸', color: '#FFB7B2',
    description: '봄 웜톤은 따뜻하고 밝은 색감이 어울리는 타입입니다. 노란 기운이 도는 밝고 선명한 컬러들이 피부를 더욱 화사하게 만들어줍니다. 산호색, 복숭아색, 밝은 골드 등이 특히 잘 어울립니다.',
    skinTone: '웜 (Warm) - 노란 기운의 밝은 피부',
    keywords: ['화사함', '봄꽃', '따뜻함', '밝음', '산호색', '복숭아빛'],
    palette: ['#FF8FAB', '#FFD166', '#06D6A0', '#FFB347', '#F72585', '#FF6B6B'],
    avoidColors: ['#2C2C54', '#808080', '#4A4A8A'],
  },
  summerCool: {
    label: '여름 쿨톤', emoji: '☀️', color: '#B5C4FF',
    description: '여름 쿨톤은 부드럽고 차가운 색감이 어울리는 타입입니다. 분홍 기운이 도는 피부색으로 라벤더, 로즈핑크, 파스텔 블루 등이 잘 어울립니다.',
    skinTone: '쿨 (Cool) - 분홍 기운의 밝고 부드러운 피부',
    keywords: ['우아함', '부드러움', '파스텔', '로맨틱', '라벤더', '로즈'],
    palette: ['#B5C4FF', '#FFB3DE', '#84DCCF', '#CDB4DB', '#98C1D9', '#E9C46A'],
    avoidColors: ['#FF6B00', '#8B4513', '#FFD700'],
  },
  autumnWarm: {
    label: '가을 웜톤', emoji: '🍂', color: '#D4A574',
    description: '가을 웜톤은 깊고 풍부한 어스 컬러가 어울리는 타입입니다. 황금빛이 도는 피부색으로 테라코타, 카키, 골드 브라운 등이 잘 어울립니다.',
    skinTone: '웜 (Warm) - 황금빛 베이지 피부',
    keywords: ['성숙함', '자연스러움', '어스톤', '깊이감', '테라코타', '골드'],
    palette: ['#D4A574', '#8B4513', '#6B8E23', '#CD853F', '#8FBC8F', '#DAA520'],
    avoidColors: ['#00BFFF', '#FF69B4', '#FF0000'],
  },
  winterCool: {
    label: '겨울 쿨톤', emoji: '❄️', color: '#9B8BB4',
    description: '겨울 쿨톤은 선명하고 강렬한 색감이 어울리는 타입입니다. 블루 기운이 도는 피부색으로 블랙, 화이트, 딥 레드 등이 잘 어울립니다.',
    skinTone: '쿨 (Cool) - 청백한 혹은 깊은 피부',
    keywords: ['세련됨', '강렬함', '대비', '도시적', '모노톤', '깔끔함'],
    palette: ['#2C2C54', '#FF1493', '#0000FF', '#808080', '#000000', '#FFFFFF'],
    avoidColors: ['#FFD700', '#FF8C00', '#8B4513'],
  },
};

export const BODY_SHAPE_INFO: Record<BodyShape, {
  label: string; emoji: string; description: string; tips: string;
  fashionStyles: string[]; avoidStyles: string[];
}> = {
  hourglass: {
    label: '모래시계형', emoji: '⌛',
    description: '어깨와 힙이 비슷한 넓이에 허리가 잘록한 이상적인 체형입니다. 허리 라인을 강조하는 스타일이 잘 어울리며 다양한 패션이 소화됩니다.',
    tips: '허리를 강조하는 벨트 활용을 추천합니다. 하이웨이스트 아이템으로 다리를 길어 보이게 연출하세요.',
    fashionStyles: ['보디콘 드레스', '하이웨이스트 팬츠', '벨티드 코트', '랩 원피스', 'A라인 스커트'],
    avoidStyles: ['박시한 오버핏', '로우라이즈 팬츠'],
  },
  invertedTriangle: {
    label: '역삼각형', emoji: '🔺',
    description: '어깨가 넓고 힙이 좁은 체형입니다. 하체에 볼륨을 주는 스타일로 상하체 균형을 맞추는 것이 포인트입니다.',
    tips: '하체에 패턴이나 볼륨감 있는 아이템을 활용해 균형을 잡으세요.',
    fashionStyles: ['A라인 스커트', '와이드 팬츠', '플레어 팬츠', '미디 스커트'],
    avoidStyles: ['오프숄더', '퍼프 슬리브', '패드 재킷'],
  },
  rectangle: {
    label: '직사각형', emoji: '▬',
    description: '어깨, 허리, 힙이 비슷한 균형 잡힌 체형입니다. 허리 라인을 만들어주거나 여성스러운 실루엣을 연출하는 스타일이 잘 어울립니다.',
    tips: '벨트를 활용해 허리를 강조하거나 허리 포인트가 있는 아이템을 선택하세요.',
    fashionStyles: ['레이어드 룩', '허리 포인트 벨트', '러플 블라우스', '페플럼 탑'],
    avoidStyles: ['단색 스트레이트 핏만'],
  },
  apple: {
    label: '사과형', emoji: '🍎',
    description: '복부가 넓고 다리가 날씬한 체형입니다. 상체 라인을 시원하게 하고 다리를 강조하는 스타일이 잘 어울립니다.',
    tips: 'V넥 디자인으로 목선을 길게 보이게 하고 다리 라인을 살리는 스커트를 활용하세요.',
    fashionStyles: ['A라인 원피스', '엠파이어 웨이스트', '롱 블레이저', 'V넥 탑'],
    avoidStyles: ['타이트한 미디 스커트', '크롭 탑'],
  },
  pear: {
    label: '삼각형', emoji: '🍐',
    description: '어깨가 좁고 힙이 넓은 체형입니다. 상체에 볼륨을 주어 상하체 균형을 맞추는 것이 핵심입니다.',
    tips: '상체에 볼륨감을 주는 탑과 어두운 색상의 하의를 조합하면 균형있어 보입니다.',
    fashionStyles: ['보트넥 탑', '퍼프 슬리브', '오프숄더', '어깨 패드 재킷'],
    avoidStyles: ['힙허그 팬츠', '힙 포켓 팬츠'],
  },
  oval: {
    label: '타원형', emoji: '🥚',
    description: '전체적으로 둥근 실루엣을 가진 체형입니다. 세로 라인을 강조해 키가 커 보이고 슬림해 보이는 효과를 줄 수 있습니다.',
    tips: '단색이나 세로 스트라이프로 날씬해 보이는 효과를 극대화하세요.',
    fashionStyles: ['세로 스트라이프', '모노톤 코디', '롱 카디건', '수직 라인 재킷'],
    avoidStyles: ['가로 패턴', '벌룬 실루엣'],
  },
};

export const SKINCARE_PRODUCTS: Record<string, Product[]> = {
  oily: [
    { id: 'sk1', name: '수분광 세럼 포 오일리', brand: 'SOME BY MI', category: '세럼', price: '28,000원', affiliateUrl: 'https://link.coupang.com/a/eDEVM3', rating: 4.5, description: '지성 피부용 가벼운 수분 세럼', tags: ['지성', '수분', '피지조절'] },
    { id: 'sk2', name: '클레이 클렌징폼', brand: 'INNISFREE', category: '클렌저', price: '12,000원', affiliateUrl: 'https://link.coupang.com/a/eDEX0v', rating: 4.7, description: '카올린 클레이로 모공 속 노폐물 제거', tags: ['지성', '모공', '클렌징'] },
    { id: 'sk3', name: '오일프리 수분크림', brand: 'BELIF', category: '크림', price: '45,000원', affiliateUrl: 'https://link.coupang.com/a/eDE0Mv', rating: 4.6, description: '논코메도제닉 처방 지성 피부 전용', tags: ['지성', '오일프리'] },
  ],
  dry: [
    { id: 'sk4', name: '세라마이드 집중 영양크림', brand: 'Dr.Jart+', category: '크림', price: '52,000원', affiliateUrl: 'https://link.coupang.com/a/eDE089', rating: 4.8, description: '건성 피부 전용 보습 크림', tags: ['건성', '세라마이드', '보습'] },
    { id: 'sk5', name: '히알루론산 앰플', brand: 'THE ORDINARY', category: '앰플', price: '18,000원', affiliateUrl: 'https://link.coupang.com/a/eDE1Gv', rating: 4.6, description: '2% 히알루론산 수분 공급', tags: ['건성', '히알루론산'] },
  ],
  combination: [
    { id: 'sk6', name: '진정 토너 에센스', brand: 'COSRX', category: '토너', price: '22,000원', affiliateUrl: 'https://link.coupang.com/a/eDE2aB', rating: 4.7, description: '복합성 피부용 밸런싱 토너', tags: ['복합성', '진정', '밸런싱'] },
  ],
  normal: [
    { id: 'sk7', name: '올인원 수분 에센스', brand: 'LANEIGE', category: '에센스', price: '35,000원', affiliateUrl: 'https://link.coupang.com/a/eDE2wI', rating: 4.6, description: '중성 피부용 올인원 수분 에센스', tags: ['중성', '수분'] },
  ],
  sensitive: [
    { id: 'sk8', name: '시카 진정 크림', brand: 'DR.CEURACLE', category: '크림', price: '32,000원', affiliateUrl: 'https://link.coupang.com/a/eDE2Or', rating: 4.8, description: '민감성 피부 진정 크림', tags: ['민감성', '진정', '시카'] },
  ],
};

export const MAKEUP_PRODUCTS: Record<PersonalColorSeason, Product[]> = {
  springWarm: [
    { id: 'mk1', name: '코랄 립스틱 #07', brand: 'ROMAND', category: '립스틱', price: '18,000원', affiliateUrl: 'https://link.coupang.com/a/eDE3fJ', rating: 4.8, description: '봄웜톤 최고 추천 산호빛 립스틱', tags: ['봄웜톤', '코랄'] },
    { id: 'mk2', name: '피치 블러셔 팔레트', brand: 'ETUDE', category: '블러셔', price: '14,000원', affiliateUrl: 'https://link.coupang.com/a/eDE3EP', rating: 4.5, description: '복숭아빛 볼터치', tags: ['봄웜톤', '피치'] },
    { id: 'mk3', name: '웜 베이지 쿠션', brand: 'HERA', category: '파운데이션', price: '55,000원', affiliateUrl: 'https://link.coupang.com/a/eDE308', rating: 4.7, description: '노란 기운 베이지 쿠션', tags: ['봄웜톤', '파운데이션'] },
  ],
  summerCool: [
    { id: 'mk4', name: '로즈핑크 립 글로우', brand: 'DIOR', category: '립글로우', price: '48,000원', affiliateUrl: 'https://link.coupang.com/a/eDE4yr', rating: 4.9, description: '여름쿨톤 로즈핑크 립글로우', tags: ['여름쿨톤', '로즈핑크'] },
    { id: 'mk5', name: '쿨핑크 파운데이션', brand: 'LANEIGE', category: '파운데이션', price: '42,000원', affiliateUrl: 'https://www.coupang.com/np/search?q=라네즈+파운데이션+쿨핑크', rating: 4.6, description: '쿨핑크 언더톤 파운데이션', tags: ['여름쿨톤'] },
  ],
  autumnWarm: [
    { id: 'mk6', name: '테라코타 립스틱', brand: 'MAC', category: '립스틱', price: '38,000원', affiliateUrl: 'https://www.coupang.com/np/search?q=맥+테라코타+립스틱', rating: 4.7, description: '깊은 테라코타 립스틱', tags: ['가을웜톤', '테라코타'] },
    { id: 'mk7', name: '어스 팔레트', brand: 'URBAN DECAY', category: '아이섀도', price: '62,000원', affiliateUrl: 'https://www.coupang.com/np/search?q=어반디케이+어스+팔레트', rating: 4.8, description: '가을웜 어스톤 아이팔레트', tags: ['가을웜톤', '어스톤'] },
  ],
  winterCool: [
    { id: 'mk8', name: '딥 레드 립스틱', brand: 'CHANEL', category: '립스틱', price: '62,000원', affiliateUrl: 'https://www.coupang.com/np/search?q=샤넬+딥레드+립스틱', rating: 4.9, description: '겨울쿨톤 선명한 딥레드', tags: ['겨울쿨톤', '딥레드'] },
    { id: 'mk9', name: '블루베이스 파운데이션', brand: 'ARMANI', category: '파운데이션', price: '75,000원', affiliateUrl: 'https://www.coupang.com/np/search?q=아르마니+파운데이션+쿨톤', rating: 4.8, description: '쿨블루 언더톤 파운데이션', tags: ['겨울쿨톤'] },
  ],
};

export const FASHION_PRODUCTS: Record<BodyShape, Product[]> = {
  hourglass: [
    { id: 'fp1', name: '랩 미디 원피스', brand: 'MANGO', category: '원피스', price: '89,000원', affiliateUrl: 'https://link.coupang.com/a/eDE45I', rating: 4.7, description: '허리 강조 랩 스타일', tags: ['모래시계', '원피스'] },
    { id: 'fp2', name: '하이웨이스트 슬랙스', brand: 'ZARA', category: '팬츠', price: '75,000원', affiliateUrl: 'https://link.coupang.com/a/eDE5BB', rating: 4.6, description: '다리 길어 보이는 슬랙스', tags: ['모래시계', '팬츠'] },
    { id: 'fp3', name: '벨티드 트렌치코트', brand: 'H&M', category: '아우터', price: '119,000원', affiliateUrl: 'https://link.coupang.com/a/eDE5BB', rating: 4.8, description: '허리 라인 살리는 트렌치', tags: ['모래시계', '아우터'] },
  ],
  invertedTriangle: [
    { id: 'fp4', name: '플레어 미디 스커트', brand: 'COS', category: '스커트', price: '65,000원', affiliateUrl: 'https://link.coupang.com/a/eDE45I', rating: 4.7, description: '하체 볼륨 플레어 스커트', tags: ['역삼각형'] },
    { id: 'fp5', name: '와이드 팬츠', brand: 'UNIQLO', category: '팬츠', price: '49,000원', affiliateUrl: 'https://link.coupang.com/a/eDE5BB', rating: 4.5, description: '균형잡힌 실루엣 와이드 팬츠', tags: ['역삼각형'] },
  ],
  rectangle: [
    { id: 'fp6', name: '러플 블라우스', brand: 'TOPSHOP', category: '탑', price: '45,000원', affiliateUrl: 'https://link.coupang.com/a/eDE5BB', rating: 4.4, description: '여성스러운 러플 블라우스', tags: ['직사각형'] },
    { id: 'fp7', name: '페플럼 탑', brand: 'ZARA', category: '탑', price: '39,000원', affiliateUrl: 'https://link.coupang.com/a/eDE5BB', rating: 4.5, description: '허리 강조 페플럼 탑', tags: ['직사각형'] },
  ],
  apple: [
    { id: 'fp8', name: 'V넥 엠파이어 원피스', brand: 'REFORMATION', category: '원피스', price: '98,000원', affiliateUrl: 'https://link.coupang.com/a/eDE45I', rating: 4.6, description: '다리 강조 엠파이어 원피스', tags: ['사과형'] },
  ],
  pear: [
    { id: 'fp9', name: '오프숄더 탑', brand: 'FREE PEOPLE', category: '탑', price: '58,000원', affiliateUrl: 'https://link.coupang.com/a/eDE5BB', rating: 4.5, description: '어깨 강조 오프숄더 탑', tags: ['삼각형'] },
    { id: 'fp10', name: '퍼프 슬리브 블라우스', brand: 'MANGO', category: '탑', price: '52,000원', affiliateUrl: 'https://link.coupang.com/a/eDE5BB', rating: 4.6, description: '상체 볼륨 퍼프 슬리브', tags: ['삼각형'] },
  ],
  oval: [
    { id: 'fp11', name: '세로 스트라이프 재킷', brand: 'MASSIMO DUTTI', category: '아우터', price: '135,000원', affiliateUrl: 'https://link.coupang.com/a/eDE45I', rating: 4.7, description: '슬림해 보이는 스트라이프 재킷', tags: ['타원형'] },
  ],
};

export const SKIN_TYPE_LABELS: Record<SkinType, string> = {
  oily: '지성 피부', dry: '건성 피부', combination: '복합성 피부', normal: '중성 피부', sensitive: '민감성 피부',
};

export const MALE_SKINCARE_PRODUCTS: Record<string, Product[]> = {
  oily: [
    { id: 'msk1', name: '딥 클렌징 폼', brand: 'INNISFREE', category: '클렌저', price: '14,000원', affiliateUrl: 'https://www.coupang.com/np/search?q=이니스프리+남성+클렌징폼+지성', rating: 4.6, description: '남성 지성 피부용 딥 클렌저', tags: ['남성', '지성', '클렌징'] },
    { id: 'msk2', name: '오일컨트롤 토너', brand: 'CLINIQUE', category: '토너', price: '38,000원', affiliateUrl: 'https://www.coupang.com/np/search?q=클리니크+남성+오일컨트롤+토너', rating: 4.7, description: '피지 조절 남성 토너', tags: ['남성', '지성', '피지'] },
    { id: 'msk3', name: '논그리지 수분크림', brand: 'LAB SERIES', category: '크림', price: '55,000원', affiliateUrl: 'https://www.coupang.com/np/search?q=랩시리즈+남성+수분크림', rating: 4.5, description: '가벼운 남성 수분 크림', tags: ['남성', '지성'] },
  ],
  dry: [
    { id: 'msk4', name: '모이스처라이징 크림', brand: 'KIEHL\'S', category: '크림', price: '62,000원', affiliateUrl: 'https://www.coupang.com/np/search?q=키엘+남성+모이스처라이저', rating: 4.8, description: '남성 건성 피부 전용 보습', tags: ['남성', '건성', '보습'] },
    { id: 'msk5', name: '수분 에센스', brand: 'BIOTHERM', category: '에센스', price: '45,000원', affiliateUrl: 'https://www.coupang.com/np/search?q=비오템+남성+수분에센스', rating: 4.6, description: '건성 피부 남성 에센스', tags: ['남성', '건성'] },
  ],
  combination: [
    { id: 'msk6', name: '올인원 스킨케어', brand: 'NATURE REPUBLIC', category: '올인원', price: '22,000원', affiliateUrl: 'https://www.coupang.com/np/search?q=네이처리퍼블릭+남성+올인원', rating: 4.5, description: '복합성 남성 올인원', tags: ['남성', '복합성'] },
  ],
  normal: [
    { id: 'msk7', name: '데일리 모이스처라이저', brand: 'JACK BLACK', category: '크림', price: '42,000원', affiliateUrl: 'https://www.coupang.com/np/search?q=잭블랙+남성+모이스처라이저', rating: 4.7, description: '중성 피부 남성 크림', tags: ['남성', '중성'] },
  ],
  sensitive: [
    { id: 'msk8', name: '진정 수분 크림', brand: 'DR.JART+', category: '크림', price: '38,000원', affiliateUrl: 'https://www.coupang.com/np/search?q=닥터자르트+남성+진정크림', rating: 4.8, description: '민감성 남성 진정 크림', tags: ['남성', '민감성'] },
  ],
};

export const MALE_MAKEUP_PRODUCTS: Record<PersonalColorSeason, Product[]> = {
  springWarm: [
    { id: 'mmk1', name: '내추럴 립밤 SPF20', brand: 'BLISTEX', category: '립케어', price: '8,000원', affiliateUrl: 'https://www.coupang.com/np/search?q=남성+립밤+SPF', rating: 4.5, description: '자연스러운 촉촉한 입술 케어', tags: ['남성', '봄웜톤'] },
    { id: 'mmk2', name: '쿠션 팩트 SPF50+', brand: 'ESPOIR', category: 'BB크림', price: '32,000원', affiliateUrl: 'https://www.coupang.com/np/search?q=남성+쿠션팩트+자외선차단', rating: 4.6, description: '봄웜톤 남성용 자연 커버', tags: ['남성', '봄웜톤'] },
  ],
  summerCool: [
    { id: 'mmk3', name: '쿨링 선크림 SPF50+', brand: 'ANESSA', category: '선크림', price: '28,000원', affiliateUrl: 'https://www.coupang.com/np/search?q=아네사+남성+선크림+쿨링', rating: 4.8, description: '여름쿨톤 쿨링 자외선차단', tags: ['남성', '여름쿨톤'] },
    { id: 'mmk4', name: '수분광 BB크림', brand: 'MISSHA', category: 'BB크림', price: '18,000원', affiliateUrl: 'https://www.coupang.com/np/search?q=미샤+남성+비비크림', rating: 4.4, description: '자연스러운 피부톤 보정', tags: ['남성', '여름쿨톤'] },
  ],
  autumnWarm: [
    { id: 'mmk5', name: '애프터쉐이브 발삼', brand: 'NIVEA MEN', category: '면도후케어', price: '15,000원', affiliateUrl: 'https://www.coupang.com/np/search?q=니베아+남성+애프터쉐이브', rating: 4.6, description: '가을웜톤 진정 애프터쉐이브', tags: ['남성', '가을웜톤'] },
    { id: 'mmk6', name: '컬러 립밤 (누드)', brand: 'CHAPSTICK', category: '립케어', price: '9,000원', affiliateUrl: 'https://www.coupang.com/np/search?q=남성+컬러립밤+누드', rating: 4.5, description: '가을웜 누드 립케어', tags: ['남성', '가을웜톤'] },
  ],
  winterCool: [
    { id: 'mmk7', name: '퍼펙트 스킨 BB', brand: 'TOM FORD', category: 'BB크림', price: '78,000원', affiliateUrl: 'https://www.coupang.com/np/search?q=톰포드+남성+스킨케어', rating: 4.9, description: '겨울쿨톤 럭셔리 스킨케어', tags: ['남성', '겨울쿨톤'] },
    { id: 'mmk8', name: '선 프로텍터 SPF50', brand: 'LABOROUGE', category: '선크림', price: '35,000원', affiliateUrl: 'https://www.coupang.com/np/search?q=남성+선프로텍터+SPF50', rating: 4.7, description: '겨울쿨톤 선크림', tags: ['남성', '겨울쿨톤'] },
  ],
};

export const MALE_FASHION_PRODUCTS: Record<BodyShape, Product[]> = {
  hourglass: [
    { id: 'mfp1', name: '슬림핏 테일러드 재킷', brand: 'ZARA MAN', category: '아우터', price: '119,000원', affiliateUrl: 'https://link.coupang.com/a/eDE55x', rating: 4.7, description: '어깨와 허리 라인 강조', tags: ['남성', '모래시계'] },
    { id: 'mfp2', name: '슬림 치노 팬츠', brand: 'UNIQLO', category: '팬츠', price: '49,000원', affiliateUrl: 'https://link.coupang.com/a/eDE6uY', rating: 4.6, description: '균형 잡힌 슬림 실루엣', tags: ['남성', '모래시계'] },
  ],
  invertedTriangle: [
    { id: 'mfp3', name: '스트레이트 핏 데님', brand: 'LEVI\'S', category: '팬츠', price: '89,000원', affiliateUrl: 'https://link.coupang.com/a/eDE6uY', rating: 4.8, description: '하체 볼륨 스트레이트 핏', tags: ['남성', '역삼각형'] },
    { id: 'mfp4', name: '와이드 카고 팬츠', brand: 'H&M MAN', category: '팬츠', price: '55,000원', affiliateUrl: 'https://link.coupang.com/a/eDE6uY', rating: 4.5, description: '상하체 균형 와이드 팬츠', tags: ['남성', '역삼각형'] },
  ],
  rectangle: [
    { id: 'mfp5', name: '레이어드 스웨터', brand: 'COS MAN', category: '탑', price: '72,000원', affiliateUrl: 'https://link.coupang.com/a/eDE55x', rating: 4.6, description: '실루엣 강조 레이어드', tags: ['남성', '직사각형'] },
    { id: 'mfp6', name: '구조적 블레이저', brand: 'MASSIMO DUTTI', category: '아우터', price: '145,000원', affiliateUrl: 'https://link.coupang.com/a/eDE55x', rating: 4.7, description: '어깨 라인 블레이저', tags: ['남성', '직사각형'] },
  ],
  apple: [
    { id: 'mfp7', name: 'V넥 린넨 셔츠', brand: 'UNIQLO', category: '탑', price: '35,000원', affiliateUrl: 'https://link.coupang.com/a/eDE55x', rating: 4.5, description: '시원하고 날씬해 보이는 린넨', tags: ['남성', '사과형'] },
    { id: 'mfp8', name: '다크 스트레이트 팬츠', brand: 'ZARA MAN', category: '팬츠', price: '65,000원', affiliateUrl: 'https://link.coupang.com/a/eDE6uY', rating: 4.6, description: '슬림해 보이는 다크 팬츠', tags: ['남성', '사과형'] },
  ],
  pear: [
    { id: 'mfp9', name: '숄더패드 재킷', brand: 'COS MAN', category: '아우터', price: '125,000원', affiliateUrl: 'https://link.coupang.com/a/eDE55x', rating: 4.7, description: '어깨 강조 구조적 재킷', tags: ['남성', '삼각형'] },
    { id: 'mfp10', name: '오버사이즈 후디', brand: 'NIKE', category: '탑', price: '79,000원', affiliateUrl: 'https://link.coupang.com/a/eDE55x', rating: 4.8, description: '상체 볼륨 오버사이즈', tags: ['남성', '삼각형'] },
  ],
  oval: [
    { id: 'mfp11', name: '세로 스트라이프 셔츠', brand: 'POLO RALPH LAUREN', category: '탑', price: '98,000원', affiliateUrl: 'https://link.coupang.com/a/eDE55x', rating: 4.7, description: '슬림해 보이는 세로 스트라이프', tags: ['남성', '타원형'] },
    { id: 'mfp12', name: '롱 모노톤 코트', brand: 'MANGO MAN', category: '아우터', price: '159,000원', affiliateUrl: 'https://link.coupang.com/a/eDE55x', rating: 4.6, description: '수직 라인 강조 롱 코트', tags: ['남성', '타원형'] },
  ],
};

export const MALE_FASHION_STYLES: Record<BodyShape, string[]> = {
  hourglass: ['슬림핏 수트', '테일러드 재킷', '피티드 셔츠', '하이웨이스트 팬츠'],
  invertedTriangle: ['스트레이트 팬츠', '와이드 카고 팬츠', '루즈핏 하의', '밝은색 하의'],
  rectangle: ['레이어드 룩', '구조적 블레이저', '볼드 프린트 셔츠', '포켓 디테일 아이템'],
  apple: ['V넥 셔츠', '다크 컬러 하의', '롱 카디건', '세로 스트라이프'],
  pear: ['오버사이즈 상의', '숄더패드 재킷', '밝은색 상의', '볼드 프린트 탑'],
  oval: ['세로 스트라이프', '모노톤 코디', '롱 코트', 'V넥 니트'],
};

export const MALE_AVOID_STYLES: Record<BodyShape, string[]> = {
  hourglass: ['루즈핏 전체', '박시한 실루엣', '과도한 레이어링'],
  invertedTriangle: ['패드 재킷', '크롭 팬츠', '타이트 스키니'],
  rectangle: ['헐렁한 단색 티', '너무 루즈한 핏'],
  apple: ['타이트 상의', '밝은색 상의', '허리 강조 벨트'],
  pear: ['스키니 팬츠', '밝은색 하의', '타이트 하의'],
  oval: ['가로 스트라이프', '화려한 프린트', '오버사이즈 전체'],
};

export const COMMUNITY_CATEGORIES = ['전체', '퍼스널컬러', '패션', '스킨케어', '메이크업', '체형'];
