/* eslint-disable no-unused-vars */
// eslint-disable-next-line no-shadow
export enum AvailableLanguages {
  EN = 'en',
  PT = 'pt',
}

export const getVerifyEmailTemplate = (data: {
  verificationCode: string;
  expirationCode: Date;
  language?: AvailableLanguages;
}): string => {
  const { verificationCode, expirationCode } = data;

  const dictionaryTemplates = {
    en: `
    <!DOCTYPE html>
    <html lang="en">
    <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Email Verification</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            margin: 0;
            padding: 0;
            background-color: #f5f5f5;
        }
        .container {
            background-color: #ffffff;
            width: 100%;
            max-width: 600px;
            margin: 20px auto;
            padding: 20px;
            border-top: 10px solid #234791;
        }
        .header {
            background-color: #234791;
            color: #ffffff;
            padding: 10px;
            text-align: center;
        }
        .content {
            padding: 20px;
            text-align: center;
        }
        .footer {
            padding: 20px;
            text-align: center;
        }
        .logo {
            width: 150px;
            margin: 10px auto;
            display: block;
        }
    </style>
    </head>
    <body>
    <div class="container">
        <div class="header">
            <h1>⚡ Verify Your Email ⚡</h1>
        </div>
        <div class="content">
            <p>Here is your verification code:</p>
            <p><strong>${verificationCode}</strong></p>
            <p>It will expire on: ${expirationCode.toLocaleDateString('en-US', {
      hour: 'numeric',
      minute: 'numeric',
    })}</p>
        </div>
        <div class="footer">
            <img src="https://www.seekdiscomfort.com/cdn/shop/files/Seek_Discomfort_-_Lettered_Logo_Black.png" alt="Logo" class="logo">
        </div>
    </div>
    </body>
    </html>
  `,
    pt: `
    <div>
      <h1>Verifique o seu email</h1>
      <p>Aqui está seu código de verificação: <b>${verificationCode}</b></p>
      <p>Ele expirará em: ${expirationCode.toLocaleDateString('pt-BR', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    })}</p>`,
  };

  return dictionaryTemplates[AvailableLanguages.EN];
};
