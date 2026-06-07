const multer = require('multer');

const storage = multer.memoryStorage(); // Store files in memory
const upload = multer({
     storage : storage,
     limits : {
         fileSize : 10* 1024 * 1024
     }
    
});

module.exports = upload;