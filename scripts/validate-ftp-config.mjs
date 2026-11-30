import { pathToFileURL } from 'node:url';

export function validateFtpConfig(env) {
  for (const key of ['FTP_SERVER', 'FTP_USERNAME', 'FTP_PASSWORD', 'FTP_SERVER_DIR']) {
    if (!env[key]?.trim()) throw new Error(`Configure ${key} antes da publicação.`);
  }
  const directory = env.FTP_SERVER_DIR;
  if (!directory.endsWith('/') || directory.includes('..') || /[\r\n\0]/.test(directory)) {
    throw new Error('A pasta de destino deve terminar em / e não conter caminhos de retorno.');
  }
  if (env.FTP_SERVER.includes('://')) {
    throw new Error('FTP_SERVER deve conter somente o host, sem protocolo.');
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    validateFtpConfig(process.env);
    console.log('Configuração presente; valores das credenciais não são exibidos.');
  } catch (error) {
    console.error(error instanceof Error ? error.message : 'Configuração inválida.');
    process.exitCode = 1;
  }
}