import firebase from 'firebase/app';
import 'firebase/auth';
import 'firebase/database';
import config from '@config';

firebase.initializeApp(config.firebaseConfig)
firebase.auth();

const signIn = function(email, password) {
    return new Promise((resolve, reject) => {
        // firebase.auth().createUserWithEmailAndPassword(email, password)
    })
}
const signOut = function() {
    if(firebase.auth().currentUser) {
        firebase.auth().signOut();
    }
}

export default {
    auth: firebase.auth,
    database: firebase.database,
    signIn: signIn,
    signOut: signOut,
}
