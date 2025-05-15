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
// import { useContext, useEffect, useState } from 'react';
// import Toast from 'react-native-toast-message';
// import * as Google from 'expo-auth-session/providers/google';
// import * as AuthSession from 'expo-auth-session';
// import FontAwesome from '@expo/vector-icons/FontAwesome';
// import GoogleImage from '../../../../assets/images/googleIcon.png';

// const GOOGLE_ANDROID_CLIENT_ID =
//   '822046575959-vrtp9b56oh3405jor5gaonfkubghn0dv.apps.googleusercontent.com';

// const SignInWithGoogleButton = ({}) => {
//   const navigation = useNavigation();
//   const { signIn, userToken, googleLoading } = useContext(AuthContext);
//   const [userInfo, setUserInfo] = useState('');

//   const [request, response, promptAsync] = Google.useAuthRequest({
//     androidClientId: GOOGLE_ANDROID_CLIENT_ID,
//   });

//   useEffect(() => {
//     handleSignInWithGoogle();
//   }, [response]);

//   const handleSignInWithGoogle = async () => {
//     if (response?.type === 'success') {
//       await getUserInfo(response.authentication.accessToken);
//     }
//   };

//   const getUserInfo = async (token) => {
//     try {
//       const response = await fetch(
//         'https://www.googleapis.com/userinfo/v2/me',
//         {
//           headers: { Authorization: `Bearer ${token}` },
//         }
//       );

//       const user = await response.json();

//       console.log(user);
//       setUserInfo(user);
//     } catch (e) {
//       console.log(e);
//     }
//   };

//   return (
//     <View style={styles.container}>
//       <Pressable
//         style={styles.button}
//         onPress={() => {
//           promptAsync();
//         }}
//         android_ripple={styles.ripple}
//       >
//         {googleLoading ? (
//           <ActivityIndicator size='small' color='black' />
//         ) : (
//           <>
//             <Text style={styles.buttonTitle}>Sign In With Google</Text>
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
//     // height: '25%',
//     paddingTop: 12,
//     paddingRight: 20,
//     paddingBottom: 12,
//     paddingLeft: 20,
//     borderRadius: 50,
//     justifyContent: 'center',
//     marginHorizontal: '25%',
//     display: 'flex',
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: 8,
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
//     // marginTop: 12,
//     fontFamily: 'Poppins',
//   },
// });

// export default SignInWithGoogleButton;
