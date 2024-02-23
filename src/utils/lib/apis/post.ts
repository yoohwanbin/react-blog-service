import axios, { AxiosError } from 'axios';
import { toast } from 'sonner';

export const uploadImage = async (file: File) => {
  const formData = new FormData();
  formData.append('file', file);
  formData.append('upload_preset', 'react-blog-preset');

  try {
    const res = await axios.post(
      `https://api.cloudinary.com/v1_1/${process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME}/image/upload`,
      formData,
      {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      }
    );

    toast.success('업로드 되었습니다.');
    return res;
  } catch (error: unknown) {
    const { response } = error as unknown as AxiosError;

    if (response?.status === 400) {
      toast.error('이미지 형식이 아닙니다.');
    } else if (response?.status === 500) {
      toast.error('서버에러 입니다');
    }
  }
};
