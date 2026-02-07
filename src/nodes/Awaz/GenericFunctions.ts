import { IExecuteFunctions, IRequestOptions } from 'n8n-workflow';
import { IDataObject, NodeApiError } from 'n8n-workflow';

export async function awazApiRequest(
  this: IExecuteFunctions,
  method: string,
  resource: string,
  body: IDataObject = {},
  qs: IDataObject = {},
): Promise<IDataObject | undefined> {
  try {
    const credentials = await this.getCredentials('awazApi');

    const options: IRequestOptions = {
      method: method as any,
      url: `https://api.awaz.ai/v1${resource}`,
      headers: {
        'Authorization': `Bearer ${credentials.apiKey}`,
        'Content-Type': 'application/json',
      },
      qs,
      body,
      json: true,
    };

    const response = await this.helpers.request(options);
    return response;
  } catch (error) {
    throw new NodeApiError(this.getNode(), error as unknown as { message: string });
  }
}

export async function awazApiRequestAllItems(
  this: IExecuteFunctions,
  propertyName: string,
  method: string,
  resource: string,
  body: IDataObject = {},
  qs: IDataObject = {},
): Promise<IDataObject[]> {
  const returnData: IDataObject[] = [];

  let responseData: IDataObject | undefined;
  qs.limit = 100;
  qs.offset = 0;

  do {
    responseData = await awazApiRequest.call(this, method, resource, body, qs);
    if (responseData && responseData[propertyName]) {
      returnData.push(...(responseData[propertyName] as IDataObject[]));
    }
    qs.offset = (qs.offset as number) + qs.limit;
  } while (responseData && responseData[propertyName] && (responseData[propertyName] as IDataObject[]).length !== 0);

  return returnData;
}
