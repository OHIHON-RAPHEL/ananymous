import { View, StyleSheet, TextInput, Pressable } from 'react-native';
import { useState } from 'react';
// import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
// import { faEye, faEyeSlash } from '@fortawesome/free-solid-svg-icons';
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';

const SignUpInput = ({ currentInput, setCurrentInput, isInputEmpty }) => {
  const [seePassword, setSeePassword] = useState({
    password: false,
    confirmPassword: false,
  });

  return (
    <View style={styles.container}>
      <TextInput
        placeholder="Full Name"
        style={[
          styles.inputBox,
          isInputEmpty.fullName
            ? {}
            : {
                borderColor: 'red',
                borderWidth: 1,
              },
        ]}
        value={currentInput.fullName}
        onChangeText={e => {
          setCurrentInput(prev => {
            return {
              ...prev,
              fullName: e,
            };
          });
        }}
      />
      <TextInput
        placeholder="Phone Number"
        style={[
          styles.inputBox,
          isInputEmpty.phoneNumber
            ? {}
            : {
                borderColor: 'red',
                borderWidth: 1,
              },
        ]}
        value={currentInput.phoneNumber}
        onChangeText={e => {
          setCurrentInput(prev => {
            return {
              ...prev,
              phoneNumber: e,
            };
          });
        }}
      />
      <TextInput
        placeholder="Email Address"
        autoCapitalize='none'
        style={[
          styles.inputBox,
          isInputEmpty.email
            ? {}
            : {
                borderColor: 'red',
                borderWidth: 1,
              },
        ]}
        value={currentInput.email}
        onChangeText={e => {
          setCurrentInput(prev => {
            return {
              ...prev,
              email: e,
            };
          });
        }}
      />
      <View style={styles.password}>
        <TextInput
          placeholder="Password"
          style={[
            styles.inputBox,
            styles.passwordInput,
            isInputEmpty.password
              ? {}
              : {
                  borderColor: 'red',
                  borderWidth: 1,
                },
          ]}
          returnKeyType="go"
          secureTextEntry={seePassword.password ? false : true}
          autoCorrect={false}
          value={currentInput.password}
          onChangeText={e => {
            setCurrentInput(prev => {
              return {
                ...prev,
                password: e,
              };
            });
          }}
        />
        <Pressable
          style={[
            {
              backgroundColor: 'white',
              height: '100%',
              position: 'absolute',
              right: 0,
              paddingVertical: 13,
              paddingHorizontal: 16,
              borderTopRightRadius: 10,
              justifyContent: 'center',
              borderBottomRightRadius: 10,
            },
            isInputEmpty.password
              ? {}
              : {
                  borderColor: 'red',
                  borderWidth: 1,
                },
          ]}
          onPress={() =>
            setSeePassword(prev => {
              return {
                password: !prev.password,
                confirmPassword: prev.confirmPassword,
              };
            })
          }
        >
          <FontAwesome6
            icon={seePassword.password ? "eye" : "eye-slash"}
            size={28}
            style={styles.seePassword}
          />
        </Pressable>
      </View>
      <View style={styles.password}>
        <TextInput
          placeholder="Confirm Password"
          style={[
            styles.inputBox,
            styles.passwordInput,
            isInputEmpty.password
              ? {}
              : {
                  borderColor: 'red',
                  borderWidth: 1,
                },
          ]}
          returnKeyType="go"
          secureTextEntry={seePassword.confirmPassword ? false : true}
          autoCorrect={false}
          value={currentInput.passwordConfirm}
          onChangeText={e => {
            setCurrentInput(prev => {
              return {
                ...prev,
                passwordConfirm: e,
              };
            });
          }}
        />
        <Pressable
          style={[
            {
              backgroundColor: 'white',
              height: '100%',
              position: 'absolute',
              right: 0,
              paddingVertical: 13,
              paddingHorizontal: 16,
              borderTopRightRadius: 10,
              justifyContent: 'center',
              borderBottomRightRadius: 10,
            },
            isInputEmpty.password
              ? {}
              : {
                  borderColor: 'red',
                  borderWidth: 1,
                },
          ]}
          onPress={() =>
            setSeePassword(prev => {
              return {
                password: prev.password,
                confirmPassword: !prev.confirmPassword,
              };
            })
          }
        >
          <FontAwesome6
            icon={seePassword.confirmPassword ? "eye" : "eye-slash"}
            size={28}
            style={styles.seePassword}
          />
        </Pressable>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginTop: 60,
    color: 'white',
    gap: 20,
    paddingHorizontal: 20
  },
  inputBox: {
    backgroundColor: 'white',
    width: '100%',
    height: 60,
    paddingLeft: 20,
    paddingRight: 50,
    borderRadius: 10,
    fontSize: 15,
    fontFamily: 'Poppins',
    boxSizing: 'border-box',
  },
  passwordInput: {
    width: '100%',
    // borderTopRightRadius: 0,
    paddingRight: 0,
    // borderBottomRightRadius: 0,
  },
  password: {
    flexDirection: 'row',
  },
  seePassword: {
    color: 'black',
  },
});

export default SignUpInput;
