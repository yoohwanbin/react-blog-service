import {
  DatabaseObjectResponse,
  PageObjectResponse,
} from '@notionhq/client/build/src/api-endpoints';

export type HomeTitleType = Extract<
  DatabaseObjectResponse['properties'][string],
  { type: 'title' }
>;

export type DetailPageTitleType = Extract<
  PageObjectResponse['properties'][string],
  { type: 'title' }
>;

export type CoverImgType = Extract<
  PageObjectResponse['cover'],
  { type: 'external' }
>;
