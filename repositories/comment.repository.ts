import { log } from 'util';
import commentModel from '../models/comment.model';

interface Data {
 user: string,
 video_id: string
};

class CommentRepository {
    async create(data: Object): Promise<any> {
        return await commentModel.create(data);
    }
    async find(data: Object): Promise<any> {
        return await commentModel.find(data)
                                .populate('user', 'image_url username name')
                                .populate({
                                    path: 'isLiked',
                                    match: { type: 'comment'}
                                  })
                                 .populate({
                                    path: 'likes',
                                    match: { type: 'comment' }
                                 })
                                .populate({
                                    path: 'commentReplys',
                                    populate: [
                                        {
                                            path: 'user',
                                            model: 'User'
                                        },
                                        {
                                            path: 'likes',
                                            model: 'Likes'
                                        },
                                        {
                                            path: 'isLiked',
                                            model: 'Likes'
                                        }
                                    ]
                                });


    }

    async findByIdAndUpdate(find: Object, update: Object, option: Object): Promise<any> {
        return await commentModel.findByIdAndUpdate(find, option, update);
    }

    async delete(data: Object): Promise<any> {
        return await commentModel.deleteOne(data);
    }

    
}

export default CommentRepository;