class User {
    constructor(email, password){
        this.email = email;
        this.password = password
    }


    get email(){
        return this._email.toUpperCase()
    }
    set email(value){
         this._email = value
    }

    get password(){
        return `${this._password}sarvesh`
    }
    set password(value){
        this._password = value.toUpperCase()
    }
}

const Sarvesh = new User("Sarvesh@singh.ai","123")
console.log(Sarvesh.password);
console.log(Sarvesh.email);