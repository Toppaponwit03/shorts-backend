
class GetVideo {
    private videoRepository: any;
    constructor( videoRepository: any ){
        this.videoRepository = videoRepository;
    }

    async get(data: Object): Promise<Object>{
        const videos = await this.videoRepository.find(data);
   
        const videosWithSummary = videos.map((video: any) => {
        const plainVideo = video.toObject(); 

        return {
            ...plainVideo,
            summary: {
                like_count: Math.floor(Math.random() * 100),
                comment_count: Math.floor(Math.random() * 30),
                book_count: Math.floor(Math.random() * 50),
                share_count: Math.floor(Math.random() * 30)
            }
        };
        });

        return {
            videos: videosWithSummary
        };
    }

    async findWithPrevNext(id: String, user_id: String, tab: String): Promise<Object>{
        const videos = await this.videoRepository.findWithPrevNext(id, user_id, tab);
        const plainVideo = videos.current.toObject(); 

        return {
            ...plainVideo,
            prev: videos.prev?._id?.toString() || null,
            next: videos.next?._id?.toString() || null,
            summary: {
                like_count: Math.floor(Math.random() * 100),
                comment_count: Math.floor(Math.random() * 30),
                book_count: Math.floor(Math.random() * 50),
                share_count: Math.floor(Math.random() * 30)
            }
        };
       
    }

    async getVideoByUser(data: Object): Promise<Object>{
        const videos = await this.videoRepository.find(data);
   
        const videosWithSummary = videos.map((video: any) => {
        const plainVideo = video.toObject(); // ลบ metadata ของ mongoose ออก

        return {
            ...plainVideo,
            summary: {
                like_count: Math.floor(Math.random() * 100),
                comment_count: Math.floor(Math.random() * 30),
                book_count: Math.floor(Math.random() * 50),
                share_count: Math.floor(Math.random() * 30)
            }
        };
        });

        return {
            videos: videosWithSummary
        };
    }

    async getFavotiesVideoByUser(data: Object): Promise<Object>{
        const videos = await this.videoRepository.findFavorite(data);
        console.log("videos", videos);
        
        const videosWithSummary = videos.map((video: any) => {
        // const plainVideo = video.toObject(); 

            return {
                ...video,
                summary: {
                    like_count: Math.floor(Math.random() * 100),
                    comment_count: Math.floor(Math.random() * 30),
                    book_count: Math.floor(Math.random() * 50),
                    share_count: Math.floor(Math.random() * 30)
                }
            };
        });

        return {
            videos: videosWithSummary
        };
    }

    async getLikedVideoByUser(data: Object): Promise<Object>{
        const videos = await this.videoRepository.findliked(data);
   
        const videosWithSummary = videos.map((video: any) => {
            return {
                ...video,
                summary: {
                    like_count: Math.floor(Math.random() * 100),
                    comment_count: Math.floor(Math.random() * 30),
                    book_count: Math.floor(Math.random() * 50),
                    share_count: Math.floor(Math.random() * 30)
                }
            };
        });

        return {
            videos: videosWithSummary
        };
    }
}

export default GetVideo;