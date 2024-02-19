import { Card, CardHeader } from '@/components/Atoms/ui/card';
import { formatDate } from '@/utils/formatDate';
import { DetailPageTitleType } from '@/types/databaseResponse';
import { PageObjectResponse } from '@notionhq/client/build/src/api-endpoints';
import { MdStringObject } from 'notion-to-md/build/types';

interface Props {
  detailPageData?: {
    pageData: PageObjectResponse;
    blockData: MdStringObject;
  };
}

const Detail = ({ detailPageData }: Props) => {
  const itemTitle = detailPageData?.pageData.properties[
    'Name'
  ] as DetailPageTitleType;

  return (
    <div className="w-screen flex flex-col items-center">
      <h1 className="mb-2">{itemTitle?.title[0]['plain_text']}</h1>
      <p className="text-sm">
        {formatDate(detailPageData?.pageData.created_time)}
      </p>
      <Card className="cursor-pointer w-[650px]">
        <CardHeader>
          <div
            dangerouslySetInnerHTML={{
              __html: detailPageData?.blockData?.parent ?? '',
            }}
          />
        </CardHeader>
      </Card>
    </div>
  );
};

export default Detail;
