type Logtype = {
  log_type: string;
  date: Date;
  data: Object;
}

class LogCourier {
    log_type: string;
    date: Date;
    data: Object;
    constructor({ log_type, date, data }: Logtype){
        this.log_type = log_type;
        this.date = date;
        this.data = data;

    }
}

export default LogCourier;