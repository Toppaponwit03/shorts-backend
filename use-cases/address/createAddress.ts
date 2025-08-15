
class CreateAddress {
    private addressRepository: any;
    constructor( addressRepository: any ){
        this.addressRepository = addressRepository;
    }

    async createAddress(data: Object): Promise<Object>{
        return await this.addressRepository.create(data);
    }
}

export default CreateAddress;