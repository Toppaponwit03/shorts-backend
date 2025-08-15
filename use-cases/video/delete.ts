
class DeleteVideo {
    private videoRepository: any;
    constructor( videoRepository: any ){
        this.videoRepository = videoRepository;
    }

    async delete(data: Object): Promise<Object>{
        return await this.videoRepository.deleteOne(data);
    }
}
export default DeleteVideo;