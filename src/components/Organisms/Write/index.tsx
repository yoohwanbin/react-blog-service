'use client';

import { useEffect, useState } from 'react';
import { Input } from '@/components/Atoms/ui/input';
import dynamic from 'next/dynamic';
import SubmitBtn from '@/components/Atoms/SubmitBtn';
import { createBlog, updateBlog } from '@/utils/lib/apis/form';
import { InputFile } from '@/components/Atoms/InputFile';
import { Skeleton } from '@/components/Atoms/ui/skeleton';
import { useSearchParams } from 'next/navigation';
import { getDetailBlog } from '@/utils/lib/apis/get';
import { CoverImgType, DetailPageTitleType } from '@/types/databaseResponse';
import { useFormState } from 'react-dom';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';

const QuillEditor = dynamic(() => import('@/components/Atoms/QuillEditor'), {
  ssr: false,
  loading: () => <Skeleton className="w-[1000px] h-[600px] my-11" />,
});

const DateText = dynamic(() => import('@/components/Atoms/DateText'), {
  ssr: false,
});

const Write = () => {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [modifyImgUrl, setModifyUrl] = useState('');
  const [contents, setContents] = useState('');
  const [title, setTitle] = useState('');
  const pageId = searchParams.get('id');
  const isModify = searchParams.has('id');
  const [formState, formAction] = useFormState(
    isModify ? updateBlog.bind(null, pageId ?? '') : createBlog,
    { state: 'init', message: '' }
  );

  useEffect(() => {
    if (formState.state === 'success') {
      toast.success(formState.message);
      isModify ? router.replace(`/detail/${pageId}`) : router.push(`/`);
    } else if (formState.state === 'error') {
      toast.error(formState.message);
    }
  }, [formState]);

  useEffect(() => {
    const getModifyData = async () => {
      const detailPageData = await getDetailBlog(pageId ?? '');
      const titleObject = detailPageData?.pageData.properties[
        'Name'
      ] as DetailPageTitleType;
      const thumnailImgUrlObject = detailPageData?.pageData
        .cover as CoverImgType;
      setModifyUrl(thumnailImgUrlObject?.external.url);
      setTitle(titleObject?.title[0]['plain_text']);
      setContents(detailPageData?.blockData?.parent ?? '');
    };

    if (isModify) {
      getModifyData();
    } else {
      setModifyUrl('');
      setTitle('');
      setContents('');
    }
  }, [pageId]);

  return (
    <form action={formAction} className="blog-create-form">
      <Input
        value={title}
        name="title"
        onChange={({ target }) => setTitle(target.value)}
        placeholder="제목을 입력하세요."
        className="blog-create-title"
      />
      <DateText />
      <InputFile modifyImgUrl={modifyImgUrl} />
      <input type="hidden" value={contents} name="content" />
      <QuillEditor value={contents} setValue={setContents} />
      <SubmitBtn />
    </form>
  );
};

export default Write;
