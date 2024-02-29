import { toastData } from '@/constants/toastData';
import axios, { AxiosError } from 'axios';
import { toast } from 'sonner';

export const uploadImage = async (file: File) => {
  const formData = new FormData();
  formData.append('file', file);
  formData.append('upload_preset', 'react-blog-preset');

  try {
    const response = await axios.post(
      `https://api.cloudinary.com/v1_1/${process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME}/image/upload`,
      formData,
      {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      }
    );

    toast.success(toastData.UPLOADIMG.SUCCESS);
    return response;
  } catch (error: unknown) {
    const { response } = error as unknown as AxiosError;

    if (response?.status === 400 || response?.status === 500) {
      toast.error(toastData.UPLOADIMG.ERROR[response.status]);
    }
  }
};
