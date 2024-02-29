'use server';

import { notion } from '../notion';
import { revalidatePath } from 'next/cache';
import { InitialStateType } from '@/types/form';
import { toastData } from '@/constants/toastData';

export const createBlog = async (
  _preState: InitialStateType,
  formData: FormData
) => {
  const createTitle = formData.get('title') as string;
  const createContent = formData.get('content') as string;
  const thumbnailImgUrl = formData.get('thumbnailImgUrl') as string;
  let fetchState: 'SUCCESS' | 'ERROR' = 'SUCCESS';

  if (!createTitle) {
    return toastData.CREATE.LACK.TITLE;
  }
  if (!thumbnailImgUrl) {
    return toastData.CREATE.LACK.IMAGE;
  }

  try {
    await notion.pages.create({
      parent: {
        type: 'database_id',
        database_id: process.env.NEXT_PUBLIC_NOTION_DATABASE_ID ?? '',
      },
      cover: {
        external: {
          url: thumbnailImgUrl,
        },
      },
      properties: {
        Name: {
          title: [
            {
              text: {
                content: createTitle,
              },
            },
          ],
        },
        Tags: {
          multi_select: [{ name: 'React' }],
        },
      },
      children: [
        {
          object: 'block',
          paragraph: {
            rich_text: [
              {
                text: {
                  content: createContent ?? '',
                },
              },
            ],
          },
        },
      ],
    });
  } catch (error) {
    fetchState = 'ERROR';
  }

  revalidatePath('/');
  return toastData.CREATE[fetchState];
};

export const updateBlog = async (
  pageId: string,
  _preState: InitialStateType,
  formData: FormData
) => {
  const updateTitle = formData.get('title') as string;
  const updateContent = formData.get('content') as string;
  const thumbnailImgUrl = formData.get('thumbnailImgUrl') as string;
  let fetchState: 'SUCCESS' | 'ERROR' = 'SUCCESS';

  try {
    const blockChildData = await notion.blocks.children.list({
      block_id: pageId,
    });
    const blockId = blockChildData.results[0].id;

    await notion.blocks.update({
      block_id: blockId,
      paragraph: {
        rich_text: [
          {
            text: {
              content: updateContent,
            },
          },
        ],
      },
    });

    await notion.pages.update({
      page_id: pageId,
      cover: {
        external: {
          url: thumbnailImgUrl,
        },
      },
      properties: {
        Name: {
          title: [
            {
              text: {
                content: updateTitle,
              },
            },
          ],
        },
      },
    });
  } catch (error) {
    fetchState = 'ERROR';
  }

  revalidatePath(`/detail/${pageId}`);
  return toastData.UPDATE[fetchState];
};
