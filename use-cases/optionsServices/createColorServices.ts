
// const Color = require('../../entities/color.entity');
import Color from '../../entities/color.entity';

class colorService {
    private colorRepository: any;
    constructor(colorRepository: any){
        this.colorRepository = colorRepository;
    }

    async create(data: Color): Promise<Color>{
        const color = new Color(data);
        if(!color.isValid()) throw new Error(' Color is required ! ');

        const check_color = await this.colorRepository.findOne(data);
        if(check_color) throw new Error(' Color is Already ! ');

        return await this.colorRepository.create(data);
    }
}

export default colorService;