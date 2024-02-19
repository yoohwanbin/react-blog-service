import Detail from '@/components/Organisms/Detail';
import { getDetailBlog } from '@/utils/lib/apis/get';

interface Props {
  id: string;
}

const DetailPage = async ({ params: { id } }: { params: Props }) => {
  const detailPageData = await getDetailBlog(id);

  return <Detail detailPageData={detailPageData} />;
};

export default DetailPage;
