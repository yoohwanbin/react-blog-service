'use server';

import { notion } from '../notion';
import { revalidatePath } from 'next/cache';
import { InitialStateType } from '@/types/form';

export const createBlog = async (
  _preState: InitialStateType,
  formData: FormData
) => {
  const createTitle = formData.get('title') as string;
  const createContent = formData.get('content') as string;
  const thumbnailImgUrl = formData.get('thumbnailImgUrl') as string;

  if (!createTitle) {
    return {
      state: 'fail',
      message: '제목을 입력해주세요!',
    };
  }
  if (!thumbnailImgUrl) {
    return {
      state: 'fail',
      message: '썸네일 이미지를 업로드해주세요!',
    };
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

    revalidatePath('/');
    return {
      state: 'success',
      message: '블로그 생성했습니다!',
    };
  } catch (error: unknown) {
    return {
      state: 'fail',
      message: '블로그 생성에 실패했습니다',
    };
  }
};

export const updateBlog = async (
  pageId: string,
  _preState: InitialStateType,
  formData: FormData
) => {
  const updateTitle = formData.get('title') as string;
  const updateContent = formData.get('content') as string;
  const thumbnailImgUrl = formData.get('thumbnailImgUrl') as string;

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

    revalidatePath(`/detail/${pageId}`);
    return {
      state: 'success',
      message: '블로그 업데이트했습니다!',
    };
  } catch (error) {
    return {
      state: 'fail',
      message: '블로그 업데이트에 실패했습니다',
    };
  }
};
