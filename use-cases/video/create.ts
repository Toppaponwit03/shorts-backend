
class CreateVideo {
    private videoRepository: any;
    constructor( videoRepository: any ){
        this.videoRepository = videoRepository;
    }

    async create(data: Object): Promise<Object>{
        return await this.videoRepository.create(data);
    }
}

export default CreateVideo;