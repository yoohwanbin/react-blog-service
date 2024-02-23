'use client';

import { Label } from '@/components/Atoms/ui/label';
import { Input } from '@/components/Atoms/ui/input';
import { useEffect, useState } from 'react';
import Image from 'next/legacy/image';
import { uploadImage } from '@/utils/lib/apis/post';

export function InputFile({ modifyImgUrl }: { modifyImgUrl?: string }) {
  const [thumbnailImgUrl, setThunbailImgUrl] = useState('');
  useEffect(() => {
    setThunbailImgUrl(modifyImgUrl ?? '');
  }, [modifyImgUrl]);

  const handleChangeFile = async (e: any) => {
    e.preventDefault();
    let reader = new FileReader();

    if (e.target.files[0]) {
      reader.readAsDataURL(e.target.files[0]);
      const res = await uploadImage(e.target.files[0]);
      setThunbailImgUrl(res?.data.url);
    }
  };

  return (
    <div className="flex w-full gap-1.5 justify-center">
      <Label htmlFor="picture" className="cursor-pointer">
        {thumbnailImgUrl ? (
          <div className="w-[600px] h-[400px]">
            <Image
              src={thumbnailImgUrl}
              width={600}
              height={400}
              alt="previewImg"
              className="object-cover"
            />
          </div>
        ) : (
          <div className="w-[600px] h-[400px] bg-slate-200 rounded-sm flex justify-center items-center">
            <p className="text-slate-500 text-base">{'썸네일 이미지 👆'}</p>
          </div>
        )}
      </Label>
      <Input
        id="picture"
        type="file"
        onChange={handleChangeFile}
        className="hidden"
        accept="image/*"
      />
      <input type="hidden" name="thumbnailImgUrl" value={thumbnailImgUrl} />
    </div>
  );
}
