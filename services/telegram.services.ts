import axios from "axios";

class Telegram {
    async sendMessage(telegeam_token: string, telegram_chat_id: string, text: string): Promise<void>{
        try {
            const res = await axios.post(`https://api.telegram.org/bot${telegeam_token}/sendMessage`, {
                chat_id: telegram_chat_id,
                text: text,
            });
            return res.data;
        } catch (err) {
            throw err;
        }
    }
}

export default Telegram;