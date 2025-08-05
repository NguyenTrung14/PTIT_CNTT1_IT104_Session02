const phoneBooks=[];

function addContact(name, phoneNumber, email){
    const contact={
        name: name,
        phone: phoneNumber,
        email: email,
    };
    phoneBooks.push(contact);
}

function displayContact(){
    console.log("Danh ba dien thoai: ");
    if(phoneBooks.length===0){
        console.log("Danh ba trong");
    }else{
        phoneBooks.forEach((contact,index)=>{
            console.log(`${index+1}. Ten: ${contact.name}, SDT: ${contact.phone}, Email: ${contact.email}`);
        })
    }
}