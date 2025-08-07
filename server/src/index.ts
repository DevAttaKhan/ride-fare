import logger from 'jet-logger';

import { connectDB } from './config/db.config';
import server from './app';

/******************************************************************************
                                Constants
******************************************************************************/

/******************************************************************************
                                  Run
******************************************************************************/

// Start the server
server.listen(process.env.PORT, (err) => {
  if (!!err) {
    logger.err(err.message);
  } else {
    connectDB();
    logger.info('server started on port: ' + process.env.Port);
  }
});
