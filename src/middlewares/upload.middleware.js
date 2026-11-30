import multer from "multer";

const upload = multer({
    storage:multer.memoryStorage(),
    limits:{
        lifeSize:5*1024*1024,
        files:1
    },
    fileFilter(req,file,cb){
        if(!file.mimetype.startsWith("image/")){
             cb(new Error("Only image  files are allowes!"))
             return;
        }
           cb(null,true)
    }
})
export default upload