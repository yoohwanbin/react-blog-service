import { notion } from '@/lib/notion';
import {
  DatabaseObjectResponse,
  PageObjectResponse,
} from '@notionhq/client/build/src/api-endpoints';

export const getBlogs = async () => {
  try {
    const blogList = await notion.databases.query({
      database_id: process.env.NEXT_PUBLIC_NOTION_DATABASE_ID ?? '',
    });
    return blogList.results as Array<DatabaseObjectResponse>;
  } catch (error: unknown) {
    if (error instanceof ReferenceError) {
      // console.log(error.message);
    }
  }
};

export const getDetailBlog = async (pageId: string) => {
  //ex
  try {
    const detailBlog = await notion.pages.retrieve({ page_id: pageId });
    return detailBlog as PageObjectResponse;
  } catch (error) {}
};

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
  } catch (error) {}
};

export const createBlog = async (title: string, contents: string) => {
  //ex
  try {
    const response = await notion.pages.create({
      cover: {
        type: 'external',
        external: {
          url: 'https://upload.wikimedia.org/wikipedia/commons/6/62/Tuscankale.jpg',
        },
      },
      parent: {
        type: 'database_id',
        database_id: 'd9824bdc-8445-4327-be8b-5b47500af6ce',
      },
      properties: {
        Name: {
          title: [
            {
              text: {
                content: 'Tuscan kale',
              },
            },
          ],
        },
        Description: {
          rich_text: [
            {
              text: {
                content: 'A dark green leafy vegetable',
              },
            },
          ],
        },
        'Food group': {
          select: {
            name: '🥬 Vegetable',
          },
        },
      },
      children: [
        {
          object: 'block',
          heading_2: {
            rich_text: [
              {
                text: {
                  content: 'Lacinato kale',
                },
              },
            ],
          },
        },
        {
          object: 'block',
          paragraph: {
            rich_text: [
              {
                text: {
                  content:
                    'Lacinato kale is a variety of kale with a long tradition in Italian cuisine, especially that of Tuscany. It is also known as Tuscan kale, Italian kale, dinosaur kale, kale, flat back kale, palm tree kale, or black Tuscan palm.',
                  link: {
                    url: 'https://en.wikipedia.org/wiki/Lacinato_kale',
                  },
                },
              },
            ],
            color: 'default',
          },
        },
      ],
    });
  } catch (error) {}
};
