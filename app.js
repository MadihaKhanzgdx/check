var firebaseConfig = {
  apiKey: "AIzaSyBxTq3bHOwZ1WR7p_TN4JGvspw9k7kuf0g",
  authDomain: "todo-application-70aae.firebaseapp.com",
  projectId: "todo-application-70aae",
  storageBucket: "todo-application-70aae.firebasestorage.app",
  messagingSenderId: "691051245637",
  appId: "1:691051245637:web:8bc9cee23d11cabbc0732c",
  measurementId: "G-X1RFFGCD4W"
};

// Initialize Firebase
var app = firebase.initializeApp(firebaseConfig);
var auth = firebase.auth();

function signup() {
  try {
    var nameInput = document.getElementById("name");
    var emailInput = document.getElementById("email");
    var passwordInput = document.getElementById("password");

    auth
      .createUserWithEmailAndPassword(emailInput.value, passwordInput.value)
      .then(function (response) {
        console.log(response);

        response.user
          .sendEmailVerification()
          .then(function () {
            console.log("email verification sent...");
          })
          .catch(function (error) {
            console.log(error);
          });

        Swal.fire({
          title: "Signup Successfully...",
          icon: "success",
        });
      })
      .catch(function (error) {
        console.log(error);

        Swal.fire({
          title: error,
          icon: "error",
        });
      });
  } catch (error) {
    console.log(error);
  }
}