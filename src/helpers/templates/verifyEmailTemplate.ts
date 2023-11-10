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
    <div>
      <h1>Verify Your Email</h1>
      <p>Click on the link to verify your email: <a href=https://talk-front.revelatio.studio/verify/${verificationCode}></a></p>
      <p>It will expire at: ${expirationCode.toLocaleDateString('en-US', {
        hour: 'numeric',
        minute: 'numeric',
      })}</p>
    </div>
  `,
    pt: `
    <div>
      <h1>Verifique o seu email</h1>
      <p>Aqui está seu código de verificação: <b>${verificationCode}</b></p>
      <p>Clique no link para verificar o seu email: <a href=https://talk-front.revelatio.studio/verify/${verificationCode}></a></p>
      <p>Ele expirará em: ${expirationCode.toLocaleDateString('pt-BR', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
      })}</p>`,
  };

  return dictionaryTemplates[data.language || AvailableLanguages.EN];
};
