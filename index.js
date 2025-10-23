import express from 'express';
import postModule from './postModule.js';


const app = express();
app.use(express.json());

// Mount the post module at /posts route
app.use('/api/posts', postModule);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
