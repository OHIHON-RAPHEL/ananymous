import React from 'react';
import { View, Text, StyleSheet, Pressable, Linking } from 'react-native';
import { AuthContext } from '../../../utils/AuthContext';
import { useContext } from 'react';

const PaywallOverlay = ({ reason, daysLeft, onSubscribe }) => {
  const { initiatePlan, user } = useContext(AuthContext);

  const activatePrivateClassPlan = async () => {
    try {
      let ID = user?._id;
      const planData = await initiatePlan({ ID });
      console.log(planData.message);
      Linking.openURL(planData.data.authorization_url);
    } catch (err) {
      console.log(err);
    }
  };
  return (
    <View style={styles.backdrop}>
      <View style={styles.card}>
        <Text style={styles.title}>Premium Feature Locked</Text>
        <Text style={styles.body}>
          {reason ||
            'Your free trial has ended. Subscribe to continue using core features.'}
        </Text>
        {typeof daysLeft === 'number' && daysLeft > 0 ? (
          <Text style={styles.subtle}>Trial days left: {daysLeft}</Text>
        ) : null}
        <Pressable
          android_ripple={styles.ripple}
          style={styles.cta}
          onPress={activatePrivateClassPlan}
        >
          <Text style={styles.ctaText}>Subscribe Now</Text>
        </Pressable>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.70)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 9999,
  },
  card: {
    width: '86%',
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 14,
    elevation: 6,
  },
  title: {
    fontFamily: 'PoppinsHeader',
    fontSize: 18,
    marginBottom: 8,
    color: '#111',
  },
  body: {
    fontFamily: 'Poppins',
    fontSize: 14,
    color: '#333',
    marginBottom: 14,
  },
  subtle: {
    fontFamily: 'Poppins',
    fontSize: 12,
    color: '#777',
    marginBottom: 18,
  },
  cta: {
    backgroundColor: '#111',
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
  ctaText: {
    color: 'white',
    fontFamily: 'PoppinsHeader',
    fontSize: 14,
  },
  ripple: {
    color: 'white',
    borderless: false,
  },
});

export default PaywallOverlay;
