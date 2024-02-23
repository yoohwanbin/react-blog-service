import { formatDate } from '@/utils/formatDate';
import Image from 'next/legacy/image';
import Link from 'next/link';
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/Atoms/ui/card';

interface Props {
  blogId: string;
  thumnailImgUrl?: string;
  itemTitle: string;
  createTime: string;
}

const BlogItemCard = ({
  blogId,
  thumnailImgUrl,
  itemTitle,
  createTime,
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
              className="object-cover"
              priority
            />
          ) : (
            <div className="w-[400px] h-[266px]" />
          )}
          <CardHeader>
            <CardTitle>{itemTitle}</CardTitle>
            <CardDescription>{formatDate(createTime)}</CardDescription>
          </CardHeader>
        </Card>
      </Link>
    </>
  );
};

export default BlogItemCard;
