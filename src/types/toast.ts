type successFailDataType = Record<string, responseDataType>;

type errorType = Record<number, string>;

type responseDataType = {
  state: 'error' | 'success';
  message: string;
};

export interface toastDataType {
  CREATE: {
    SUCCESS: responseDataType;
    ERROR: responseDataType;
    LACK: successFailDataType;
  };
  UPDATE: successFailDataType;
  DELETE: successFailDataType;
  UPLOADIMG: {
    SUCCESS: string;
    ERROR: errorType;
  };
}
