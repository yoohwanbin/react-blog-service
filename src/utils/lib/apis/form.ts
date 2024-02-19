'use server';

import { redirect } from 'next/navigation';
import { notion } from '../notion';
import { isNotionClientError } from '@notionhq/client';

export const createBlog = async (formData: FormData) => {
  const createTitle = formData.get('title') as string;
  const createContent = formData.get('content') as string;
  let response;

  try {
    response = await notion.pages.create({
      parent: {
        type: 'database_id',
        database_id: process.env.NEXT_PUBLIC_NOTION_DATABASE_ID ?? '',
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
                  content: createContent,
                },
              },
            ],
          },
        },
      ],
    });
  } catch (error: unknown) {
    if (isNotionClientError(error)) {
      throw new Error(error?.message);
    }
  }
  if (response) {
    redirect('/');
  }
};
