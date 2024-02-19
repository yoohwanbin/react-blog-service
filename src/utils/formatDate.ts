import moment from 'moment';

export const formatDate = (date?: string) => {
  return moment(date).format('YYYY년 MM월 DD일 HH시 mm분');
};
