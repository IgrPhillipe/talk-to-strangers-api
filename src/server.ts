import 'dotenv/config';

import './env';
import server from './app';
import './database';

server.listen(process.env.SERVER_PORT, () => {
  console.log(
    `🚀 Server running at http://localhost:${process.env.SERVER_PORT}`,
  );
});
