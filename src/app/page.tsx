import Home from '@/components/Organisms/Home';
import { getAllBlogs } from '@/utils/lib/apis/get';

export default async function HomePage() {
  const allBlogsData = await getAllBlogs();

  return <Home allBlogsData={allBlogsData} />;
}
