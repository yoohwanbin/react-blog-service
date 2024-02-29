'use client';

import { Card, CardHeader } from '@/components/Atoms/ui/card';
import { formatDate } from '@/utils/formatDate';
import { CoverImgType, DetailPageTitleType } from '@/types/databaseResponse';
import { PageObjectResponse } from '@notionhq/client/build/src/api-endpoints';
import { MdStringObject } from 'notion-to-md/build/types';
import Image from 'next/legacy/image';
import Link from 'next/link';
import { deleteBlog } from '@/utils/lib/apis/delete';
import { toast } from 'sonner';
import { useRouter } from 'next/navigation';

interface Props {
  detailPageData?: {
    pageData: PageObjectResponse;
    blockData: MdStringObject;
  };
}

const Detail = ({ detailPageData }: Props) => {
  const router = useRouter();
  const titleObject = detailPageData?.pageData.properties[
    'Name'
  ] as DetailPageTitleType;
  const thumnailImgUrlObject = detailPageData?.pageData.cover as CoverImgType;
  const pageId = detailPageData?.pageData.id ?? '';

  const handleDeleteBtnClick = async () => {
    const { state, message } = await deleteBlog(pageId);
    if (state === 'success') router.replace('/');
    toast[state](message);
  };

  return (
    <div className="blog-create-form">
      <h1 className="blog-create-title">
        {titleObject?.title[0]['plain_text']}
      </h1>
      <div className="flex justify-center w-[1000px] mb-2 gap-5 items-center">
        <span className="text-sm">
          {formatDate(detailPageData?.pageData.last_edited_time)}
        </span>
        <div className="flex gap-2 items-center">
          <Link href={`/write?id=${pageId}`} passHref>
            <span
              className={'font-bold m-0 cursor-pointer text-sm text-blue-600'}
            >
              수정하기
            </span>
          </Link>
          <span
            className={'font-bold m-0 cursor-pointer text-sm text-red-600'}
            onClick={handleDeleteBtnClick}
          >
            삭제하기
          </span>
        </div>
      </div>
      {thumnailImgUrlObject && (
        <Image
          src={thumnailImgUrlObject.external.url}
          width={600}
          height={400}
          alt="previewImg"
          className="object-cover"
        />
      )}
      <Card className="cursor-pointer w-[1000px] border-none ">
        <CardHeader>
          <div
            dangerouslySetInnerHTML={{
              __html: detailPageData?.blockData?.parent ?? '',
            }}
            className="py-10"
          />
        </CardHeader>
      </Card>
    </div>
  );
};

export default Detail;
