const firebaseConfig = {
  apiKey: "AIzaSyAONwJtlEIBoh5bB6PCJIfZr87IiLZ5ln0",
  authDomain: "trial3-b7615.firebaseapp.com",
  projectId: "trial3-b7615",
  storageBucket: "trial3-b7615.firebasestorage.app",
  messagingSenderId: "940779044587",
  appId: "1:940779044587:web:ad4c0d500e0154768188ae",
  measurementId: "G-2Z5S8B4SBT"
};
firebase.initializeApp(firebaseConfig);
const auth = firebase.auth()
const database = firebase.database()


function registor(){
let email= document.getElementById("email").value
let password = document.getElementById("pass").value
if(validate_email(email)==false || validate_password(pass)==false){
    alert("Email or Password is wrong or sign up first")
    return
}
    auth.createUserWithEmailAndPassword(email,password)
    .then(function(){
          var user = auth.currentUser
        var database_ref = database.ref()
        var user_data ={

            email:email,
            password:password,

            last_login : Date.now()   
    }
    database_ref.child('users/'+user.uid).update(user_data)
        alert("signed up now login")



})
.catch(function(error){
        var error_code = error.code
        var error_message = error.message
        alert(error_message)


    })
}

function login(){
    let email= document.getElementById("email").value
    let password = document.getElementById("pass").value
    if(validate_email(email)==false || validate_password(pass)==false){
        alert("something is wrong in the email or password")
    return
    }



    auth.signInWithEmailAndPassword(email,password)
    .then(function(){
        var user = auth.currentUser
        var database_ref = database.ref()
        var user_data ={
            last_login : Date.now()


        }
        database_ref.child('users/'+user.uid).update(user_data)
        alert("logged in")

    })
    .catch(function(error){
        var error_code = error.code
        var error_message = error.message
        alert(error_message)


    })



}




function validate_email(email){
    let expression = /^[^@]+@\w+(\.\w+)+\w$/;
        if(expression.test(email)==true){
            return true
            
        }else{
            return false
        }
}

function validate_password(pass){
    
        if(pass.length<6){
            return false
            
        }else{
            return true
        }
}


function validate_filed(field){
    if(field==null){
        return false
    }

    if(field.length<=0){
        return false
        
    }
    else{
        return true
    }
 }
    

