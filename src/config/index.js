import messages from './message';
import errors from './errors';

const config = {
    baseURI: "https://grouptools.helloware.io/",
    firebaseConfig: {
        apiKey: "AIzaSyCqrZScSFGCBvxL_Lv_hgVOrWKNgJ4Hw-Y",
        databaseURL: "https://helloware-group-rocket-default-rtdb.firebaseio.com",
        storageBucket: "helloware-group-rocket.appspot.com",
    },
    isDebugMode: true,
    installRoute: "GRPInstaller",
    updateRoute: "GRPUpdater",
    uninstallRoute: "goodbye",
    userDefaults: {
        uid: null,
        displayName: null,
        email: null,
        photoURL: null,
        isLoggedIn: false
    },
    errors: errors,
    messages: messages
}

export default config
