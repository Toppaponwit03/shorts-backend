import Size from '../../entities/size.entity';

class createSize {
    private sizeRepository: any;
    constructor(sizeRepository: any){
        this.sizeRepository = sizeRepository;
    }

    async create(data: Size): Promise<Size> {
        const size = new Size(data);
        if(!size.isValid()) throw new Error(' Size is required ! ');

        const check_dupicate = await this.sizeRepository.findOne(data);
        if(check_dupicate) throw new Error(' Size is already ! ');
        
        return await this.sizeRepository.create(data);
    }
}

export default createSize;