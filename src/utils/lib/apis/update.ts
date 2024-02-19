import { isNotionClientError } from '@notionhq/client';
import { notion } from '../notion';

export const updateBlog = async (pageId: string) => {
  //ex
  try {
    const response = await notion.pages.update({
      page_id: pageId,
      properties: {
        'In stock': {
          checkbox: true,
        },
      },
    });
  } catch (error: unknown) {
    if (isNotionClientError(error)) {
      throw new Error(error?.message);
    }
  }
};
