// import { useNavigation } from '@react-navigation/native';
// import {
//   View,
//   Text,
//   StyleSheet,
//   Pressable,
//   ActivityIndicator,
//   Image,
// } from 'react-native';
// import { AuthContext } from '../../../../utils/AuthContext';
// import { useContext, useState } from 'react';
// import Toast from 'react-native-toast-message';
// import GoogleImage from '../../../../assets/images/googleIcon.png';
// import { BASE_URL } from '../../../../utils/config';
// import { jwtDecode } from 'jwt-decode';
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import {
//   GoogleSignin,
//   statusCodes,
// } from '@react-native-google-signin/google-signin';
// import Axios from 'axios';

// const GOOGLE_ANDROID_CLIENT_ID =
//   '822046575959-l8r4od392c3cr6k7a1i201jc9ahcid08.apps.googleusercontent.com';
// const GOOGLE_IOS_CLIENT_ID =
//   '822046575959-m1hm9m1ig6f55l32cdklkn2dkqeaha1a.apps.googleusercontent.com';
// const GOOGLE_WEB_CLIENT_ID =
//   '822046575959-2qblilbpp38v6c54uns376n582gtfn4v.apps.googleusercontent.com';

// GoogleSignin.configure({
//   webClientId: GOOGLE_WEB_CLIENT_ID,
//   iosClientId: GOOGLE_IOS_CLIENT_ID,
//   offlineAccess: true,
//   forceCodeForRefreshToken: true,
//   scopes: ['profile', 'email', 'openid'],
// });

// const SignUpWithGoogleButton = () => {
//   const navigation = useNavigation();
//   const { googleLoading, setGoogleLoading } = useContext(AuthContext);
//   const [isSigningIn, setIsSigningIn] = useState(false);

//   const handleSignIn = async () => {
//     if (isSigningIn) return;

//     try {
//       setIsSigningIn(true);
//       setGoogleLoading(true);

//       // Clear any existing session
//       await GoogleSignin.signOut();

//       // Check for Play Services
//       await GoogleSignin.hasPlayServices();

//       // Sign in and get tokens
//       const response = await GoogleSignin.signIn();

//       console.log(response);

//       if (!response) {
//         throw new Error('No response received from Google');
//       }

//       // const backendResponse = await fetch(`${BASE_URL}/users/googleRegister`, {
//       //   method: 'POST',
//       //   headers: {
//       //     'Content-Type': 'application/json',
//       //   },
//       //   body: JSON.stringify({ token: response.data.idToken }),
//       // });

//       // const data = await backendResponse.json();
//       const { data } = await Axios.post(
//         `${BASE_URL}/users/googleRegister`,
//         {
//           token: response.data.idToken,
//         },
//         { headers: { 'Content-type': 'application/json' } }
//       );

//       if (!data) {
//         throw new Error(data.message || 'Authentication failed');
//       }

//       console.log(data);
//       const decoded = jwtDecode(data.token);
//       console.log(decoded);
//       await Promise.all([
//         AsyncStorage.setItem('userID', decoded._id),
//         AsyncStorage.setItem('user', data.token),
//         AsyncStorage.setItem('userData', JSON.stringify(data)),
//         AsyncStorage.setItem('googleAuthDone', 'yes'),
//       ]);
//       // const decoded = jwtDecode(data.token);
//       // AsyncStorage.setItem('userID', decoded._id);
//       // await AsyncStorage.setItem('user', data.token);
//       // await AsyncStorage.setItem('userData', JSON.stringify(data));

//       // Show success and navigate
//       Toast.show({
//         type: 'success',
//         text1: 'Signed in successfully',
//       });

//       navigation.navigate('Welcome');
//     } catch (error) {
//       console.log('Google sign-in error:', error);
//       console.log('Full error:', JSON.stringify(error, null, 2));
      
//       if (error.code) {
//         switch (error.code) {
//           case statusCodes.SIGN_IN_CANCELLED:
//             Toast.show({
//               type: 'info',
//               text1: 'Sign in cancelled',
//             });
//             break;
//           case statusCodes.IN_PROGRESS:
//             // Already handled by isSigningIn
//             break;
//           case statusCodes.PLAY_SERVICES_NOT_AVAILABLE:
//             Toast.show({
//               type: 'error',
//               text1: 'Google Play Services not available',
//             });
//             break;
//           default:
//             Toast.show({
//               type: 'error',
//               text1: 'Authentication failed',
//               text2: error.message || 'Unknown error occurred',
//             });
//         }
//       } else {
//         Toast.show({
//           type: 'error',
//           text1: 'Error',
//           text2: error.message,
//         });
//       }
//     } finally {
//       setIsSigningIn(false);
//       setGoogleLoading(false);
//     }
//   };

//   return (
//     <View style={styles.container}>
//       <Pressable
//         style={[
//           styles.button,
//           (googleLoading || isSigningIn) && styles.disabledButton,
//         ]}
//         disabled={googleLoading || isSigningIn}
//         onPress={handleSignIn}
//         android_ripple={styles.ripple}
//       >
//         {googleLoading || isSigningIn ? (
//           <ActivityIndicator size='small' color='black' />
//         ) : (
//           <>
//             <Text style={styles.buttonTitle}>Sign Up With Google</Text>
//             <Image
//               source={GoogleImage}
//               style={{ width: 15, height: 15 }}
//               resizeMode='contain'
//             />
//           </>
//         )}
//       </Pressable>
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     width: '100%',
//   },
//   button: {
//     backgroundColor: 'white',
//     width: '50%',
//     paddingVertical: 12,
//     paddingHorizontal: 20,
//     borderRadius: 50,
//     justifyContent: 'center',
//     marginHorizontal: '25%',
//     display: 'flex',
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: 8,
//   },
//   disabledButton: {
//     opacity: 0.7,
//   },
//   ripple: {
//     color: 'black',
//     borderless: false,
//   },
//   buttonTitle: {
//     color: 'black',
//     textTransform: 'uppercase',
//     textAlign: 'center',
//     fontSize: 13,
//     fontWeight: '700',
//     fontFamily: 'Poppins',
//   },
// });

// export default SignUpWithGoogleButton;
