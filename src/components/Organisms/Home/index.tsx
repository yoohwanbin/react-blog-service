'use client';

import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/Atoms/ui/card';
import { formatDate } from '@/utils/formatDate';
import Link from 'next/link';
import { HomeTitleType } from '@/types/databaseResponse';
import { DatabaseObjectResponse } from '@notionhq/client/build/src/api-endpoints';

interface Props {
  allBlogsData?: Array<DatabaseObjectResponse>;
}

const Home = ({ allBlogsData }: Props) => {
  return (
    <div className="flex flex-col items-center gap-4">
      {allBlogsData?.map((blogItem) => {
        const ItemTitle = blogItem.properties['Name'] as HomeTitleType;
        return (
          <Link
            href={`/detail/${blogItem.id}`}
            legacyBehavior
            passHref
            key={blogItem.id}
          >
            <Card className="cursor-pointer w-[650px] shadow-md">
              <CardHeader>
                <CardTitle>{ItemTitle.title[0]['plain_text']}</CardTitle>
                <CardDescription>
                  {formatDate(blogItem.created_time)}
                </CardDescription>
              </CardHeader>
            </Card>
          </Link>
        );
      })}
    </div>
  );
};

export default Home;
