'use client';

import { useState } from 'react';
import { Input } from '@/components/Atoms/ui/input';
import dynamic from 'next/dynamic';
import SubmitBtn from '@/components/Atoms/SubmitBtn';
import { createBlog } from '@/utils/lib/apis/form';

const QuillEditor = dynamic(() => import('@/components/Atoms/QuillEditor'), {
  ssr: false,
});

const Create = () => {
  const [contents, setContents] = useState('');
  const [title, setTitle] = useState('');

  return (
    <div className="flex flex-col items-center justify-end w-screen">
      <form action={createBlog}>
        <Input
          value={title}
          name="title"
          onChange={({ target }) => setTitle(target.value)}
          placeholder="제목을 입력하세요."
          className="w-[650px] h-[60px] text-lg"
          required
        />
        <input
          type="text"
          value={contents}
          name="content"
          readOnly
          className="hidden"
        />
        <QuillEditor value={contents} setValue={setContents} />
        <SubmitBtn />
      </form>
    </div>
  );
};

export default Create;
