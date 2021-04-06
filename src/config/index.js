import messages from './message';
import errors from './errors';

const config = {
    baseURI: "https://grouptools.helloware.io/",
    company: {
        name: "HelloWare Group",
        tagline: "Powering Business Relationship",
        productName: "HelloWare Group Rocket \uD83D\uDE80",
        publicAssets: {
            logoURL: "https://cdn.msgsndr.com/location%2FPgkGurMtow51WP99e3nD%2Fimages%2Fc484462e-2f4b-495b-bfe5-8c8ba68dcc92.png"
        }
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
    emailVerificationTimeInterval: 120
}

export default config
