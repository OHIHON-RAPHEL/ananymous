import { View, Text, StyleSheet, TextInput } from 'react-native';
import { useEffect, useRef } from 'react';

const OtpCodeInput = ({ otpCode, setOtpCode, isInputEmpty }) => {
    const inputRef = useRef(null);

    useEffect(() => {
        // Focus on the input when the component mounts
        inputRef.current.focus();
      }, []);

  return (
    <View style={styles.container}>
      <TextInput
        // placeholder="Email Address"
        ref={inputRef}
        style={[
          styles.inputBox,
          isInputEmpty
            ? {}
            : {
                borderColor: 'red',
                borderWidth: 1,
              },
        ]}
        value={otpCode}
        onChangeText={e => {
          setOtpCode(e);
        }}
        keyboardType="numeric"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginTop: 60,
    color: 'white',
    gap: 20,
  },
  inputBox: {
    backgroundColor: 'white',
    width: '90%',
    height: 50,
    paddingLeft: 20,
    paddingRight: 50,
    marginLeft: '5%',
    borderRadius: 10,
    fontSize: 12,
    fontFamily: 'Poppins',
  },
});

export default OtpCodeInput;
