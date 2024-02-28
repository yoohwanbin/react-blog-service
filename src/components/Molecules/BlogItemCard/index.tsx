import Image from 'next/legacy/image';
import Link from 'next/link';
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/Atoms/ui/card';
import dynamic from 'next/dynamic';

const DateText = dynamic(() => import('@/components/Atoms/DateText'), {
  ssr: false,
});

interface Props {
  blogId: string;
  thumnailImgUrl?: string;
  itemTitle: string;
  lastEditedTime: string;
}

const BlogItemCard = ({
  blogId,
  thumnailImgUrl,
  itemTitle,
  lastEditedTime,
}: Props) => {
  return (
    <>
      <Link href={`/detail/${blogId}`} legacyBehavior passHref>
        <Card className="cursor-pointer w-[400px] shadow-md flex justify-center flex-col">
          {thumnailImgUrl ? (
            <Image
              src={thumnailImgUrl}
              width={400}
              height={266}
              alt="previewImg"
              className="object-cover rounded-t-lg"
              priority
            />
          ) : (
            <div className="w-[400px] h-[266px]" />
          )}
          <CardHeader>
            <CardTitle className="text-ellipsis overflow-hidden whitespace-nowrap">
              {itemTitle}
            </CardTitle>
            <CardDescription>
              <DateText customDate={lastEditedTime} />
            </CardDescription>
          </CardHeader>
        </Card>
      </Link>
    </>
  );
};

export default BlogItemCard;
