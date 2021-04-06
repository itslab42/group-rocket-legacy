import firebase from 'firebase/app';
import 'firebase/auth';
import 'firebase/database';
import config from '@config';

firebase.initializeApp(config.firebaseConfig)
firebase.auth();

const signIn = function(userCredentials) {
    return new Promise((resolve, reject) => {
        firebase.auth().signInWithEmailAndPassword(userCredentials.email, userCredentials.password)
            .then(response => resolve(response.user))
            .catch(error => reject(error));
    })
}
const createUser = function(userCredentials) {
    return new Promise((resolve, reject) => {
        firebase.auth().createUserWithEmailAndPassword(userCredentials.email, userCredentials.password)
            .then(response => resolve(response.user))
            .catch(error => reject(error));
    })
}
const signOut = function() {
    if(firebase.auth().currentUser) {
        return firebase.auth().signOut();
    }
}

export default {
    auth: firebase.auth,
    database: firebase.database,
    createUser: createUser,
    signIn: signIn,
    signOut: signOut,
}
