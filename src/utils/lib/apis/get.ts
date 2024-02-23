'use server';

import { notion } from '@/utils/lib/notion';
import { isNotionClientError } from '@notionhq/client';
import {
  DatabaseObjectResponse,
  PageObjectResponse,
} from '@notionhq/client/build/src/api-endpoints';
import { NotionToMarkdown } from 'notion-to-md';

export const getAllBlogs = async () => {
  try {
    const blogList = await notion.databases.query({
      database_id: process.env.NEXT_PUBLIC_NOTION_DATABASE_ID ?? '',
    });

    return blogList.results as Array<DatabaseObjectResponse>;
  } catch (error: unknown) {
    if (isNotionClientError(error)) {
      throw new Error(error?.message);
    }
  }
};

export const getDetailBlog = async (pageId: string) => {
  try {
    const pagePropertiesData = await notion.pages.retrieve({
      page_id: pageId,
    });

    const n2m = new NotionToMarkdown({ notionClient: notion });
    const mdblocks = await n2m.pageToMarkdown(pageId);
    const mdString = n2m.toMarkdownString(mdblocks);

    return {
      pageData: pagePropertiesData as PageObjectResponse,
      blockData: mdString,
    };
  } catch (error: unknown) {
    if (isNotionClientError(error)) {
      throw new Error(error?.message);
    }
  }
};
