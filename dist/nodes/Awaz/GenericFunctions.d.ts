import { IExecuteFunctions } from 'n8n-workflow';
import { IDataObject } from 'n8n-workflow';
export declare function awazApiRequest(this: IExecuteFunctions, method: string, resource: string, body?: IDataObject, qs?: IDataObject): Promise<IDataObject | undefined>;
export declare function awazApiRequestAllItems(this: IExecuteFunctions, propertyName: string, method: string, resource: string, body?: IDataObject, qs?: IDataObject): Promise<IDataObject[]>;
//# sourceMappingURL=GenericFunctions.d.ts.map