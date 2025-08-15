import commentEntity from '../../entities/comment.entity';


class ExtensionVideo {
    private LikeRepository: any;
    private BookmarkRepository: any;
    private CommentRepository: any;
    private CommentReplyRepository: any;



    constructor( LikeRepository: any, BookmarkRepository: any, CommentRepository: any, CommentReplyRepository: any ){
        this.LikeRepository = LikeRepository;
        this.BookmarkRepository = BookmarkRepository;
        this.CommentRepository = CommentRepository;
        this.CommentReplyRepository = CommentReplyRepository;

    }

    async addlike(data: object): Promise<Object>{
        let checkLike = await this.LikeRepository.find(data);
     
        if(checkLike && checkLike.length > 0){
            return await this.LikeRepository.unlike(data);
        }
        return await this.LikeRepository.addlike(data);
    }
    async bookmark(data: Object): Promise<Object>{
        let checkbook = await this.BookmarkRepository.find(data);

        
        if(checkbook && checkbook.length > 0){
            return await this.BookmarkRepository.unbook(data);
        }
        return await this.BookmarkRepository.addbook(data);
    }

    async getComment(data: Object): Promise<Object>{
        return await this.CommentRepository.find(data);
    }

    async addComment(data: Object): Promise<Object>{
        return await this.CommentRepository.create(data);
    }

    async updateComment(data: commentEntity): Promise<Object>{
        const find = { _id: data. _id };
        const update = {
            $set : {
                text: data.text
            }
        };
        const option = {
            new: true,
            upsert: false
        };
        return await this.CommentRepository.findByIdAndUpdate(find, option, update);
    }

    async deleteComment(data: Object): Promise<Object>{
        return await this.CommentRepository.delete(data);
    }

    async replyComment(data: Object): Promise<Object>{
        return await this.CommentReplyRepository.create(data);
    }
}

export default ExtensionVideo;