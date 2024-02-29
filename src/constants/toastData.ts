import { toastDataType } from '@/types/toast';

export const toastData: toastDataType = {
  CREATE: {
    SUCCESS: {
      state: 'success',
      message: '블로그가 생성되었습니다!',
    },
    ERROR: {
      state: 'error',
      message: '블로그 생성에 실패했습니다.',
    },
    LACK: {
      TITLE: {
        state: 'error',
        message: '제목을 입력해주세요!',
      },
      IMAGE: {
        state: 'error',
        message: '썸네일 이미지를 업로드해주세요!',
      },
    },
  },
  UPDATE: {
    SUCCESS: {
      state: 'success',
      message: '블로그가 업데이트됬습니다!',
    },
    ERROR: {
      state: 'error',
      message: '블로그 업데이트에 실패했습니다.',
    },
  },
  DELETE: {
    SUCCESS: {
      state: 'success',
      message: '블로그가 삭제됬습니다!',
    },
    ERROR: {
      state: 'error',
      message: '블로그 삭제에 실패했습니다.',
    },
  },
  UPLOADIMG: {
    SUCCESS: '업로드 되었습니다.',
    ERROR: {
      400: '이미지 형식이 아닙니다',
      500: '서버에러 입니다.',
    },
  },
};
