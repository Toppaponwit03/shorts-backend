
import commentReplyModel from '../models/CommentReply.model';


class CommentRepository {
    async create(data: Object): Promise<any> {
        return await commentReplyModel.create(data);
    }
    async find(data: Object): Promise<any> {  
        return await commentReplyModel.find(data)
                                .populate('user', 'image_url username name')
                                .populate({
                                    path: 'isLiked',
                                    match: { type: 'comment_reply'}
                                  })
                                 .populate({
                                    path: 'likes',
                                    match: { type: 'comment_reply' }
                                 });
    }

    async findByIdAndUpdate(find: Object, update: Object, option: Object): Promise<any> {
        return await commentReplyModel.findByIdAndUpdate(find, option, update);
    }

    async delete(data: Object): Promise<any> {
        return await commentReplyModel.deleteOne(data);
    }

    
}

export default CommentRepository;