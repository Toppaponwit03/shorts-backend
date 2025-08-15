import likeModel from '../models/like.model';

// interface Data {
//  user_id: string,
//  video_id: string
// };

class LikeRepository {
    async addlike(data: Object): Promise<any> {
        return await likeModel.create(data);
    }
    async find(data: Object): Promise<any> {
        return await likeModel.find(data);
    }

    async unlike(data: Object): Promise<any> {
        return await likeModel.deleteOne(data);
    }

    
}

export default LikeRepository;