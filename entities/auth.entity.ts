type AuthParams = {
  username: string;
  password: string;
  role: string;
};

class Auth {
  username: string;
  password: string;
  role: string;

  constructor({ username, password, role }: AuthParams) {
    this.username = username;
    this.password = password;
    this.role = role;
  }

  isValidUsername(): boolean {
    // ตัวอย่างเช็คว่ามี username หรือไม่ (ไม่ว่าง)
    return this.username.trim().length > 0;
  }

  isValidPassword(): boolean {
    // ตัวอย่างเช็คว่ามี password หรือไม่ (ไม่ว่าง)
    return this.password.trim().length > 0;
  }

  isValidRole(): boolean {
    // ตัวอย่างเช็คว่ามี role หรือไม่ (ไม่ว่าง)
    return this.role.trim().length > 0;
  }
}

export default Auth;
