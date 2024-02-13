'use client';
import { useEffect, useState } from 'react';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { createBlog } from '@/app/action';

const Create = () => {
  const [contents, setContents] = useState('');
  const [title, setTitle] = useState('');

  const handleClick = async () => {
    await createBlog(title, contents);
    // console.log('button clicked');
  };

  useEffect(() => {
    // console.log(contents);
  }, [contents]);

  return (
    <div className="w-[100vw] h-[100vh] flex flex-col items-center gap-[5%] justify-end">
      <Input
        value={title}
        onChange={({ target }) => setTitle(target.value)}
        placeholder="제목을 입력하세요."
        className="w-[50%] h-[7%] text-lg"
      />
      <ReactQuill
        theme="snow"
        modules={modules}
        formats={formats}
        value={contents}
        onChange={setContents}
        className="h-[70%] w-[50%]"
      />
      <Button
        onClick={handleClick}
        variant="outline"
        className="h-[5%] w-[50%]  hover:bg-purple-800 hover:text-gray-100"
      >
        Submit
      </Button>
    </div>
  );
};

const modules = {
  toolbar: [
    [{ header: '1' }, { header: '2' }],
    [{ size: [] }],
    ['bold', 'italic', 'underline', 'strike', 'blockquote'],
    [
      { list: 'ordered' },
      { list: 'bullet' },
      { indent: '-1' },
      { indent: '+1' },
    ],
    ['link', 'image', 'video'],
    ['clean'],
  ],
  clipboard: {
    matchVisual: false,
  },
};

const formats = [
  'header',
  'size',
  'bold',
  'italic',
  'underline',
  'strike',
  'blockquote',
  'list',
  'bullet',
  'indent',
  'link',
  'image',
  'video',
];

export default Create;
