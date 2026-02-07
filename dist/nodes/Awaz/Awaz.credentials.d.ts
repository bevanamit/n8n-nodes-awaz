import { ICredentialType } from 'n8n-workflow';
export declare class Awaz implements ICredentialType {
    name: string;
    displayName: string;
    icon: "file:awaz-credential.svg";
    properties: {
        displayName: string;
        name: string;
        type: "string";
        required: boolean;
        default: string;
        typeOptions: {
            password: boolean;
        };
        description: string;
    }[];
}
export default Awaz;
//# sourceMappingURL=Awaz.credentials.d.ts.map