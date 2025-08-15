import bookmarkModel from '../models/bookmark.model';

// interface Data {
//  user_id: string,
//  video_id: string
// };

class BookmarkRepository {
    async addbook(data: Object): Promise<any> {
        return await bookmarkModel.create(data);
    }
    async find(data: Object): Promise<any> {
        return await bookmarkModel.find(data);
    }

    async unbook(data: Object): Promise<any> {
        return await bookmarkModel.deleteOne(data);
    }

    
}

export default BookmarkRepository;