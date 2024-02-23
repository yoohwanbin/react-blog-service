'use client';

import { CoverImgType, HomeTitleType } from '@/types/databaseResponse';
import { DatabaseObjectResponse } from '@notionhq/client/build/src/api-endpoints';
import BlogItemCard from '@/components/Molecules/BlogItemCard';

interface Props {
  allBlogsData?: Array<DatabaseObjectResponse>;
}

const Home = ({ allBlogsData }: Props) => {
  return (
    <div className="gap-2 pt-24 pb-10 grid grid-cols-[repeat(auto-fill,minmax(400px,1fr))] justify-items-center">
      {allBlogsData?.map((blogItem) => {
        const itemTitleObject = blogItem.properties['Name'] as HomeTitleType;
        const thumnailImgUrlObject = blogItem.cover as CoverImgType;

        return (
          <BlogItemCard
            key={blogItem.id}
            blogId={blogItem.id}
            thumnailImgUrl={thumnailImgUrlObject?.external.url}
            itemTitle={itemTitleObject.title[0]['plain_text']}
            createTime={blogItem.created_time}
          />
        );
      })}
    </div>
  );
};

export default Home;
