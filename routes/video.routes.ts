import express from 'express';
import multer from 'multer';
import VideoController from '../controllers/video.controller';
import videoRepository from '../repositories/video.repository';
import likeRepository from '../repositories/like.repository';
import bookRepository from '../repositories/bookmark.repository';
import commentRepository from '../repositories/comment.repository';
import replyCommentRepository from '../repositories/CommentReply.repository';



import createVideoUseCase from '../use-cases/video/create';
import getVideoUseCase from '../use-cases/video/get';
import deleteVideoUseCase from '../use-cases/video/delete';
import extensionVideotUseCase from '../use-cases/video/extension';


const router = express.Router();

const videoRepo = new videoRepository();
const likeRepo = new likeRepository();
const bookRepo = new bookRepository();
const commentRepo = new commentRepository();
const replyCommentRepo = new replyCommentRepository();

const videoUseCase = new createVideoUseCase(videoRepo);
const getvideoUseCase = new getVideoUseCase(videoRepo);
const deletevideoUseCase = new deleteVideoUseCase(videoRepo);

const extensionvideotUseCase = new extensionVideotUseCase(likeRepo, bookRepo, commentRepo, replyCommentRepo);

const videoController = new VideoController(
    videoUseCase,
    getvideoUseCase,
    deletevideoUseCase,
    extensionvideotUseCase
);

// กำหนด storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/'); // โฟลเดอร์ที่จะเก็บไฟล์ (ต้องมีอยู่จริง)
  },
  filename: (req, file, cb) => {
    const uniqueName = `${Date.now()}-${file.originalname}`;
    cb(null, uniqueName);
  },
});

// สร้าง middleware
const upload = multer({ storage });


// router.post('/', upload.single('video'), videoController.uploadVideo);
router.post('/', upload.array('video', 5), videoController.uploadVideo);


router.get('/', videoController.getVideo);
router.get('/user/:user_id/video',videoController.getVideoByUser);
router.get('/user/:user_id/favorites',videoController.getFavoritesVideoByUser);
router.get('/user/:user_id/liked',videoController.getLikedVideoByUser);



// router.delete('/:video_id', videoController.getVideo);
router.get('/user/:user_id/post/:post_id', videoController.getFirstVideo);

router.post('/:video_id/like', videoController.likeVideo);
// router.get('/:video_id/like', videoController.likeVideo); // ดูคนที่กดไลค์

router.post('/:video_id/bookmark', videoController.bookedVideo);


router.get('/:video_id/comment', videoController.getCommentVideo);        // see all comments
router.post('/:video_id/comment', videoController.addCommentVideo);       // create comment video
router.put('/comment/:comment_id', videoController.updateCommentVideo); 
router.delete('/comment/:comment_id', videoController.deleteCommentVideo);

router.post('/:video_id/comment/:comment_id', videoController.replyCommentVideo);       // reply comment video


export default router;




