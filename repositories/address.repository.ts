import addressModel from '../models/address.model';

class AddressRepository {
    async create(data: Object): Promise<Object>{
        return await addressModel.create(data);
    }
}

export default AddressRepository;