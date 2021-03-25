import messages from './message';
import errors from './errors';

const config = {
    baseURI: "https://grouptools.helloware.io/",
    company: {
        name: "HelloWare Group",
        tagline: "Powering Business Relationship",
        productName: "HelloWare Group Rocket \uD83D\uDE80"
    },
    defaultNotyOptions: {
        title: "Error",
        message: "Something's Wrong",
        closeOnEscape: true,
        closeOnClick: true,
        position: "topRight",
        displayMode: 2,
        onClosing: function() {}
    },
    firebaseConfig: {
        apiKey: "AIzaSyCqrZScSFGCBvxL_Lv_hgVOrWKNgJ4Hw-Y",
        databaseURL: "https://helloware-group-rocket-default-rtdb.firebaseio.com",
        storageBucket: "helloware-group-rocket.appspot.com",
    },
    isDebugMode: true,
    routes: {
        install: "GRPInstaller",
        privacyPolicy: "privacy",
        terms: "terms",
        update: "GRPUpdater",
        uninstall: "goodbye"
    },
    userDefaults: {
        uid: null,
        displayName: null,
        email: null,
        photoURL: null,
        emailVerified: false,
        isLoggedIn: false
    },
    errors: errors,
    messages: messages,
    verificationEmailTimeInterval: 120
}

export default config
