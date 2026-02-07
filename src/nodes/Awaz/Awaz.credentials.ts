import { ICredentialType } from 'n8n-workflow';

export class Awaz implements ICredentialType {
  name = 'awazApi';
  displayName = 'Awaz API';
  icon = 'file:awaz-credential.svg' as const;
  properties = [
    {
      displayName: 'API Key',
      name: 'apiKey',
      type: 'string' as const,
      required: true,
      default: '',
      typeOptions: {
        password: true,
      },
      description: 'Your Awaz API Key from https://app.awaz.ai/settings#integrations',
    },
  ];
}

export default Awaz;
