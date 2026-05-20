
let DATA = "secret information";
class user{
    constructor(name,email){
this.name= name;
this.email= email;
    }
    viewdata(){
        console.log(" data = ",DATA);
    }
}
class admin extends user{
    constructor(name,email){
        super(name,email);
    }
    editdata(){
        DATA= "some new value";
    }
}
let student1 = new user("ritika","ritika@example.com");
let student2 = new user("ritik","ritik@example.com");
let admin = new admin("ritika","ritika@example.com");
let teacher1 = new user("ritika","ritika@example.com");
student1.viewdata();