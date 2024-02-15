'use client';

import { getBlogs } from '@/app/action';
import { useQuery } from '@tanstack/react-query';

export default function Home() {
  const { data } = useQuery({ queryKey: ['blogs'], queryFn: getBlogs });

  return <></>;
}
