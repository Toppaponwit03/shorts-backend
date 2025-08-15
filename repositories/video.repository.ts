import videoModel from '../models/video.model';
import mongoose, { Types, Document, Schema, Model } from 'mongoose';

interface Data {
    _id: string,
    user_id: string,
    user: string,
    limit: number,
    page: number,
}

class VideoRepository {
    async create(data: Object): Promise<Object>{
        return await videoModel.create(data);
    }

    async deleteOne(data: Object): Promise<Object>{
        return await videoModel.deleteOne(data);
    }

    async find(data: Data): Promise<Object> {
        const { page, limit, ...setData } = data;
        return await videoModel.find(setData).skip(data.page).limit(data.limit).sort({ createdAt: -1 });
    }

    async findFavorite(data: Data ) {
        const { page, limit, ...setData } = data;
        return await videoModel.aggregate([
            {
                $lookup: {
                    from: 'bookmarks',            
                    localField: '_id',            
                    foreignField: 'video',   
                    as: 'bookmarks'
                }
            },
            {
                $match: {
                    bookmarks: { $elemMatch: { user: new mongoose.Types.ObjectId(data.user) } }
                }
            },
            {
                $sort: { createdAt: -1 }
            },
            {
                $limit: Number(data.limit)
            },
            {
                $skip: data.page || 0
            },

        ]);
    }


    async findliked(data: Data): Promise<Object> {
        const { page, limit, ...setData } = data;
        return await videoModel.aggregate([
            {
                $lookup: {
                    from: 'likes',            
                    localField: '_id',            
                    foreignField: 'video',   
                    as: 'likes'
                }
            },
            {
                $match: {
                    likes: {
                        $elemMatch: {
                        user: new mongoose.Types.ObjectId(data.user),
                        type: 'video'
                        }
                    }
                }

            },
            {
                $sort: { createdAt: -1 }
            },
            {
                $limit: Number(data.limit)
            },
            {
                $skip: data.page || 0
            },

        ]);
    }

    async findOne(data: Data): Promise<Object> {
        return await videoModel.find({user: data.user_id, _id: data._id});
    }

    async findWithPrevNext(id: string, currentUserId: string, tab: string) {
        // ดึงตัวปัจจุบัน
        const current = await videoModel
            .findById(id)
            .populate('user', 'image_url username name')
            .populate({
                path: 'likes',
                match: { type: 'video' }
            })
            .populate({
                path: 'comments',
                match: { type: 'video' }
            })
            .populate('bookmarks')
            .populate({
                path: 'isLiked',
                match: { user: currentUserId, type: 'video' }  
            })
            .populate({
                path: 'isBooked',
                match: { user: currentUserId, type: 'video' }  
            });

        if (!current) return null;

        // หาตัวก่อนหน้า (_id ที่น้อยกว่า)
        const prev = await videoModel
            .findOne({ _id: { $lt: current._id }, user: currentUserId })
            .sort({ _id: -1 })
            .select('_id');

        // หาตัวถัดไป (_id ที่มากกว่า)
        const next = await videoModel
            .findOne({ _id: { $gt: current._id }, user: currentUserId })
            .sort({ _id: 1 })
            .select('_id');

        return { prev, current, next };
    }


    

    async addlike(data: Object): Promise<any> {
        return await videoModel.findByIdAndUpdate(data);
    }
}

export default VideoRepository;