const chatHistories = new Map(); // ใช้ Map เพื่อเก็บแยกตาม session/user

  interface Data {
    message: string;
  }

interface Product {
    _id: string;
    product_memo: string;
    product_price: number;
  }

interface StoreData {
  products: Product[];
  name?: string;
}


class ReplyChat {
  private chatbotService: any;
  private orderUseCase: any;
  private manyProductService: any;

    constructor (chatbotService: any, orderUseCase: any, manyProductService: any){
        this.chatbotService = chatbotService;
        this.orderUseCase = orderUseCase;
        this.manyProductService = manyProductService;
    }

    async replychat (data: Data){
      const user_id = "682c89fdd64a196c292e19b5";
      const model: string = 'gemma3';
      let replychat, assistantReply;
      let storeData: Product[];

        try{
         let products: Product[] = await this.manyProductService.get(user_id);

         storeData = products.map(p => ({
            _id: p._id.toString(),
            product_memo: p.product_memo,
            product_price: p.product_price
          }));

        }catch(error: unknown){
          if(typeof error == 'string'){
            throw new Error(error);
          }else{
            throw error;
          }
          
        }
        const userMessage: string = typeof data.message === 'string' ? data.message : '';
        // const sessionId = req.body.sessionId || 'default'; // ระบุ sessionId เพื่อรองรับหลายผู้ใช้
        const sessionId = 1; 


        if (!chatHistories.has(sessionId)) {
          chatHistories.set(sessionId, []);
        }

        const chatHistory = chatHistories.get(sessionId);

        let systemPrompt = '';
        const fullStoreData: StoreData = {
          products: storeData
        };

        systemPrompt += await productPrompt(fullStoreData);
        const messages = [
          { role: 'system', content: systemPrompt },
          ...chatHistory,
          { role: 'user', content: userMessage }
        ];
        
        switch (model) {
            case 'openi':
               replychat = await this.chatbotService.replyChatBot(messages);
               assistantReply = replychat.completion.choices[0].message.content;
              
              break;
            case 'gemma3':
             replychat = await this.chatbotService.gemmaChatbot(messages);
             assistantReply = replychat.response.data.response;
            
            break;
        
          default:
            break;
        }



          // บันทึกประวัติและจำกัดให้มีแค่ 10 คู่สนทนาล่าสุด
          chatHistory.push({ role: 'user', content: userMessage });
          chatHistory.push({ role: 'assistant', content: assistantReply });

          if (chatHistory.length > 20) {
            chatHistory.splice(0, chatHistory.length - 20); // ลบแชทเก่าออก
          }

          const cleanMessage =  await cleanJsonCodeBlock(assistantReply);
          const convertjson = await convert(cleanMessage);
          if(!convertjson){
            return { reply: cleanMessage, response:[], chatHistory }

          }

          // switch (convertjson.response.action) {
          //   case 'create_order':
          //     try{
          //       const datacreateorder = { 
          //         "user_id": user_id,
          //         "cus_platform_id": 'cus1',
          //          "product_lists": convertjson.response.product_lists
          //         };
          //       const createorder = await this.orderUseCase.create(datacreateorder);
          //     }catch(error: any){
          //       if(typeof error == 'string'){
          //         throw new Error(error);
          //       }else{
          //         throw error;
          //       }
          //     }
          //     break;

          //   case 'cancel_order':
          //     try{
          //       const datacancelorder = { 
          //         "user_id": user_id, 
          //         "cus_platform_id": 'cus1',
          //         "product_lists": convertjson.response.product_lists,
          //         "cancel_qty": convertjson.response.product_lists[0].product_qty,
          //         "product_id": convertjson.response.product_lists[0].product_id
          //       };
          //       const cancelorder = await this.orderUseCase.cancel(datacancelorder);
          //     }catch(error: any){
          //       if(typeof error == 'string'){
          //         throw new Error(error);
          //       }else{
          //         throw error;
          //       }
          //     }
          //     break;
          
          //   default:
          //     break;
          // }
        
        const response = { reply: convertjson.reply, response: convertjson.response || [], chatHistory }
        return response;
    }
}

async function convert(message: string): Promise<any> {
    // 1. ใช้ RegExp หา JSON ที่อยู่ใน { ... }
    const jsonMatch = message.match(/\{[\s\S]*\}/); // [\s\S] รองรับหลายบรรทัด

    if (jsonMatch) {
      try {
        // 2. แปลง string JSON เป็น object
        const jsonObj = JSON.parse(jsonMatch[0]);

        // 3. แยก reply กับ response เป็น array ของ object
        const result = { reply: jsonObj.reply, response: jsonObj.response };
          
    

        return result;
      } catch (e: any) {
        console.error("❌ แปลง JSON ไม่สำเร็จ:", e.message);
      }
    } else {
      console.log("❌ ไม่พบข้อมูลในรูปแบบ JSON");
      return false;
    }

}

async function cleanJsonCodeBlock(input: string): Promise<string> {
  return input.replace(/```json|```/g, '').trim();
}


async function productPrompt(storeData: StoreData): Promise<string>{
  return `คุณเป็นแชทบอทร้านค้าออนไลน์
    ใช้ข้อมูลต่อไปนี้เพื่อตอบคำถามลูกค้า:

    รายละเอียดสินค้า:
    ${storeData.products.map(p => `- ${p.product_memo} ราคา ${p.product_price} บาท`).join('\n')}:`;

    const productPrompt = `
    คุณเป็นแชทบอทร้านค้าออนไลน์
    ใช้ข้อมูลต่อไปนี้เพื่อตอบคำถามลูกค้า:

    รายละเอียดสินค้า:
    ${storeData.products.map(p => `- ${p.product_memo} ราคา ${p.product_price} บาท`).join('\n')}

    **กติกา:**
      1. ให้ตอบกลับเป็น object ที่มี 2 ส่วน:
        - "reply": ข้อความสำหรับลูกค้า (ภาษาไทย)
        - "response": ข้อมูลออเดอร์ในรูปแบบ object เฉพาะตอนที่ลูกค้ามีแนวโน้มว่าจะสั่งจริง เพื่อให้ระบบสามารถนำไปใช้งานต่อ

      **โครงสร้าง response ตัวอย่าง:**
      {
        "reply": "ขอบคุณค่ะ รับออเดอร์เสื้อยืดสีดำ ไซต์ L จำนวน 2 ตัว และเสื้อโปโลสีขาว ไซต์ M จำนวน 1 ตัวแล้วค่ะ",
        "response": {
          "action": "create_order",
          "product_lists": [
            {
              "product_id": ได้จาก _id ของ ${storeData.products},
              "product_qty": 2
            }
          ],
          "note": ""
        }
      }

    ห้ามแต่งข้อมูลขึ้นมาเอง ตอบให้กระชับและสุภาพ และต้องจบด้วยประโยคคำถามเสมอ
    `;

    return productPrompt;
}

export default ReplyChat;