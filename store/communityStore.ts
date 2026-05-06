import { create } from 'zustand';

export interface AnalysisCard {
  type: 'personalColor' | 'bodyType';
  label: string;
  emoji: string;
  color: string;
  subLabel: string;
}

export interface Post {
  id: string;
  authorName: string;
  content: string;
  category: string;
  tags: string[];
  likeCount: number;
  commentCount: number;
  isLiked: boolean;
  createdAt: Date;
  comments: Comment[];
  imageUri?: string;
  analysisCard?: AnalysisCard;
}

export interface Comment {
  id: string;
  authorName: string;
  content: string;
  likeCount: number;
  createdAt: Date;
}

interface CommunityStore {
  posts: Post[];
  selectedCategory: string;
  setCategory: (cat: string) => void;
  toggleLike: (postId: string) => void;
  addPost: (post: Omit<Post, 'id' | 'likeCount' | 'commentCount' | 'isLiked' | 'createdAt' | 'comments'>) => void;
  addComment: (postId: string, content: string) => void;
}

const MOCK_POSTS: Post[] = [
  {
    id: '1', authorName: '봄봄이', category: '퍼스널컬러',
    content: '드디어 퍼스널컬러 진단 받았어요! 봄 웜톤이 나왔는데 정말 신기해요 😊 코랄 립스틱이 이렇게 잘 어울리는지 몰랐어요! 여러분도 꼭 해보세요~',
    tags: ['봄웜톤', '퍼스널컬러', '립스틱'], likeCount: 234, commentCount: 45, isLiked: false,
    createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
    comments: [{ id: 'c1', authorName: '스타일퀸', content: '저도 봄웜이에요! 코랄 계열 정말 최고죠 ❤️', likeCount: 12, createdAt: new Date(Date.now() - 60 * 60 * 1000) }],
  },
  {
    id: '2', authorName: '패션니스타', category: '패션',
    content: '모래시계 체형 분석 결과 나왔는데 추천해준 랩 원피스 진짜 대박이에요! 허리 라인이 살아나서 너무 예뻐요 ✨',
    tags: ['모래시계', '체형', '원피스'], likeCount: 189, commentCount: 32, isLiked: true,
    createdAt: new Date(Date.now() - 5 * 60 * 60 * 1000), comments: [],
  },
  {
    id: '3', authorName: '스킨케어러버', category: '스킨케어',
    content: '지성 피부인데 추천받은 오일프리 수분크림 써봤는데 정말 좋아요! 끈적임 없이 수분만 팍팍 들어오는 느낌 🌊',
    tags: ['지성피부', '수분크림', '스킨케어'], likeCount: 156, commentCount: 28, isLiked: false,
    createdAt: new Date(Date.now() - 8 * 60 * 60 * 1000), comments: [],
  },
  {
    id: '4', authorName: '겨울쿨톤', category: '메이크업',
    content: '겨울 쿨톤인데 딥레드 립스틱이 이렇게 잘 어울리는 줄 몰랐어요! 항상 핑크 계열만 썼는데 앞으로는 쿨톤 컬러로 바꿀 것 같아요 💄',
    tags: ['겨울쿨톤', '립스틱', '메이크업'], likeCount: 203, commentCount: 56, isLiked: false,
    createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000), comments: [],
  },
  {
    id: '5', authorName: '역삼각 패셔니스타', category: '패션',
    content: '역삼각형 체형인데 항상 옷 입기가 어려웠는데 체형 분석 후 추천받은 와이드 팬츠로 균형 잡힌 코디 완성! 정말 신세계 🎉',
    tags: ['역삼각형', '체형', '코디'], likeCount: 178, commentCount: 41, isLiked: false,
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), comments: [],
  },
  {
    id: '6', authorName: '건강미남', category: '스킨케어',
    content: '남자인데 피부 관리 시작했어요. 추천받은 시카 진정크림 진짜 효과 있네요 ㅋㅋ 여드름 자국이 눈에 띄게 줄었어요. 남자도 스킨케어 필수인 듯!',
    tags: ['남성스킨케어', '시카크림', '여드름'], likeCount: 312, commentCount: 67, isLiked: false,
    createdAt: new Date(Date.now() - 3 * 60 * 60 * 1000), comments: [],
  },
  {
    id: '7', authorName: '가을웜톤미녀', category: '퍼스널컬러',
    content: '가을 웜톤 나왔어요! 테라코타 컬러가 잘 어울린다는데 진짜 맞아요 🍂 항상 쿨한 색 입었는데 이제야 내 컬러를 찾은 기분이에요~',
    tags: ['가을웜톤', '테라코타', '퍼스널컬러'], likeCount: 145, commentCount: 23, isLiked: false,
    createdAt: new Date(Date.now() - 6 * 60 * 60 * 1000), comments: [],
  },
  {
    id: '8', authorName: '다이어터', category: '체형',
    content: '체형 분석해봤는데 사과형이라고 나왔어요 😅 추천 스타일대로 V넥이랑 롱 블레이저 입었더니 훨씬 날씬해 보인다고 주변에서 난리났어요 ㅎㅎ',
    tags: ['사과형', '체형', '다이어트패션'], likeCount: 267, commentCount: 89, isLiked: true,
    createdAt: new Date(Date.now() - 10 * 60 * 60 * 1000), comments: [],
  },
  {
    id: '9', authorName: '뷰티유튜버지망생', category: '메이크업',
    content: '여름 쿨톤이라 로즈핑크 계열이 잘 어울린다고 나왔는데 딱 맞아요! 디올 립글로우 색상 추천도 너무 정확해요. AI가 이렇게 잘 맞추는 줄 몰랐어요 💋',
    tags: ['여름쿨톤', '로즈핑크', '립글로우'], likeCount: 198, commentCount: 44, isLiked: false,
    createdAt: new Date(Date.now() - 14 * 60 * 60 * 1000), comments: [],
  },
  {
    id: '10', authorName: '패션피플남', category: '패션',
    content: '직사각형 체형이라 레이어드 룩 추천받았어요. 블레이저에 롤넥 레이어드했더니 주변에서 스타일 좋다는 얘기 계속 들어요 😎 남자도 체형분석 강추!',
    tags: ['직사각형', '레이어드', '남성패션'], likeCount: 156, commentCount: 31, isLiked: false,
    createdAt: new Date(Date.now() - 18 * 60 * 60 * 1000), comments: [],
  },
  {
    id: '11', authorName: '민감피부언니', category: '스킨케어',
    content: '민감성 피부라 항상 제품 고르기 힘들었는데 시카 진정크림 추천받고 써봤어요. 자극 없이 촉촉하고 진정도 잘 되네요. 드디어 내 피부에 맞는 크림 찾은 것 같아요!',
    tags: ['민감성피부', '시카', '스킨케어'], likeCount: 134, commentCount: 19, isLiked: false,
    createdAt: new Date(Date.now() - 30 * 60 * 60 * 1000), comments: [],
  },
  {
    id: '12', authorName: '삼각형탈출기', category: '체형',
    content: '삼각형 체형인데 추천받은 오프숄더 탑 입었더니 어깨가 넓어 보이면서 상하체 균형이 딱 맞아요! 이런 스타일이 있는 줄도 몰랐네요. 체형 분석 진짜 신기해요',
    tags: ['삼각형', '오프숄더', '체형분석'], likeCount: 221, commentCount: 55, isLiked: true,
    createdAt: new Date(Date.now() - 36 * 60 * 60 * 1000), comments: [],
  },
];

export const useCommunityStore = create<CommunityStore>((set) => ({
  posts: MOCK_POSTS,
  selectedCategory: '전체',
  setCategory: (cat) => set({ selectedCategory: cat }),

  toggleLike: (postId) => set((state) => ({
    posts: state.posts.map((p) =>
      p.id === postId
        ? { ...p, isLiked: !p.isLiked, likeCount: p.isLiked ? p.likeCount - 1 : p.likeCount + 1 }
        : p
    ),
  })),

  addPost: (postData) => set((state) => ({
    posts: [{
      ...postData, id: Date.now().toString(), likeCount: 0, commentCount: 0,
      isLiked: false, createdAt: new Date(), comments: [],
    }, ...state.posts],
  })),

  addComment: (postId, content) => set((state) => ({
    posts: state.posts.map((p) =>
      p.id === postId
        ? {
            ...p,
            commentCount: p.commentCount + 1,
            comments: [...p.comments, {
              id: Date.now().toString(), authorName: '나',
              content, likeCount: 0, createdAt: new Date(),
            }],
          }
        : p
    ),
  })),
}));
