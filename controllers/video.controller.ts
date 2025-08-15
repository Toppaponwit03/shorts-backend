import { Request, Response, NextFunction } from 'express';
import Video from '../models/video.model';

interface AuthUser {
  id: string;
  username: string;
  role: string;
  iat?: number;
  exp?: number;
}


class VideoController {

  private createVideotUseCase: any;
  private getVideotUseCase: any;
  private deleteVideotUseCase: any;
  private extensionVideotUseCase: any;



  constructor(
    createVideotUseCase: any,
    getVideotUseCase: any,
    deleteVideotUseCase: any,
    extensionVideotUseCase: any,
  ){
    this.createVideotUseCase = createVideotUseCase;
    this.getVideotUseCase = getVideotUseCase;
    this.deleteVideotUseCase = deleteVideotUseCase;
    this.extensionVideotUseCase = extensionVideotUseCase;

  }
    uploadVideoss = async (req: Request, res: Response, next: NextFunction): Promise<any> => {
        try {
            const web_app = process.env.WEB_APP;
            const API_VERSION = process.env.API_VERSION;
            const WEB_APP_API = process.env.WEB_APP_API;
            if (!req.user) return res.status(401).json({ message: 'Unauthorized' });
            const file = req.file;
            // console.log("request", req.body);
            
            console.log("file", file);
            if (!file) {
                return res.status(400).json({ message: 'No video file uploadedddd' });
            }

            

            const {
                title,
                description,
                visibility,
                tags,
                user_id = req.user.id,
                duration,
                location,
                audio_id,
                device_info,
                video_format,
                thumbnail_url,
                type
            } = req.body;

            const newVideo = {
                user_id,
                title,
                description,
                video_url: `${WEB_APP_API}/${API_VERSION}/uploads/${file.filename}`,
                thumbnail_url,
                duration,
                visibility,
                tags: tags?.split(',') || [],
                location,
                audio_id,
                device_info,
                video_format,
                type
            };
            console.log("newVideo", newVideo);
            
            const createVideo = await this.createVideotUseCase.create(newVideo)
            res.status(201).json({
                success: true,
                message: 'Video uploaded successfully',
                data: createVideo,
            });

        } catch (error) {
        console.error('Upload error:', error);
        next(error);

        }
    };

    uploadVideo = async (req: Request, res: Response, next: NextFunction): Promise<any> => {
    try {
        const API_VERSION = process.env.API_VERSION;
        const WEB_APP_API = process.env.WEB_APP_API;

        if (!req.user) return res.status(401).json({ message: 'Unauthorized' });

        const files = req.files as Express.Multer.File[];

        if (!files || files.length === 0) {
            return res.status(400).json({ message: 'No video files uploaded' });
        }

        console.log("files", files);
        
        const {
        title,
        description,
        visibility,
        tags,
        duration,
        location,
        audio_id,
        device_info,
        video_format,
        thumbnail_url,
        type
        } = req.body;

        const user_id = req.user.id;
        const tagsArray = tags?.split(',') || [];

        // สร้าง array ของ URL วิดีโอทั้งหมด
        const videoUrls = files.map(file => `${WEB_APP_API}/${API_VERSION}/uploads/${file.filename}`);

        // สร้าง newVideo โดย video_url เป็น array ของ URL
        const newVideo = {
            user: user_id,
            title,
            description,
            video_url: videoUrls, // <-- เป็น array ของ URL
            thumbnail_url,
            duration,
            visibility,
            tags: tagsArray,
            location,
            audio_id,
            device_info,
            video_format,
            type,
        };

        console.log("newVideo", newVideo);
        

        // สมมติ createVideotUseCase.create รองรับการรับ video_url เป็น array
        const createVideo = await this.createVideotUseCase.create(newVideo);

        res.status(201).json({
        success: true,
        message: 'Video(s) uploaded successfully',
        data: createVideo,
        });
    } catch (error) {
        console.error('Upload error:', error);
        next(error);
    }
    };

    deleteVideo = async (req: Request, res: Response, next: NextFunction): Promise<any> => {
        try {
            if (!req.user) return res.status(401).json({ message: 'Unauthorized' });
            const user_id: string = req.user.id;
            const { video_id, } = req.query;

            if (!user_id) return res.status(403).json({status: "error", message: "Unauthorized" });
            const data = { 
                user_id,
                video_id
            }
            const deleteVideo = await this.deleteVideotUseCase.delete(data);
            res.status(201).json({
                success: true,
                message: "success",
                data: deleteVideo
            });
        } catch( error) {
            next(error);
        }
    };

    getVideo = async (req: Request, res: Response, next: NextFunction): Promise<any> => {
        try{
            if (!req.user) return res.status(401).json({ message: 'Unauthorized' });
                
            const user_id: string = req.user.id;
            const { page, limit } = req.query;
            if (!user_id) return res.status(403).json({status: "error", message: "Unauthorized" });
            const data = { 
                // user_id,
                visibility: 'public',
                page, 
                limit 
            }

            const getVideo = await this.getVideotUseCase.get(data);

            res.status(201).json({
                success: true,
                message: 'get video successfully',
                data: getVideo,
            });

        } catch (error) {
            next(error);
        }
    };

    getFirstVideo = async (req: Request, res: Response, next: NextFunction): Promise<any> => {
        try{
            // if (!req.user) return res.status(401).json({ message: 'Unauthorized' });
            // const user_id: string = req.user.id;
            const { post_id, user_id } = req.params;  
            const { tab } = req.query;

              console.log("api tab", tab);
            const getVideo = await this.getVideotUseCase.findWithPrevNext(post_id, user_id, tab);

            res.status(201).json({
                success: true,
                message: 'get video successfully',
                data: getVideo,
            });

        } catch (error) {
            next(error);
        }
    };

    likeVideo = async (req: Request, res: Response, next: NextFunction): Promise<any> => {
        try{
            if (!req.user) return res.status(401).json({ message: 'Unauthorized' });
            const user_id: string = req.user.id;
            const { video_id } = req.params;
            const { comment, type } = req.body;

            if (!user_id) return res.status(403).json({status: "error", message: "Unauthorized" });
            if (!video_id) return res.status(400).json({status: "error", message: "video_id is required !" });

            const data = { 
                user: user_id,
                video: video_id,
                comment,
                type
            }
   
            const liked = await this.extensionVideotUseCase.addlike(data);
            res.status(201).json({
                success: true,
                message: "success",
                data: liked
            });
        } catch (error){
            next(error);
        }
    };

    bookedVideo = async (req: Request, res: Response, next: NextFunction): Promise<any> => {
        try{
            if (!req.user) return res.status(401).json({ message: 'Unauthorized' });
            const user_id: string = req.user.id;
            const { video_id } = req.params;
            const { type } = req.body;


            if (!user_id) return res.status(403).json({status: "error", message: "Unauthorized" });
            if (!video_id) return res.status(400).json({status: "error", message: "video_id is required !" });

            const data = { 
                user: user_id,
                video: video_id,
                type
            }

            console.log(data);
            

            const booked = await this.extensionVideotUseCase.bookmark(data);
            res.status(201).json({
                success: true,
                message: "success",
                data: booked
            });
        } catch (error){
            next(error);
        }
    };

    getCommentVideo  = async (req: Request, res: Response, next: NextFunction): Promise<any> => {
        try{
            if (!req.user) return res.status(401).json({ message: 'Unauthorized' });
            const user_id: string = req.user.id;
            const {video_id} = req.params;
            if (!user_id) return res.status(403).json({status: "error", message: "Unauthorized" });
            if (!video_id) return res.status(400).json({status: "error", message: "video_id is required !" });

            const data = { 
                video: video_id,
            }
            const comment = await this.extensionVideotUseCase.getComment(data);
            res.status(201).json({
                success: true,
                message: "success",
                data: comment
            });
        } catch (error){
            next(error);
        }
    };

    addCommentVideo  = async (req: Request, res: Response, next: NextFunction): Promise<any> => {
        try{
            if (!req.user) return res.status(401).json({ message: 'Unauthorized' });
           
            const user = req.user as AuthUser;
            const user_id = user.id; 
            const username= user.username;
            const {text} = req.body;
            const {video_id} = req.params;
            if (!user_id) return res.status(403).json({status: "error", message: "Unauthorized" });
            if (!video_id) return res.status(400).json({status: "error", message: "video_id is required !" });

            const data = { 
                user: user_id,
                username,
                video: video_id,
                text
            }
  
            const comment = await this.extensionVideotUseCase.addComment(data);
            res.status(201).json({
                success: true,
                message: "success",
                data: comment
            });
        } catch (error){
            next(error);
        }
    };

    updateCommentVideo  = async (req: Request, res: Response, next: NextFunction): Promise<any> => {
        try{
            if (!req.user) return res.status(401).json({ message: 'Unauthorized' });
            const user_id: string = req.user.id;
            const { text } = req.body;
            const { comment_id } = req.params;

            if (!user_id) return res.status(403).json({status: "error", message: "Unauthorized" });

            const data = { 
                _id: comment_id,
                user: user_id,
                text
            };

            console.log(data);
            
            const comment = await this.extensionVideotUseCase.updateComment(data);
            res.status(201).json({
                success: true,
                message: "success",
                data: comment
            });
        } catch (error){
            next(error);
        }
    };

    deleteCommentVideo  = async (req: Request, res: Response, next: NextFunction): Promise<any> => {
        try{
            if (!req.user) return res.status(401).json({ message: 'Unauthorized' });
            const user_id: string = req.user.id;
            const { comment_id } = req.params;
            if (!user_id) return res.status(403).json({status: "error", message: "Unauthorized" });


            const data = { 
                _id: comment_id,
                user: user_id,
            }
            const comment = await this.extensionVideotUseCase.deleteComment(data);
            res.status(201).json({
                success: true,
                message: "success",
                data: comment
            });
        } catch (error){
            next(error);
        }
    };

    getVideoByUser = async (req: Request, res: Response, next: NextFunction): Promise<any> => {
        try {
    
            const { page, limit } = req.query;
            const { user_id } = req.params;
            const data = { 
                user: user_id,
                visibility: 'public',
                page, 
                limit 
            }

            const getVideo = await this.getVideotUseCase.getVideoByUser(data);

            res.status(201).json({
                success: true,
                message: 'get video successfully',
                data: getVideo,
            });

        } catch (error){
            next(error);
        }
    };

    getFavoritesVideoByUser = async (req: Request, res: Response, next: NextFunction): Promise<any> => {
        try {
    
            const { page, limit } = req.query;
            const { user_id } = req.params;
            const data = { 
                user: user_id,
                visibility: 'public',
                page, 
                limit 
            }

            const getVideo = await this.getVideotUseCase.getFavotiesVideoByUser(data);

            res.status(201).json({
                success: true,
                message: 'get Favorites video successfully',
                data: getVideo,
            });

        } catch (error){
            next(error);
        }
    };

    getLikedVideoByUser = async (req: Request, res: Response, next: NextFunction): Promise<any> => {
        try {
    
            const { page, limit } = req.query;
            const { user_id } = req.params;
            const data = { 
                user: user_id,
                visibility: 'public',
                page, 
                limit 
            }

            const getVideo = await this.getVideotUseCase.getLikedVideoByUser(data);

            res.status(201).json({
                success: true,
                message: 'get Favorites video successfully',
                data: getVideo,
            });

        } catch (error){
            next(error);
        }
    };
    
    replyCommentVideo = async (req: Request, res: Response, next: NextFunction): Promise<any> => {
        try {
            if (!req.user) return res.status(401).json({ message: 'Unauthorized' });
           
            const user = req.user as AuthUser;
            const user_id = user.id; 
            const username= user.username;
            const {text} = req.body;
            const {video_id, comment_id} = req.params;
            if (!user_id) return res.status(403).json({status: "error", message: "Unauthorized" });
            if (!video_id) return res.status(400).json({status: "error", message: "video_id is required !" });

            const data = { 
                comment_root: comment_id,
                user: user_id,
                username,
                video: video_id,
                text
            }
            console.log(data);
            
            const replycomment = await this.extensionVideotUseCase.replyComment(data);
            res.status(201).json({
                success: true,
                message: "success",
                data: replycomment
            });

        } catch (error: any){
            next(error);
        }
    }

}

export default VideoController;
