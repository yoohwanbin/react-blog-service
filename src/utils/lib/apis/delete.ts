'use server';

import { toastData } from '@/constants/toastData';
import { notion } from '../notion';
import { revalidatePath } from 'next/cache';

export const deleteBlog = async (pageId: string) => {
  let fetchState: 'SUCCESS' | 'ERROR' = 'SUCCESS';

  try {
    await notion.pages.update({
      page_id: pageId,
      archived: true,
    });
  } catch (error) {
    fetchState = 'ERROR';
  }

  revalidatePath('/');
  return toastData.DELETE[fetchState];
};
